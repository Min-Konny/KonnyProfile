import * as T from "three";
import {
  chrome,
  group,
  mesh,
  points,
  uniform,
  ring,
  halo,
  TAU,
  shader,
  sparkles,
  crystal,
  seeded,
  baseVertex,
  smooth,
} from "./studio.js";
import { flowers, wind } from "./flora.js";

const portraitSampling = /* glsl */ `
 uniform sampler2D portrait;
 uniform float look,fracture;
 vec4 samplePortrait(vec2 pos){
  vec2 uv=pos/6.+.5;
  if(look<1.5) {
    vec2 scale=look<.5?vec2(6.54,11.63):vec2(5.94,10.56);
    vec2 offset=look<.5?vec2(0.,1.52):vec2(.53,1.63);
    uv=(pos+offset)/scale+.5;
  }else if(look>2.5){uv.y=uv.y*.86+.11;}
  vec4 c=texture2D(portrait,clamp(uv,0.,1.));
  float r=length(pos);
  float rim=smoothstep(2.17,2.97,r);
  c.rgb=c.rgb*vec3(.86,.88,.98)+vec3(.045,.032,.018);
  c.rgb=mix(c.rgb,c.rgb*vec3(.61,.66,.95),smoothstep(1.3,2.95,-pos.y));
  c.rgb+=vec3(.06,.12,.22)*rim;
  c.a*=(1.-smoothstep(2.91,2.99,r));
  return c;
 }`;

function portraitDisc(root, shared, load, files, mobile) {
  const u = {
    ...shared,
    look: uniform(0),
    portrait: uniform(load(files[0])),
    fracture: uniform(0),
    spark: uniform(mobile ? 0.49 : 0.75),
  };
  const face = mesh(
    root,
    new T.CircleGeometry(3.01, 150),
    shader(
      u,
      baseVertex,
      portraitSampling +
        /* glsl */ `
 varying vec2 vUv;
 uniform float fade;
 void main(){
   vec2 p=(vUv-.5)*6.02;
   vec4 c=samplePortrait(p);
   if(c.a<.015)discard;
   float dist=length(p)/3.;
   float dust=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
   float strength=fracture*1.8+dist*.61+dust*.11;
   c.a*=1.-smoothstep(.95,1.52,strength);
   c.rgb+=vec3(.37,.55,1.)*smoothstep(.96,1.29,strength);
   gl_FragColor=vec4(c.rgb,fade*c.a);
 }`,
    ),
    1,
  );
  face.position.z = 0.06;
  const rand = seeded(193),
    coords = [],
    seeds = [];
  const num = mobile ? 16000 : 38500;
  for (let i = 0; i < num; i++) {
    const a = TAU * rand(),
      r = 2.97 * Math.sqrt(rand());
    coords.push(r * Math.cos(a), r * Math.sin(a), 0.1);
    seeds.push(rand(), rand(), rand());
  }
  const fragments = points(
    root,
    [
      ["position", coords, 3],
      ["seed", seeds, 3],
    ],
    u,
    portraitSampling +
      /* glsl */ `
 attribute vec3 seed;
 uniform float px,fade,spark;
 varying vec4 light;
 void main(){
  vec4 c=samplePortrait(position.xy);
  float r=length(position.xy);
  float f=smoothstep(.06,.96,fracture+.18*seed.x+.17*r-.35);
  float angle=atan(position.y,position.x)+f*(1.2+seed.y*2.);
  vec3 p=vec3(vec2(cos(angle),sin(angle))*(r+f*(1.5+3.*seed.x)),.14+f*(seed.z*6.-3.));
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp((.017+.06*seed.z)*px/max(.2,-mv.z),1.,14.);
  light=vec4(c.rgb*.73+vec3(.17,.24,.49),c.a*fade*spark*(1.-smoothstep(.72,1.,fracture))*smoothstep(.02,.24,fracture));
 }`,
    /* glsl */ `
 varying vec4 light;
 void main(){gl_FragColor=light*(1.-smoothstep(.06,.51,length(gl_PointCoord-.5)));}`,
    5,
  );
  let active = 0,
    next = 0,
    elapsed = 1;
  return (index, leaving, dt, instant, entrance) => {
    const texture = load(files[index]);
    if (index !== next && texture.image) {
      next = index;
      elapsed = instant ? 1 : 0;
    }
    elapsed = instant ? 1 : Math.min(1, elapsed + dt * 1.45);
    if (elapsed >= 0.5 && next !== active) {
      active = next;
      u.portrait.value = load(files[active]);
      u.look.value = active;
    }
    const d = Math.max(
      smooth(0.025, 0.41, leaving),
      Math.sin(elapsed * Math.PI) * 0.84,
      entrance * 0.54,
    );
    u.fracture.value = d;
    face.visible = d < 0.95;
    fragments.visible = d > 0.015 && d < 1;
  };
}

