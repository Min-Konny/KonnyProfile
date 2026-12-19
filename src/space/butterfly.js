import * as T from "three";
import { mesh, shader, chrome, group, halo, seeded, ring, sparkles, TAU, smooth } from "./studio.js";
import { flowers, wind } from "./flora.js";

// The radius of a wing from its hinge, from the upper apex to the scalloped hindwing.
function profile(s) {
  const spline = [
    [0, 0.36],
    [0.07, 0.58],
    [0.21, 0.95],
    [0.26, 1],
    [0.35, 0.96],
    [0.43, 0.8],
    [0.515, 0.58],
    [0.56, 0.637],
    [0.68, 0.68],
    [0.78, 0.65],
    [0.86, 0.62],
    [0.92, 0.43],
    [1, 0.22],
  ];
  let i = 1;
  while (i < spline.length - 1 && s > spline[i][0]) i++;
  const [s0, r0] = spline[i - 1],
    [s1, r1] = spline[i];
  const t = (s - s0) / (s1 - s0);
  const soft = (t + t * t * (3 - 2 * t)) * 0.5;
  return (
    (r0 + (r1 - r0) * soft) * (1 - 0.051 * Math.sin(s * 51) ** 2 * s) +
    0.16 * Math.exp(-(((s - 0.842) * 90) ** 2))
  );
}
function wing() {
  const shape = new T.PlaneGeometry(1, 1, 38, 120);
  const { uv, position } = shape.attributes;
  for (let i = 0; i < uv.count; i++) {
    const s = uv.getY(i),
      r = uv.getX(i);
    const a = 1.42 - s * 2.69,
      dist = profile(s) * r;
    const x = dist * Math.cos(a),
      y = dist * Math.sin(a);
    const curl = r * r * 0.096 + 0.08 * Math.sin(s * 5) * r + 0.019 * Math.sin(51 * s) * r * r;
    position.setXYZ(i, x * 3.42, 0.33 - s * 0.84 + y * 3.15, curl * 3.42);
  }
  shape.computeVertexNormals();
  return shape;
}

const wingVertex = /* glsl */ `
 varying vec2 vUv;
 varying vec3 n,v;
 uniform float time;
 void main(){
   vUv=uv;
   vec3 pos=position;
   pos.z+=.09*uv.x*sin(time*3.1-uv.y*4.5);
   vec4 mv=modelViewMatrix*vec4(pos,1.);
   v=-mv.xyz;n=normalMatrix*normal;
   gl_Position=projectionMatrix*mv;
 }`;
const wingFragment = /* glsl */ `
 varying vec2 vUv;
 varying vec3 n,v;
 uniform float time,fade,variant;
 uniform vec3 tint;
 float hash(vec2 p){return fract(528.25*fract(dot(p,vec2(.7831,.6111))));}
 void main(){
  float r=vUv.x,s=vUv.y;
  float angle=abs(dot(normalize(n),normalize(v)));
  float shine=pow(abs(dot(normalize(n),normalize(vec3(-.33,.19,.923)))),18.);
  float grain=hash(floor(vUv*vec2(490.,1200.)));
  float irid=.5+.5*sin(5.7*r-5.*s+time*.85+variant*1.6+angle*4.);
  float channels=s*16.+.22*cos(r*5.+s*12.)+.15*sin(r*2.-s*8.);
  float cell=fract(channels),edge=min(cell,1.-cell);
  float span=r+.037*sin(s*19.)+.037*sin(s*31.)+.041*cos(cell*6.283);
  float base=smoothstep(.08,.44,r)*(1.-smoothstep(.68,.82,span));
  float ridge=smoothstep(.012,.069,edge);
  float thin=smoothstep(.0,.034,edge);
  float net=smoothstep(.008,.024,abs(r-.41-.07*sin(s*21.)));
  vec3 luminous=mix(vec3(.30,.27,1.),tint,irid)*vec3(.99,1.17,1.12);
  luminous+=.31*vec3(1.,.28,.69)*sin(s*7.+r*5.);
  luminous+=.25*vec3(.4,.93,1.)*pow(abs(sin(s*53.+r*2.)),2.);
  vec3 shell=vec3(.046,.037,.14)+.27*tint*shine;
  vec3 c=mix(shell,luminous,base*ridge*net);
  c+=vec3(.75,.88,1.)*(.07+.50*shine)*pow(1.-thin,2.);
  c+=vec3(.86,.83,1.)*smoothstep(.978,.993,r);
  float pearl=length(vec2((r-.885-.015*sin(s*36.))*8.,(cell-.5)*1.6));
  c+=vec3(.8,.94,1.)*(1.-smoothstep(.2,.34,pearl));
  float accent=pow(.5+.5*cos(164.*s+3.*r),5.);
  c+=vec3(.8,.65,1.)*accent*exp(-abs(r-.925)*69.);
  c*=.76+grain*.39;
  c+=pow(grain,45.)*base*.55+shine*.25*vec3(.35,.6,1.);
  c+=.58*pow(1.-angle,3.)*tint;
  c+=vec3(.72,.84,1.)*pow(max(0.,cos(7.*r-8.*s-time*1.55)),24.)*.32;
  gl_FragColor=vec4(c,fade*(.91+.09*grain));
 }`;
