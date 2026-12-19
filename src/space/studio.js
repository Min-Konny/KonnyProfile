import * as T from "three";

export const TAU = Math.PI * 2;
export const mix = (a, b, t) => a + (b - a) * t;
export const clamp = (v) => Math.min(1, Math.max(0, v));
export const smooth = (a, b, x) => {
  const u = clamp((x - a) / (b - a));
  return u * u * (3 - 2 * u);
};
export const uniform = (value) => ({ value });
export function seeded(seed) {
  return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
}
export const baseVertex = /* glsl */ `
 varying vec2 vUv;
 void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
`;
export const screenVertex = /* glsl */ `
 varying vec2 vUv;
 void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`;
export function shader(shared, vertexShader, fragmentShader, settings = {}) {
  return new T.ShaderMaterial({
    uniforms: shared,
    vertexShader,
    fragmentShader,
    transparent: true,
    ...settings,
  });
}
export function mesh(group, geometry, material, order = 0) {
  const obj = new T.Mesh(geometry, material);
  obj.renderOrder = order;
  group.add(obj);
  return obj;
}
export function batch(group, geometry, material, count, setup, order = 0) {
  const object = new T.InstancedMesh(geometry, material, count);
  const dummy = new T.Object3D();
  for (let i = 0; i < count; i++) {
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(1);
    const c = setup(dummy, i);
    dummy.updateMatrix();
    object.setMatrixAt(i, dummy.matrix);
    if (c) object.setColorAt(i, c);
  }
  object.renderOrder = order;
  object.frustumCulled = false;
  group.add(object);
  return object;
}
export function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}

export function points(parent, array, shared, vertex, fragment, order = 2, settings = {}) {
  const g = new T.BufferGeometry();
  for (const [name, data, size] of array) g.setAttribute(name, new T.Float32BufferAttribute(data, size));
  const p = new T.Points(
    g,
    shader(shared, vertex, fragment, { depthWrite: false, blending: T.AdditiveBlending, ...settings }),
  );
  p.frustumCulled = false;
  p.renderOrder = order;
  parent.add(p);
  return p;
}
export const starFragment = /* glsl */ `
 varying vec4 light;
 void main(){
  vec2 q=abs(gl_PointCoord-.5)*2.;
  float d=length(q);
  float core=exp(-d*11.)*2.6+.34*exp(-d*3.8);
  float crossGlow=.55*pow(max(0.,1.-d),2.)*exp(-36.*min(q.x,q.y));
  gl_FragColor=vec4(light.rgb,light.a*(core+crossGlow)*smoothstep(0.,.4,1.-d));
 }`;
export function sparkles(root, shared, n, where, seed = 18, scale = 1) {
  const rand = seeded(seed),
    pos = [],
    seeds = [];
  for (let i = 0; i < n; i++) {
    pos.push(...where(rand, i));
    seeds.push(rand(), rand(), rand());
  }
  return points(
    root,
    [
      ["position", pos, 3],
      ["seed", seeds, 3],
    ],
    { ...shared, size: uniform(scale) },
    /* glsl */ `
 uniform float time,px,fade,size;
 uniform vec3 tint;
 attribute vec3 seed;
 varying vec4 light;
 void main(){
   float t=time*.52+seed.x*43.;
   vec3 p=position+vec3(sin(t+seed.x*9.),cos(t*.72),cos(t))*seed.y*.13;
   vec4 mv=modelViewMatrix*vec4(p,1.);
   float glow=.58+.42*cos(time*(1.+seed.z*2.)+seed.x*248.);
   gl_Position=projectionMatrix*mv;
   gl_PointSize=clamp(size*(.03+.14*seed.z*seed.z+.6*pow(seed.z,20.))*px/max(.6,-mv.z),1.5,84.);
   light=vec4(mix(tint,vec3(1.,.94,.88),seed.y),glow*fade*smoothstep(.1,1.9,-mv.z));
 }`,
    starFragment,
    6,
  );
}

export const metalVertex = /* glsl */ `
 varying vec3 N,V,paint;
 varying vec2 vUv;
 void main(){
   vec3 p=position,n=normal;
   paint=vec3(1.);
   #ifdef USE_INSTANCING
    p=(instanceMatrix*vec4(p,1.)).xyz;
    mat3 im=mat3(instanceMatrix);
    n=im*(n/vec3(dot(im[0],im[0]),dot(im[1],im[1]),dot(im[2],im[2])));
   #endif
   #ifdef USE_INSTANCING_COLOR
    paint=instanceColor;
   #endif
   vec4 mv=modelViewMatrix*vec4(p,1.);
   vUv=uv; V=-mv.xyz;N=normalize(normalMatrix*n);
   gl_Position=projectionMatrix*mv;
 }
`;
// Analytic strips of light give the polished edges a consistent environment at every scale.
export const surface = /* glsl */ `
 varying vec3 N,V,paint;
 varying vec2 vUv;
 uniform float time,fade;
 uniform vec3 tint;
 vec3 silver(vec3 n,vec3 v){
   vec3 r=reflect(-v,n);
   float fres=pow(max(0.,1.-abs(dot(n,v))),2.);
   float side=dot(r,vec3(.71,.48,.51));
   vec3 color=mix(vec3(.035,.046,.12),tint*.85,pow(abs(r.y),1.6));
   color+=vec3(.36,.27,.43)*smoothstep(.25,.32,r.z);
   color+=vec3(.83,.95,1.15)*(.38*smoothstep(.79,.87,r.y)+.9*exp(-80.*abs(side-.12)));
   color+=vec3(.94,.79,.67)*.8*smoothstep(.56,.65,side);
   color+=mix(vec3(.5,.62,1.),tint,.65)*pow(abs(r.x),8.);
   color+=vec3(.8,.8,1.)*pow(abs(dot(r,normalize(vec3(-.15,.81,-.55)))),36.);
   return color+.5*fres*vec3(.82,.9,1.);
 }`;
export function chrome(shared, r = 1, g = 1, b = 1, glow = 0.06) {
  return shader(
    { ...shared, alloy: uniform(new T.Vector3(r, g, b)), glow: uniform(glow) },
    metalVertex,
    surface +
      /* glsl */ `
 uniform vec3 alloy;uniform float glow;
 void main(){
   vec3 c=silver(normalize(N),normalize(V));
   gl_FragColor=vec4((c+glow)*alloy*paint,fade);
 }`,
    { side: T.DoubleSide, forceSinglePass: true },
  );
}
export function halo(parent, shared, width, color, brightness = 1, order = -4) {
  const mat = shader(
    { ...shared, glowColor: uniform(new T.Vector3(...color)), gain: uniform(brightness) },
    baseVertex,
    /* glsl */ `
 varying vec2 vUv;
 uniform float fade,gain;
 uniform vec3 glowColor;
 void main(){float d=length(vUv-.5)*2.;
 gl_FragColor=vec4(glowColor,pow(max(0.,1.-d*d),4.)*gain*fade);}
 `,
    { blending: T.AdditiveBlending, depthWrite: false },
  );
  return mesh(parent, new T.PlaneGeometry(width, width), mat, order);
}
export function ring(parent, r, thickness, material, tilt = 0, segments = 180) {
  const obj = mesh(parent, new T.TorusGeometry(r, thickness, 8, segments), material);
  obj.rotation.x = tilt;
  return obj;
}
export function crystal(parent, shared, n, setup, order = 0) {
  const geometry = new T.OctahedronGeometry(1, 0);
  return batch(parent, geometry, chrome(shared, 1, 1, 1, 0.04), n, setup, order);
}
