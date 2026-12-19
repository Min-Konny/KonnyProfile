import * as T from "three";
import { uniform, mix, clamp, smooth, group } from "./studio.js";
import { atmosphere, motes } from "./atmosphere.js";
import { makePortal } from "./portal.js";
import { slipstream } from "./ribbon.js";
import { buildChapter } from "./chapters.js";
import { bindPicking } from "./picking.js";

const SPACE = 21;
const REST = 12.07;
const CHAPTERS = ["hero", "hobbies", "gallery", "games", "dev", "career", "contact"];
const accents = [
  [0.46, 0.65, 1],
  [0.43, 0.9, 0.98],
  [0.83, 0.5, 1],
  [0.4, 0.8, 1],
  [0.44, 0.84, 0.92],
  [1, 0.71, 0.39],
  [0.91, 0.61, 1],
];
const avatarLights = [
  [0.46, 0.65, 1],
  [0.35, 0.86, 0.96],
  [1, 0.47, 0.74],
  [0.35, 1, 0.79],
];

// The DOM remains the source of truth. Taller chapters can scroll normally between flights.
function measure(chapters) {
  return chapters.map((el) => ({
    top: Math.round(el.getBoundingClientRect().top + window.scrollY),
    length: el.offsetHeight,
  }));
}
function positionAt(bounds, y, height) {
  let i = 0;
  while (i < bounds.length - 1 && bounds[i + 1].top <= y) i++;
  const next = bounds[i + 1];
  const start = bounds[i].top;
  const hold = i === 0 ? 0 : Math.max(0, bounds[i].length - height);
  const t = next ? clamp((y - start - hold) / (next.top - start - hold)) : 0;
  return i + t;
}

