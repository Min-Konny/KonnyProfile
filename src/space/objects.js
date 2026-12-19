import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  mesh,
  shader,
  group,
  batch,
  uniform,
  ring,
  halo,
  TAU,
  chrome,
  sparkles,
  crystal,
  seeded,
  surface,
  metalVertex,
  smooth,
} from "./studio.js";
import { picture } from "./archive.js";

function surround(node, u, radius = 3.15) {
  const cage = group(node);
  const thin = chrome(u, 0.85, 0.9, 1, 0.05);
  const accent = chrome(u, 1.36, 1.14, 0.81, 0.09);
  const bands = [
    ring(cage, radius, 0.018, thin, 0.84),
    ring(cage, radius + 0.35, 0.014, accent, 1.33),
    ring(cage, radius + 0.46, 0.009, thin, 0.71),
  ];
  const sparks = sparkles(
    cage,
    u,
    830,
    (random, i) => {
      const a = TAU * random(),
        r = radius + random() * 0.93;
      return [r * Math.cos(a), r * Math.sin(a), random() * 3.2 - 1.6];
    },
    110,
    1.12,
  );
  const glow = halo(cage, u, 10, [0.48, 0.38, 0.85], 0.47);
  glow.position.z = -2;
  const rand = seeded(12);
  const gems = crystal(cage, u, 45, (d) => {
    const a = TAU * rand(),
      r = radius + rand() * 0.93;
    d.position.set(r * Math.cos(a), r * Math.sin(a), rand() * 3.2 - 1.6);
    d.rotation.set(rand() * 4, rand() * 3, rand() * 5);
    d.scale.setScalar(0.02 + rand() ** 3 * 0.14);
    d.scale.y *= 1.58;
    return new T.Color().setRGB(0.7 + rand() * 0.42, 0.8 + rand() * 0.12, 1);
  });
  return (time, mouse, leaving) => {
    cage.rotation.y = mouse.x * 0.19;
    sparks.rotation.z = -time * 0.04;
    gems.rotation.z = time * 0.082;
    bands.forEach((b, i) => {
      b.rotation.y = time * 0.19 + i * 1.13;
      b.rotation.z = i + time * 0.13 + mouse.y * 0.29;
    });
    cage.scale.setScalar(1 + smooth(0.01, 0.5, leaving) * 0.69);
  };
}

function digits() {
  const canvas = document.createElement("canvas");
  canvas.width = 1280;
  canvas.height = 1024;
  const context = canvas.getContext("2d");
  context.fillStyle = "#000";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = "104px Georgia, serif";
  context.fillStyle = "#fff";
  context.strokeStyle = "#fff";
  context.lineWidth = 2;
  for (let i = 0; i < 20; i++) {
    const x = (i % 5) * 256 + 128,
      y = Math.floor(i / 5) * 256 + 158;
    context.fillText(String(i + 1), x, y);
    context.beginPath();
    context.moveTo(x, y - 84);
    context.lineTo(x + 5, y - 71);
    context.lineTo(x, y - 58);
    context.lineTo(x - 5, y - 71);
    context.closePath();
    context.fill();
    context.beginPath();
    context.moveTo(x - 19, y + 58);
    context.lineTo(x + 19, y + 58);
    context.stroke();
  }
  const map = new T.CanvasTexture(canvas);
  return map;
}
export function makeDice(root, u) {
  const cage = surround(root, u, 3.18),
    figure = group(root);
  const geometry = new T.IcosahedronGeometry(2.92, 0),
    faceIds = [],
    faces = [];
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < 20; i++) {
    const [a, b, c] = [0, 1, 2].map((j) => new T.Vector3().fromBufferAttribute(position, i * 3 + j));
    const x = b.clone().sub(a).normalize();
    const y = c.clone().sub(b.clone().add(a).multiplyScalar(0.5)).normalize();
    const z = x.clone().cross(y);
    faces.push(new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z)).invert());
    uv.setXY(i * 3, 0, 0);
    uv.setXY(i * 3 + 1, 1, 0);
    uv.setXY(i * 3 + 2, 0.5, 1);
    faceIds.push(i, i, i);
  }
  geometry.setAttribute("faceId", new T.Float32BufferAttribute(faceIds, 1));
  const map = digits();
  const facets = shader(
    { ...u, digits: uniform(map) },
    "varying float idx;attribute float faceId;" + metalVertex.replace("vUv=uv;", "vUv=uv;idx=faceId;"),
    surface +
      /* glsl */ `
  uniform sampler2D digits;
  varying float idx;
  void main(){
    vec3 n=normalize(N),v=normalize(V);
    vec2 q=vUv;
    float edge=min(q.y,min(q.x-q.y*.5,1.-q.x-q.y*.5));
    float center=length(vec2(q.x-.5,q.y-.34));
    vec2 cell=vec2(mod(idx,5.),3.-floor(idx/5.));
    float label=texture2D(digits,(cell+q)/vec2(5.,4.)).r;
    vec3 metal=silver(n,v);
    vec3 rim=mix(vec3(.86,.7,.46),tint,.52)+.42*metal;
    float gem=.5+.5*sin(q.x*29.+idx*71.+time*.82+cos(q.y*14.));
    vec3 color=vec3(.012,.032,.13)+tint*(.06+.24*gem*smoothstep(.35,1.,metal.r)+.33*center)+pow(metal,vec3(2.))*.19;
    color+=.16*tint*(1.-smoothstep(.0,.2,edge));
    color=mix(color,rim,1.-smoothstep(.008,.016,edge));
    color+=rim*.64*(1.-smoothstep(.002,.006,abs(edge-.036)));
    color+=label*(.56+.5*metal)*vec3(.99,.93,.86);
    gl_FragColor=vec4(color,fade);
  }`,
    { side: T.FrontSide },
  );
  const solid = mesh(figure, geometry, facets);
  solid.userData.action = "game";
  const metal = chrome(u, 1.2, 1.06, 0.9, 0.17);
  const corners = new T.SphereGeometry(0.096, 8, 8);
  const vertices = [];
  for (let j = 0; j < position.count; j++) {
    const p = new T.Vector3().fromBufferAttribute(position, j);
    if (!vertices.some((v) => v.distanceTo(p) < 0.01)) vertices.push(p);
  }
  batch(
    figure,
    corners,
    metal,
    vertices.length,
    (d, i) => {
      d.position.copy(vertices[i]);
    },
    3,
  );
  const faceIdsForGames = [19, 3, 15, 11, 7, 0];
  let first = true;
  return Object.assign(
    ({ time, mouse, leaving, game, dt, instant }) => {
      cage(time, mouse, leaving);
      figure.quaternion.slerp(
        faces[faceIdsForGames[game]],
        first || instant ? 1 : 1 - Math.exp(-dt * 6),
      );
      first = false;
      root.rotation.set(
        -0.17 + mouse.y * 0.38 + Math.sin(time * 0.62) * 0.17,
        0.35 * Math.sin(time * 0.58) + mouse.x * 0.75 + leaving * 3,
        0.14 * Math.cos(time * 0.46) + 0.18,
      );
      root.position.y = 0.14 * Math.sin(time * 1.15);
      figure.scale.setScalar(1 - smooth(0.04, 0.46, leaving) * 0.985);
    },
    { dispose: () => map.dispose() },
  );
}

