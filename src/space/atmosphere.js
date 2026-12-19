import * as T from "three";
import { shader, screenVertex, mesh, uniform, seeded, points, TAU } from "./studio.js";

// Static tile of independent noise channels. All the time evolution happens on the GPU.
function noiseTexture() {
  const rand = seeded(909),
    d = new Uint8Array(256 * 256 * 4);
  for (let i = 0; i < d.length; i++) d[i] = Math.floor(rand() * 256);
  const texture = new T.DataTexture(d, 256, 256);
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.minFilter = texture.magFilter = T.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}
const skyFragment = /* glsl */ `
 varying vec2 vUv;
 uniform sampler2D dusk,grain;
 uniform vec2 mouse,anchor;
 uniform float time,aspect,sky,water,port;
 uniform vec3 tint;
 void main(){
  vec2 uv=vUv;
  float lineY=water;
  vec2 skyUV=vec2(.5+(uv.x-.5)*min(1.,aspect*.6),.053+.947*(uv.y-lineY)/(1.-lineY));
  skyUV.x+=.012*mouse.x;
  vec3 matte=texture2D(dusk,skyUV).rgb;
  vec2 q=uv-anchor;
  q.x*=aspect;
  float d=length(q);
  float t=time*.008;
  vec2 drifting=vec2(q.x*.2-q.y*.12,q.y*.17+q.x*.09);
  vec3 dust=texture2D(grain,drifting*.18+t*.1).rgb;
  float clouds=texture2D(grain,drifting*.36+dust.rg*.035-vec2(t*.04,0.)).r*.23
   +texture2D(grain,drifting*.076+vec2(.31,t*.06)).g*.48+dust.b*.29;
  vec3 night=vec3(.014,.021,.06)+tint*(.038+.26*clouds*clouds)*exp(-d*d*2.5);
  night+=tint*.16*pow(clouds,2.)*smoothstep(-.3,.6,q.y+q.x*.5);
  vec3 dawn=matte*mix(vec3(.46,.54,.78),vec3(.82,.87,1.),smoothstep(.06,.75,uv.x));
  vec3 color=mix(night,dawn,sky);
  color+=tint*exp(-d*d*6.)*(.21+.22*clouds);
  color+=tint*exp(-d*d*35.)*.16*port;
  gl_FragColor=vec4(color,1.);
 }`;

const surfaceFragment = /* glsl */ `
 varying vec2 vUv;
 uniform sampler2D viewTex,grain;
 uniform vec2 anchor,mouse;
 uniform float time,water,travel,sky,aspect,grade;
 uniform vec3 tint;
 vec3 haze(vec2 uv){
  vec3 broad=textureLod(viewTex,uv,5.8).rgb;
  vec3 sharp=textureLod(viewTex,uv,3.2).rgb;
  return max(vec3(0.),broad-.5)*.135+max(vec3(0.),sharp-.72)*.20;
 }
 void main(){
   vec2 uv=vUv;
   vec2 radial=(uv-.5);
   float radius=dot(radial,radial);
   vec2 p=uv;
   float level=water-uv.y;
   float crest=0.;
   float d=0.;
   if(level>0.){
     d=level/max(.001,water);
     // Project a rippled plane into the reflected screen, densely spaced near the horizon.
     vec2 q=vec2((uv.x-anchor.x)*aspect,1.)/(.34+d);
     float t=time*.04;
     vec2 n1=texture2D(grain,q*vec2(.13,.33)+vec2(t*.14,t*.2)).xy-.5;
     vec2 n2=texture2D(grain,q*vec2(.38,.91)+vec2(-t*.55,t*.63)).xy-.5;
     vec2 n3=texture2D(grain,q*vec2(.71,2.6)+vec2(t*.36,-t)).xy-.5;
     vec2 normal=n1*.56+n2*.29+n3*.15;
     float s=smoothstep(0.,.09,d);
     p.y=water+abs(level*1.14+normal.x*(.08+.28*d)*s);
     p.x+=normal.y*.038*d;
     crest=smoothstep(.16,.35,normal.x)*s;
   }
   vec2 split=radial*radius*(.0028+.038*travel);
   vec3 c=texture2D(viewTex,p).rgb;
   if(travel>.005){
     c.r=texture2D(viewTex,p+split).r;
     c.b=texture2D(viewTex,p-split).b;
     vec2 speed=(p-anchor)*travel*.034;
     c=c*.58+texture2D(viewTex,p+speed).rgb*.23+texture2D(viewTex,p+speed*2.).rgb*.12+texture2D(viewTex,p+speed*3.).rgb*.07;
   }
   c+=haze(p);
   if(level>0.){
     c=c*vec3(.70,.78,.94)*(1.-.58*d)+vec3(.014,.026,.061);
     float glints=exp(-pow(abs(uv.x-anchor.x)*aspect*3.,2.));
     c+=tint*crest*(.21+glints*.47);
     c+=vec3(.34,.43,.65)*exp(-abs(level)*220.)*.42;
   }
   c*=1.-.73*radius;
   c+=.012*(texture2D(grain,gl_FragCoord.xy/256.).r-.5);
   c=mix(c,c.bgr,grade);
   c*=1.-(1.-smoothstep(.95,1.34,aspect))*sky*.66*(1.-smoothstep(.12,.54,uv.y));
   gl_FragColor=vec4(c,1.);
 }`;
