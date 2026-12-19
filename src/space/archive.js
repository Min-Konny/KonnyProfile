import * as T from "three";
import { galleryThumbSrc } from "../lib/gallery.js";
import { TAU, shader, mesh, group, uniform, smooth, mix, seeded, sparkles } from "./studio.js";
import { flowers } from "./flora.js";
import { ribbon } from "./ribbon.js";

const slideVertex = /* glsl */ `
 varying vec2 vUv;
 uniform float bend;
 void main(){
   vec3 p=position;
   p.z-=bend*pow(abs(uv.x-.5),2.);
   vUv=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`;

const slideFragment = /* glsl */ `
 varying vec2 vUv;
 uniform float fade,highlight,front,loaded,clock,ratio,photoRatio;
 uniform sampler2D imageMap;
 uniform vec3 tint;
 void main(){
   vec2 p=vUv-.5;
   vec2 d=abs(p*vec2(ratio,1.))-(vec2(ratio,1.)*.5-.054);
   float edge=.054-min(max(d.x,d.y),0.)-length(max(d,0.));
   if(edge<0.)discard;
   vec2 crop=vec2(min(1.,ratio/photoRatio),min(1.,photoRatio/ratio));
   vec3 pic=texture2D(imageMap,p*crop+.5).rgb;
   vec3 c=mix(.2*tint,pic,loaded);
   float ref=pow(.5+.5*sin(6.*p.x-3.*p.y+clock*.65),6.);
   float border=(1.-smoothstep(.002,.012,edge));
   float bevel=.84*border+.25*exp(-edge*38.);
   c=mix(c,vec3(1.),.055*ref+.04*highlight);
   c=mix(c,tint*(.55+ref*.9)+.21,bevel*(.69+highlight*.29));
   c=c*(.42+.58*front)+tint*.094*(1.-front);
   c+=pow(max(0.,cos(p.x*2.9-p.y*.9+clock*.84)),17.)*.11;
   gl_FragColor=vec4(c,fade*smoothstep(0.,.004,edge));
 }`;
export function picture(root, u, load, url, width, height) {
  const local = {
    ...u,
    clock: u.time,
    bend: uniform(0.74),
    front: uniform(1),
    highlight: uniform(0),
    loaded: uniform(0),
    ratio: uniform(width / height),
    photoRatio: uniform(1),
    imageMap: uniform(null),
  };
  const panel = mesh(
    root,
    new T.PlaneGeometry(width, height, 32, 2),
    shader(local, slideVertex, slideFragment, { side: T.DoubleSide, forceSinglePass: true }),
    3,
  );
  return {
    panel,
    update() {
      if (!local.imageMap.value) local.imageMap.value = load(url);
      if (local.imageMap.value.image) {
        const { width: w, height: h } = local.imageMap.value.image;
        local.photoRatio.value = w / h;
        local.loaded.value = 1;
      }
    },
    u: local,
  };
}

export function makeArchive(root, u, load, mobile, state) {
  const axis = group(root, 0, 0, -6.2);
  ribbon(axis, u, mobile);
  const rand = seeded(819),
    samples = [];
  for (let i = 0; i < (mobile ? 92 : 174); i++) {
    const y = rand() * 17 - 8.5,
      a = y * 0.55;
    const radius = 0.99 + rand();
    samples.push([Math.cos(a) * radius, y, Math.sin(a) * radius, 0.12 + rand() * 0.56]);
  }
  flowers(axis, u, samples);
  sparkles(axis, u, 600, (r) => [(r() - 0.5) * 5, (r() - 0.5) * 18, r() * 6 - 3]);
  const wheel = group(root);
  const { exhibits, deck } = state.current;
  const count = exhibits.length,
    spacing = TAU / count;
  const panels = exhibits.map((it, i) => {
    const card = picture(wheel, u, load, galleryThumbSrc(it), 4.65, 3.19);
    card.panel.userData.index = i;
    return card;
  });
  const ray = new T.Raycaster();
  let activeCamera,
    slot = 0,
    lastIndex = 0;
  deck.current.hit = (x, y) => {
    if (!activeCamera) return null;
    ray.setFromCamera(new T.Vector2(x, y), activeCamera);
    const hit = ray
      .intersectObjects(
        panels.map((p) => p.panel),
        false,
      )
      .find((h) => h.object.visible);
    return hit ? hit.object.userData.index : null;
  };
  return ({ camera, dt, time, within, leaving, instant, mouse, compact }) => {
    activeCamera = camera;
    const controls = deck.current;
    const forward = within;
    if (!instant) {
      const page = 4 * forward;
      const stop = Math.floor(page);
      controls.glide = stop + smooth(0.065, 0.935, page - stop);
    }
    const glide = controls.glide || 0;
    const goal = controls.shift + glide;
    slot = mix(slot, goal, instant || controls.dragging ? 1 : 1 - Math.exp(-18 * dt));
    const selected = ((Math.round(slot) % count) + count) % count;
    if (lastIndex !== selected) {
      controls.selected = selected;
      controls.focus(selected);
      lastIndex = selected;
    }
    axis.rotation.y = time * 0.18 + forward * 3.45;
    axis.rotation.z = 0.09 * Math.sin(time * 0.22) + 0.25 * leaving;
    wheel.rotation.z = -0.07 + mouse.x * 0.052 - 0.14 * leaving;
    wheel.rotation.x = mouse.y * 0.06 - 0.02;
    wheel.position.y = -0.2;
    const arrival = smooth(-0.77, 0, leaving),
      exit = smooth(0.02, 0.49, leaving);
    panels.forEach(({ panel, update, u: local }, i) => {
      const a = spacing * (i - slot + 2.5 * (1 - arrival) - exit * 2.75);
      const face = Math.cos(a);
      const front = smooth(-0.4, 1, face);
      const r = 9.15;
      panel.position.set(
        Math.sin(a) * r,
        Math.sin(a * 2 + time * 0.58) * 0.23 + exit * (i % 2 === 0 ? 8 : -8),
        r * (face - 1) + 1.08,
      );
      panel.rotation.y = Math.atan2(Math.sin(a), face) * 0.71;
      panel.rotation.x = 0.04 * Math.sin(a * 2 + time * 0.39);
      panel.rotation.z = Math.sin(a) * 0.093;
      panel.visible = face > -0.25 && exit < 0.98;
      if (!panel.visible) return;
      update();
      const focussed = i === selected;
      panel.scale.setScalar((compact ? 0.98 : 1) * (0.92 + 0.08 * front));
      local.highlight.value = focussed ? 1 : 0;
      local.front.value = front;
    });
  };
}