function makeBody(parent, metal) {
  const body = mesh(parent, new T.SphereGeometry(1, 14, 12), metal, 4);
  body.scale.set(0.088, 0.81, 0.12);
  body.position.y = -0.26;
  const thorax = mesh(parent, new T.SphereGeometry(0.146, 12, 12), metal, 4);
  thorax.scale.y = 1.76;
  thorax.position.y = 0.16;
  mesh(parent, new T.SphereGeometry(0.105, 12, 12), metal, 4).position.y = 0.45;
  for (const side of [-1, 1]) {
    const curve = new T.CatmullRomCurve3(
      [
        [0.03, 0.48, 0.04],
        [0.11, 0.78, 0.16],
        [0.38, 1.12, 0.28],
        [0.53, 1.19, 0.35],
      ].map(([x, y, z]) => new T.Vector3(x * side, y, z)),
    );
    mesh(parent, new T.TubeGeometry(curve, 14, 0.011, 5, false), metal, 4);
    mesh(parent, new T.SphereGeometry(0.035, 8, 6), metal, 4).position.copy(curve.getPoint(1));
  }
}
export function butterflies(parent, shared, count = 1) {
  const material = shader(shared, wingVertex, wingFragment, {
    side: T.DoubleSide,
    forceSinglePass: true,
  });
  const metal = chrome(shared, 1.21, 1.01, 0.88, 0.16);
  const geo = wing();
  const swarm = [];
  for (let i = 0; i < count; i++) {
    const body = group(parent);
    const pair = [-1, 1].map((side) => {
      const w = mesh(body, geo, material, 3);
      w.scale.x = side;
      return w;
    });
    makeBody(body, metal);
    swarm.push({ body, pair });
  }
  return swarm;
}
export function flutter({ pair, body }, t, amount = 1) {
  const flap = (0.35 + 0.53 * Math.sin(t) + 0.095 * Math.sin(2 * t + 0.4)) * amount;
  pair[0].rotation.y = flap;
  pair[1].rotation.y = -flap;
  body.rotation.x = -0.18 + 0.09 * Math.sin(t + 0.4);
}
export function makeGarden(root, u, load, mobile) {
  const wings = butterflies(root, u, 3);
  wings[0].body.traverse((part) => {
    if (part.isMesh) part.userData.action = "hobby";
  });
  const glow = halo(root, u, 11, [0.31, 0.47, 0.85], 0.47);
  glow.position.z = -1;
  const petals = wind(root, u, mobile ? 46 : 108, 925);
  const stars = sparkles(
    root,
    u,
    mobile ? 470 : 880,
    (r, i) => {
      const a = r() * TAU,
        rad = 1.6 + r() * 3.8;
      return [rad * Math.cos(a), rad * Math.sin(a) * 0.8, -0.2 + r() * 2.3];
    },
    917,
  );
  const orbit = group(root, 0, 0, -0.18);
  ring(orbit, 3.26, 0.011, chrome(u, 1.23, 0.94, 1, 0.2), 0.4);
  ring(orbit, 3.47, 0.009, chrome(u), -0.29);
  const samples = [],
    rand = seeded(412);
  for (let i = 0; i < 100; i++) {
    const a = 4.72 + rand() * 1.35 - rand() * 1.35;
    samples.push([
      Math.cos(a) * 3.12,
      Math.sin(a) * 3.15 + (rand() - 0.5) * 0.54,
      0.1 + rand() * 0.6,
      0.058 + 0.29 * rand() ** 2,
    ]);
  }
  flowers(orbit, u, samples);
  return ({ time, mouse, leaving }) => {
    const rise = smooth(0.005, 0.44, leaving);
    wings.forEach(({ body }, i) => {
      const t = time * (i ? 1.16 : 0.68) + i * 3.014;
      flutter(wings[i], i ? time * 5.2 + i : time * 2.7);
      const side = i === 1 ? 1 : -1;
      body.scale.setScalar(i ? 0.155 + i * 0.034 : 1.02);
      body.position.set(
        i ? side * (2.92 + 0.63 * Math.sin(t)) : Math.sin(t) * 0.15,
        (i ? side * 1.54 + 0.6 * Math.cos(t) : 0.11 * Math.sin(t * 2.6)) + rise * 6,
        i ? 0.55 + 0.6 * Math.sin(t) : 0.36,
      );
      body.rotation.y = -0.24 * Math.sin(t) + mouse.x * 0.49;
      body.rotation.z = (i ? -side * 0.42 : -0.19) + 0.13 * Math.sin(t) + mouse.y * 0.14 + rise * 1.43;
    });
    stars.rotation.z = time * 0.048;
    petals.rotation.z = -time * 0.076;
    orbit.rotation.z = 0.3 + 0.15 * Math.cos(time * 0.42);
    orbit.rotation.y = mouse.x * 0.31;
  };
}