export function atmosphere(scene, shared, load) {
  const target = new T.WebGLRenderTarget(1, 1, {
    minFilter: T.LinearMipmapLinearFilter,
    generateMipmaps: true,
    samples: 2,
  });
  const grain = noiseTexture();
  const backdropUrl = document.getElementById("night-sky")?.href || "/assets/nocturne.webp";
  const u = {
    ...shared,
    grain: uniform(grain),
    dusk: uniform(load(backdropUrl)),
    viewTex: uniform(target.texture),
  };
  const post = new T.Scene(),
    flatCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const backdrop = mesh(
    scene,
    new T.PlaneGeometry(2, 2),
    shader(u, screenVertex, skyFragment, { depthTest: false, depthWrite: false, transparent: false }),
    -20,
  );
  backdrop.frustumCulled = false;
  const quad = mesh(
    post,
    new T.PlaneGeometry(2, 2),
    shader(u, screenVertex, surfaceFragment, {
      depthTest: false,
      depthWrite: false,
      transparent: false,
    }),
  );
  quad.frustumCulled = false;
  return {
    resize: (w, h) => target.setSize(w, h),
    render(renderer, camera) {
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      renderer.render(post, flatCam);
    },
    dispose() {
      target.dispose();
      grain.dispose();
      quad.geometry.dispose();
      quad.material.dispose();
    },
  };
}

export function motes(scene, shared) {
  const rand = seeded(811),
    p = [],
    seeds = [];
  for (let i = 0; i < 3200; i++) {
    const a = TAU * rand(),
      r = Math.sqrt(rand()) * 19;
    p.push(r * Math.cos(a), r * Math.sin(a) * 0.63, -rand() * 36);
    seeds.push(rand(), rand(), rand());
  }
  points(
    scene,
    [
      ["position", p, 3],
      ["seed", seeds, 3],
    ],
    shared,
    /* glsl */ `
 uniform float time,px,travel;
 attribute vec3 seed;
 varying vec4 light;
 varying vec2 heading;
 uniform vec3 tint;
 void main(){
  vec3 p=position;
  p.z=cameraPosition.z-mod(cameraPosition.z-p.z+360.,36.);
  float t=time*.21+seed.y*80.;
  p.xy+=vec2(sin(t),cos(t*1.34))*.34;
  vec4 mv=modelViewMatrix*vec4(p,1.);
  float dist=-mv.z;
  float fade=smoothstep(.1,1.8,dist)*(1.-smoothstep(25.,36.,dist));
  float glow=.3+.68*pow(.5+.5*cos(seed.x*70.+time*(.6+seed.y)),2.);
  float size=.027+pow(seed.x,6.)*.24;
  heading=normalize(mv.xy+.001);
  gl_PointSize=clamp(px*size/max(1.,dist)*(1.+travel*1.8),1.,56.);
  gl_Position=projectionMatrix*mv;
  light=vec4(mix(tint,vec3(1.,.83,.74),seed.z*.85),glow*fade);
 }`,
    /* glsl */ `
 varying vec4 light;
 varying vec2 heading;
 uniform float travel;
 void main(){
  vec2 q=gl_PointCoord-.5;
  float d=length(q)*2.;
  q.y*=-1.;
  float beam=abs(dot(q,vec2(-heading.y,heading.x)));
  float b=mix(2.1*exp(-9.*d)+.12*exp(-3.*d),exp(-beam*85.)*(1.-smoothstep(.1,1.,d)),travel);
  gl_FragColor=vec4(light.rgb,b*light.a*(1.-smoothstep(.73,1.,d)));
 }`,
    9,
  );
}