export function makePortal(root, shared, load, files, mobile, closing = false) {
  const rand = seeded(712);
  const silver = chrome(shared, 1, 1, 1, 0.05),
    gold = chrome(shared, 1.28, 1.04, 0.74, 0.13);
  const cabin = group(root);
  const aura = halo(cabin, shared, 11, [0.47, 0.53, 1], 0.64);
  aura.position.z = -1.2;
  const glass = mesh(
    cabin,
    new T.CircleGeometry(3.06, 144),
    shader(
      shared,
      baseVertex,
      /* glsl */ `
 varying vec2 vUv;
 uniform vec3 tint;
 uniform float fade,time;
 void main(){
   vec2 q=(vUv-.5)*2.;
   float r=length(q);
   float a=atan(q.y,q.x);
   float filament=.04*pow(.5+.5*cos(44.*r+sin(9.*a+time*.55)),4.);
   vec3 c=vec3(.012,.019,.06)+tint*(.23+.74*pow(r,5.)+filament);
   c+=vec3(.78,.94,1.)*pow(r,39.);
   c+=vec3(.35,.17,.32)*max(0.,sin(a+time*.38))*r;
   gl_FragColor=vec4(c,fade*(.53+.32*r));
 }`,
      { depthWrite: false },
    ),
    -1,
  );
  glass.position.z = -0.21;
  if (!closing) glass.userData.action = "avatar";
  const portrait = closing ? null : portraitDisc(cabin, shared, load, files, mobile);
  const frame = group(root);
  ring(frame, 3.055, 0.062, silver);
  ring(frame, 2.982, 0.013, gold).position.z = 0.078;
  ring(frame, 3.26, 0.02, gold, 0.04);
  const hoops = [];
  for (let k = 0; k < 4; k++) {
    const h = ring(frame, 3.15 + k * 0.093, k === 0 ? 0.038 : 0.011, k === 1 ? gold : silver);
    h.rotation.y = 0.1 + k * 0.081;
    hoops.push(h);
  }
  const circle = group(frame);
  crystal(circle, shared, 144, (d, i) => {
    const a = (TAU * i) / 144;
    d.position.set(3.43 * Math.cos(a), 3.43 * Math.sin(a), 0);
    d.rotation.z = a;
    d.scale.set(i % 12 === 0 ? 0.15 : i % 3 === 0 ? 0.06 : 0.022, 0.015, 0.023);
    return new T.Color().setRGB(1, 0.92, 0.86);
  });
  crystal(
    frame,
    shared,
    95,
    (d, i) => {
      const a = TAU * rand(),
        r = 3.12 + rand() * 0.47;
      d.position.set(r * Math.cos(a), r * Math.sin(a), rand() * 0.9 - 0.43);
      d.scale.setScalar(rand() * 0.075 + 0.015);
      d.scale.y *= 1 + rand() * 4;
      d.rotation.set(rand(), rand(), a + 1.53 + rand() * 0.45);
      return new T.Color().setRGB(0.76, 0.86, 1);
    },
    3,
  );
  const samples = [];
  for (let i = 0; i < (mobile ? 106 : 176); i++) {
    const a = (i % 3 === 0 ? 0.59 : 3.78) + (rand() + rand() - 1) * (i % 3 === 0 ? 0.68 : 1.16);
    const r = 3.05 + rand() * 0.56 - 0.26;
    samples.push([
      Math.cos(a) * r,
      Math.sin(a) * r,
      0.27 + rand() * 0.34,
      0.054 + Math.pow(rand(), 2) * 0.32,
    ]);
  }
  flowers(frame, shared, samples);
  const breeze = wind(root, shared, mobile ? 50 : 124, 8);
  const sparks = sparkles(frame, shared, 740, (random, i) => {
    const a = TAU * random(),
      r = 3.08 + (random() + random() - 1) * 0.7;
    return [r * Math.cos(a), r * Math.sin(a), random() * 1.7 - 0.7];
  });
  const flare = halo(frame, shared, 1.45, [0.66, 0.82, 1], 0.76, 7);
  const small = halo(frame, shared, 1.1, [1, 0.62, 0.78], 0.54, 7);
  const bridge = group(frame);
  bridge.visible = !closing;
  if (closing) aura.visible = false;
  // Two fine tilted bands orbit at different depths, crossing the lower part of the sculpture.
  const belt = ring(bridge, 4.1, 0.014, silver, 1.37);
  bridge.rotation.z = 0.31;
  bridge.position.y = -1.54;
  for (let j = 0; j < 2; j++) {
    const dot = mesh(bridge, new T.SphereGeometry(0.066, 16, 12), gold, 4);
    const a = 1 + j * 2.65;
    dot.position.set(
      4.1 * Math.cos(a),
      4.1 * Math.sin(a) * Math.cos(1.37),
      4.1 * Math.sin(a) * Math.sin(1.37),
    );
  }
  return ({ time, leaving, dt, avatar, mouse, instant, entrance }) => {
    const pass = smooth(0.09, 0.54, leaving);
    const assemble = closing ? 0 : entrance;
    if (portrait) portrait(avatar, leaving, dt, instant, assemble);
    glass.visible = !closing && leaving < 0.42;
    if (glass.visible) glass.scale.setScalar(Math.max(0.01, 1 - smooth(0.12, 0.4, leaving)));
    cabin.rotation.y = mouse.x * 0.041 - 0.83 * assemble;
    frame.rotation.y = 0.045 * Math.sin(time * 0.41) + mouse.x * 0.15 - 1.24 * assemble;
    frame.rotation.x = 0.03 * Math.sin(time * 0.62) - mouse.y * 0.08 + 0.39 * assemble;
    frame.rotation.z = 0.023 * Math.cos(time * 0.37) + pass * 0.52 - 0.87 * assemble;
    frame.position.z = assemble * 1.05;
    frame.scale.setScalar(1 + pass * 0.32);
    breeze.rotation.z = 0.043 * time + pass * 1.8 - assemble * 0.65;
    sparks.rotation.z = -time * 0.028;
    circle.rotation.z = 0.034 * time + assemble * 1.76;
    hoops.forEach((r, i) => {
      r.rotation.x = 0.18 * Math.sin(time * 0.28 + 2 * i) + assemble * (1.35 - i * 0.72);
      r.rotation.z = i + time * (0.15 + i * 0.032);
    });
    bridge.rotation.z = 0.28 + 0.072 * Math.cos(time * 0.74);
    belt.rotation.x = 1.37 + 0.017 * Math.sin(time * 0.87);
    const a = 0.36 * time + 1;
    flare.position.set(3.06 * Math.cos(a), 3.06 * Math.sin(a), 0.3);
    small.position.set(3.29 * Math.cos(a + 3.2), 3.29 * Math.sin(a + 3.2), 0.32);
  };
}