export function makeComputer(root, u, load) {
  const computer = group(root, 0, -1.35, 0),
    lid = group(computer, 0, 0.06, -1.64);
  const alloy = chrome(u, 0.68, 0.69, 0.86, 0.04),
    edge = chrome(u, 0.86, 0.94, 1, 0.15);
  function box(group, w, h, d, mat, x, y, z, r = 0.05) {
    const block = mesh(group, new RoundedBoxGeometry(w, h, d, 2, r), mat);
    block.position.set(x, y, z);
    return block;
  }
  const dark = shader(
    u,
    metalVertex,
    surface +
      /* glsl */ `
 void main(){gl_FragColor=vec4(vec3(.021,.03,.072)+silver(normalize(N),normalize(V))*.081,fade);}
 `,
  );
  box(computer, 6.96, 0.18, 4.05, alloy, 0, -0.05, 0.32, 0.078);
  box(computer, 6.88, 0.045, 3.98, edge, 0, 0.05, 0.32);
  box(computer, 6.39, 0.035, 2.14, dark, 0, 0.085, -0.245);
  box(computer, 2.31, 0.028, 1.17, alloy, 0, 0.085, 1.56);
  box(lid, 6.96, 4.05, 0.156, edge, 0, 2.04, 0, 0.07);
  box(lid, 6.88, 3.96, 0.084, dark, 0, 2.04, 0.06, 0.035);
  const screen = picture(lid, u, load, "/assets/showcase/chat-products/cover.jpg", 6.61, 3.718);
  computer.traverse((part) => {
    if (part.isMesh) part.userData.action = "reel";
  });
  screen.u.bend.value = 0;
  screen.panel.position.set(0, 2.07, 0.114);
  batch(computer, new RoundedBoxGeometry(0.383, 0.082, 0.337, 2, 0.043), dark, 75, (d, i) => {
    const row = Math.floor(i / 15),
      col = i % 15;
    d.position.set((col - 7) * 0.412, 0.14, row * 0.397 - 1.037);
    if (row === 4 && col === 7) d.scale.x = 5.28;
    if (row === 4 && [5, 6, 8, 9].includes(col)) d.scale.setScalar(0.001);
  });
  const active = halo(computer, u, 7, [0.2, 0.46, 1], 0.39, 4);
  active.position.set(0, 0.37, -0.69);
  active.rotation.x = -1.55;
  active.scale.y = 0.55;
  const stars = sparkles(root, u, 900, (r, i) => {
    const angle = TAU * r(),
      radius = 3.66 + r();
    return [Math.cos(angle) * radius, Math.sin(angle) * radius, r() * 4 - 2];
  });
  const blue = halo(root, u, 13, [0.27, 0.42, 0.94], 0.81);
  blue.position.z = -2.23;
  const satellites = group(root);
  for (let i = 0; i < 3; i++) {
    const hoop = ring(satellites, 4.3 + i * 0.19, 0.013, edge, 1.31 + 0.045 * i);
    hoop.position.y = -2.22;
  }
  return ({ mouse, time, leaving }) => {
    screen.update();
    const arrival = smooth(-0.55, -0.05, leaving);
    const depart = smooth(0.02, 0.43, leaving);
    lid.rotation.x = 1.48 - 1.7 * arrival + 1.7 * depart;
    computer.rotation.set(
      0.28 + mouse.y * 0.27,
      0.29 + 0.19 * Math.sin(time * 0.43) + mouse.x * 0.45 + (arrival - 1) * 2.45 + depart * 3,
      0.06 + 0.045 * Math.sin(time * 0.84),
    );
    computer.position.y = -1.32 + Math.sin(time * 0.95) * 0.14 + depart * 6;
    stars.rotation.z = time * 0.061;
    satellites.rotation.z = 0.18 * Math.sin(time * 0.31);
  };
}