export function createJourney(context, state, onFailure) {
  const canvas = context.canvas;
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: false, antialias: false });
  let shaderError = false;
  renderer.debug.onShaderError = (gl, program, v, f) => {
    shaderError = true;
    console.error(
      "Scene shader",
      gl.getProgramInfoLog(program),
      gl.getShaderInfoLog(v),
      gl.getShaderInfoLog(f),
    );
  };
  let chapters = CHAPTERS.map((id) => document.getElementById(id));
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(45, 1, 0.05, 75);
  const pointer = new T.Vector2();
  const target = new T.Vector2();
  const shared = {
    time: uniform(0),
    aspect: uniform(1),
    px: uniform(1),
    mouse: uniform(pointer),
    anchor: uniform(new T.Vector2(0.7, 0.55)),
    tint: uniform(new T.Vector3(...accents[0])),
    water: uniform(0.23),
    sky: uniform(1),
    port: uniform(1),
    travel: uniform(0),
    grade: uniform(0),
    passage: uniform(0),
  };
  // Reuse the same-origin image requests made by the HTML (preload and avatar).
  const loader = new T.TextureLoader().setCrossOrigin(undefined);
  const images = new Map();
  let dirty = true,
    disposed = false;
  const entryImages = [];
  let preparing = true;
  function load(url) {
    if (!images.has(url)) {
      let ready, failed;
      if (preparing)
        entryImages.push(
          new Promise((resolve, reject) => {
            ready = resolve;
            failed = reject;
          }),
        );
      const texture = loader.load(
        url,
        () => {
          invalidate();
          ready?.();
        },
        undefined,
        () => {
          if (!disposed) console.warn("Image unavailable", url);
          failed?.(new Error("The opening images could not be loaded"));
        },
      );
      images.set(url, texture);
    }
    return images.get(url);
  }
  const pipeline = atmosphere(scene, shared, load);
  motes(scene, shared);
  const small = window.matchMedia(
    "(max-width:740px) and (max-aspect-ratio:5/4), (max-aspect-ratio:4/5)",
  );
  const mobile = small.matches;
  const tunnel = slipstream(scene, shared, mobile);
  const stops = chapters.map((el, i) => {
    const node = group(scene, 0, 0, -i * SPACE);
    const u = { ...shared, fade: uniform(1), variant: uniform(0) };
    const update =
      i === 0
        ? makePortal(node, u, load, state.current.files, mobile)
        : buildChapter(i, node, u, load, mobile, state);
    return { node, u, update };
  });
  preparing = false;
  let width = 0,
    height = 0,
    bounds,
    previous = 0,
    request = 0,
    clock = 0,
    progress = -1,
    started = false;
  let performanceScale = 1,
    slow = 0,
    frames = 0,
    opening = true;
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const pixels = mobile ? 785000 : 2100000;
    const dpr =
      Math.min(window.devicePixelRatio || 1, Math.sqrt(pixels / (width * height)), 1.8) *
      performanceScale;
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    pipeline.resize(canvas.width, canvas.height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    shared.aspect.value = camera.aspect;
    shared.px.value = canvas.height * 1.207;
    chapters = CHAPTERS.map((id) => document.getElementById(id));
    bounds = measure(chapters);
    invalidate();
  }
  const look = new T.Vector3();
  const colorA = new T.Vector3(),
    colorB = new T.Vector3();
  function update(now) {
    if (disposed) return;
    request = 0;
    const dialog = document.querySelector("dialog[open]");
    if (document.hidden || dialog) {
      // The dialog can unmount before its queued close event reaches the document.
      dialog?.addEventListener("close", invalidate, { once: true });
      previous = 0;
      return;
    }
    const data = state.current;
    const instant = data.paused;
    if (!dirty && instant) return;
    if (!instant) request = requestAnimationFrame(update);
    const elapsed = previous ? (now - previous) / 1000 : 0;
    const fps = dirty && !mobile ? 120 : mobile && !dirty ? 30 : 60;
    if (!instant && previous && elapsed < 1 / fps - 0.001) return;
    dirty = false;
    previous = instant ? 0 : now;
    const dt = instant ? 0 : Math.min(0.17, elapsed);
    if (!instant) clock += dt;
    if (!instant && elapsed > 0 && performanceScale > 0.68) {
      frames++;
      if (elapsed > 0.042) slow++;
      if (frames >= 30) {
        if (slow > 22) {
          performanceScale *= 0.8;
          resize();
        }
        frames = slow = 0;
      }
    }
    const position = positionAt(bounds, window.scrollY, height);
    const within = clamp((window.scrollY - bounds[2].top) / Math.max(1, bounds[2].length - height));
    const delta = position - progress;
    const exit = smooth(0.025, 0.225, position).toFixed(3);
    if (chapters[0].style.getPropertyValue("--exit") !== exit)
      chapters[0].style.setProperty("--exit", exit);
    chapters[0].classList.toggle("departed", position >= 0.225);
    for (let i = 1; i < chapters.length; i++) {
      const distance = position - i;
      const opacity = instant ? 1 : smooth(-0.4, -0.08, distance) * (1 - smooth(0.06, 0.405, distance));
      const val = opacity.toFixed(3);
      if (chapters[i].style.getPropertyValue("--visible") !== val)
        chapters[i].style.setProperty("--visible", val);
    }
    progress =
      instant || progress < 0 || Math.abs(delta) > 1.25 || Math.abs(delta) < 0.0005
        ? position
        : mix(progress, position, 1 - Math.exp(-Math.min(0.25, elapsed) * 14));
    if (instant) progress = Math.round(position);
    const step = Math.min(Math.floor(progress), stops.length - 1),
      t = progress - step;
    const compact = small.matches;
    const ratio = camera.aspect;
    const view = ratio * 10;
    const centered = step === 2 || step === 6;
    const nextCentered = step === 1 || step === 5;
    const shift = compact ? 0 : Math.min(view * 0.219, 6.6);
    const x0 = centered
      ? 0
      : step === 4
        ? shift
        : step === 0
          ? compact
            ? view * 0.034
            : -shift * 0.945
          : -shift;
    const x1 = nextCentered ? 0 : step === 3 ? shift : -shift;
    const baseY = (i) =>
      compact
        ? i === 2
          ? height < 670
            ? -0.53
            : -0.1
          : i === 6
            ? -0.04
            : -1.87
        : i === 0
          ? -0.41
          : 0;
    const out = 1 - smooth(0.01, 0.54, t),
      incoming = smooth(0.51, 1, t);
    const travel = Math.sin(Math.PI * t) ** 2;
    tunnel.visible = travel > 0.28;
    const moving = smooth(0, 1, t);
    pointer.lerp(instant ? pointer.set(0, 0) : target, 1 - Math.exp(-dt * 5.7));
    camera.position.set(
      x0 * out + x1 * incoming + pointer.x * 0.42,
      baseY(step) * out + baseY(step + 1) * incoming + pointer.y * 0.25,
      REST - (step + moving) * SPACE,
    );
    if (instant || clock >= 1.6 || position > 0.06) opening = false;
    const entrance = opening ? 1 - smooth(0.02, 1.6, clock) : 0;
    camera.position.z += 1.16 * entrance;
    look.set(
      camera.position.x - pointer.x * 0.75,
      camera.position.y - pointer.y * 0.42,
      camera.position.z - REST,
    );
    camera.lookAt(look);
    camera.rotateZ(travel * (step % 2 === 0 ? 0.086 : -0.086));
    camera.updateMatrixWorld();
    const sky0 = step === 0 ? 1 - smooth(0.045, 0.51, t) : 0,
      skyEnd = smooth(5.55, 6, progress);
    shared.time.value = clock;
    shared.travel.value = travel;
    shared.passage.value = step;
    shared.sky.value = sky0 + skyEnd;
    shared.port.value = travel;
    shared.anchor.value.set(0.5 - camera.position.x / view, 0.5 - camera.position.y / 10);
    shared.water.value = mix(-0.02, compact ? 0.42 : 0.235, sky0) + skyEnd * (compact ? 0.18 : 0.22);
    shared.grade.value = mix(
      shared.grade.value,
      data.avatar === 2 ? sky0 * 0.54 : 0,
      instant ? 1 : 1 - Math.exp(-dt * 4),
    );
    colorA.set(...(step === 0 ? avatarLights[data.avatar] : accents[step]));
    colorB.set(...accents[Math.min(step + 1, 6)]);
    shared.tint.value.lerp(colorA.lerp(colorB, moving), instant ? 1 : 1 - Math.exp(-dt * 7));
    for (let i = 0; i < stops.length; i++) {
      const { node, u, update: draw } = stops[i];
      const leaving = progress - i;
      const fade = smooth(-0.79, -0.16, leaving) * (1 - smooth(0.46, 0.57, leaving));
      node.visible = fade > 0.001;
      if (!node.visible) continue;
      u.fade.value = fade;
      u.variant.value = data.hobbyIndex;
      const sizeLimit = [1.01, 0.96, 1.2, 0.96, 0.84, 0.91, 1.14][i];
      const widthFactor = [0.61, 0.58, 0.69, 0.56, 0.47, 0.56, 0.87][i];
      const scale = compact
        ? i === 0
          ? Math.min(0.55, ratio * 1.02)
          : i === 2
            ? Math.min(0.8, ratio * 1.4)
            : i === 6
              ? 0.83
              : Math.min(0.5, ratio * 0.98)
        : Math.min(sizeLimit, ratio * widthFactor);
      node.scale.setScalar(scale);
      draw({
        ...data,
        dt,
        time: clock,
        leaving,
        instant,
        within,
        mouse: pointer,
        compact,
        camera,
        entrance,
      });
    }
    pipeline.render(renderer, camera);
    if (shaderError) {
      cancelAnimationFrame(request);
      onFailure();
    }
  }
  function point(e) {
    if (e.pointerType !== "touch")
      target.set((e.clientX / width - 0.5) * 2, (0.5 - e.clientY / height) * 2);
  }
  const reset = () => target.set(0, 0);
  function invalidate() {
    dirty = true;
    if (started && !disposed && !request) request = requestAnimationFrame(update);
  }
  const unbind = bindPicking(canvas, camera, stops, state, () => progress);
  state.current.deck.current.invalidate = invalidate;
  const lost = (e) => {
    e.preventDefault();
    onFailure();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  ro.observe(document.querySelector("main"));
  window.addEventListener("pointermove", point, { passive: true });
  document.addEventListener("pointerleave", reset);
  window.addEventListener("scroll", invalidate, { passive: true });
  document.addEventListener("visibilitychange", invalidate);
  canvas.addEventListener("webglcontextlost", lost);
  resize();
  const ready = Promise.all(entryImages).then(() => {
    if (!disposed) {
      started = true;
      update(performance.now());
    }
  });
  return {
    ready,
    invalidate,
    dispose() {
      unbind();
      disposed = true;
      cancelAnimationFrame(request);
      ro.disconnect();
      window.removeEventListener("pointermove", point);
      document.removeEventListener("pointerleave", reset);
      window.removeEventListener("scroll", invalidate);
      canvas.removeEventListener("webglcontextlost", lost);
      document.removeEventListener("visibilitychange", invalidate);
      scene.traverse((obj) => {
        obj.geometry?.dispose();
        obj.material?.dispose();
        if (obj.isInstancedMesh) obj.dispose();
      });
      stops.forEach((stop) => stop.update.dispose?.());
      images.forEach((texture) => texture.dispose());
      pipeline.dispose();
      renderer.dispose();
    },
  };
}