export function makeCrown(root, u) {
  const crown = group(root);
  const gold = chrome(u, 1.42, 1.07, 0.59, 0.14),
    light = chrome(u, 1.52, 1.34, 1.04, 0.22),
    gem = chrome(u, 0.47, 0.72, 1.29, 0.17);
  const profile = [
    [1.78, -1.77],
    [1.97, -1.77],
    [2.11, -1.72],
    [2.13, -1.61],
    [2.05, -1.54],
    [2.01, -1.22],
    [2.1, -1.13],
    [2.12, -1.04],
    [2.06, -0.96],
    [1.81, -0.96],
    [1.78, -1.77],
  ];
  mesh(
    crown,
    new T.LatheGeometry(
      profile.map((p) => new T.Vector2(...p)),
      104,
    ),
    gold,
  );
  for (const y of [-1.74, -1.08, -1.55]) {
    ring(crown, 2.1, 0.034, light, Math.PI / 2).position.y = y;
  }
  const peakCount = 10,
    ray = new T.OctahedronGeometry(1),
    stone = new T.IcosahedronGeometry(1, 0);
  batch(crown, ray, gold, peakCount * 7, (d, i) => {
    const a = (TAU * i) / (peakCount * 7),
      band = i % 7;
    const h =
      0.75 +
      Math.pow(0.5 + 0.5 * Math.cos((band * TAU) / 7), 2) * (Math.floor((i + 3) / 7) % 2 ? 1.92 : 2.95);
    const radius = 2.08 + 0.091 * h;
    d.position.set(Math.sin(a) * radius, h * 0.5 - 1.13, Math.cos(a) * radius);
    d.rotation.set(0.19, a, 0, "YXZ");
    d.scale.set(0.205, h * 0.6, 0.206);
  });
  batch(crown, stone, light, peakCount * 2, (d, i) => {
    const a = (TAU * i) / peakCount;
    const h = i % 2 === 0 ? 2.98 : 1.83;
    const r = i >= peakCount ? 2.17 : 2.07 + (h + 1.1) * 0.182;
    d.position.set(Math.sin(a) * r, i >= peakCount ? -1.33 : h, Math.cos(a) * r);
    d.scale.setScalar(i >= peakCount ? 0.174 : 0.133);
  });
  batch(crown, ray, gem, peakCount, (d, i) => {
    const a = (i * TAU) / peakCount;
    d.position.set(2.44 * Math.sin(a), i % 2 === 0 ? 0.42 : 0.1, 2.44 * Math.cos(a));
    d.rotation.set(0.13, a, 0, "YXZ");
    d.scale.set(0.26, i % 2 === 0 ? 0.71 : 0.51, 0.3);
  });
  batch(crown, new T.SphereGeometry(0.047, 6, 5), light, 140, (d, i) => {
    const a = (i * TAU) / 140;
    d.position.set(2.1 * Math.sin(a), -1.32, 2.1 * Math.cos(a));
  });
  const lines = surround(root, u, 3.6);
  const ember = halo(crown, u, 7, [1, 0.52, 0.17], 0.8);
  ember.position.z = -1;
  const sparks = sparkles(
    crown,
    u,
    580,
    (r, i) => {
      const a = r() * TAU,
        radius = 1 + r() * 1.9;
      return [Math.sin(a) * radius, r() * 4.7 - 2, Math.cos(a) * radius];
    },
    931,
    1.3,
  );
  return ({ time, mouse, leaving }) => {
    crown.rotation.set(
      0.26 + 0.08 * Math.sin(time * 0.34) + mouse.y * 0.24,
      time * 0.24 + mouse.x * 0.54 + leaving * 2,
      -0.135,
    );
    crown.position.y = -0.44 + 0.13 * Math.cos(time);
    sparks.rotation.y = -time * 0.16;
    lines(time, mouse, leaving);
    crown.position.x = smooth(0.04, 0.45, leaving) * 7;
  };
}
