import { seeded, TAU, points, starFragment, halo } from "./studio.js";

// A twisting filament made from actual particles in world space. Near the camera
// its radius opens up so the visitor passes through the centre of the helix.
export function ribbon(root, u, mobile, amount = 1) {
  const rand = seeded(461);
  const p = [],
    seed = [];
  const count = (mobile ? 9600 : 24300) * amount;
  for (let i = 0; i < count; i++) {
    const band = i % 4;
    const t = rand() * 2 - 1;
    const scatter = (rand() - 0.5) * (rand() * 0.9 + 0.13);
    p.push(t, (band * TAU) / 4 + scatter, 0.64 + rand() * 0.88);
    seed.push(rand(), rand(), rand());
  }
  const g = points(
    root,
    [
      ["position", p, 3],
      ["seed", seed, 3],
    ],
    u,
    /* glsl */ `
  uniform float time,px,fade,travel;
  uniform vec3 tint;
  attribute vec3 seed;
  varying vec4 light;
  void main(){
   float h=position.x;
   float t=time*.48;
   float angle=position.y+4.*h+.36*sin(h*7.+t)+t;
   float r=position.z*(1.42+.29*cos(4.*angle+8.*h-time*.8)+.46*sin(h*12.+t));
   vec3 world=vec3(r*cos(angle)+.62*sin(h*4.-t),h*10.,r*sin(angle));
   world.xz*=1.+travel*.65;
   vec4 mv=modelViewMatrix*vec4(world,1.);
   gl_Position=projectionMatrix*mv;
   gl_PointSize=clamp(px*(.014+.048*seed.x+.14*pow(seed.z,24.))/max(.1,-mv.z),1.3,42.);
   vec3 hue=mix(vec3(.23,.5,1.),vec3(1.,.45,.86),.5+.5*cos(position.y+h*4.+time*.28));
   light=vec4(mix(hue,tint,.14)+.21*seed.z,(.37+.42*pow(abs(sin(t*2.+seed.y*42.)),2.))*fade);
  }`,
    starFragment,
    1,
  );
  const cloud = halo(root, u, 10, [0.45, 0.33, 0.82], 0.66);
  cloud.scale.y = 2.1;
  return g;
}

// Staggered arcs pass the lens as the camera leaves each chapter. The depth
// wraps once per flight, avoiding a camera reset or a second particle scene.
export function slipstream(scene, u, mobile) {
  const rng = seeded(74),
    xyz = [],
    seeds = [];
  for (let i = 0; i < (mobile ? 5000 : 14600); i++) {
    const band = i % 3;
    const a = (band * TAU) / 3 + (rng() - 0.5) * rng() * 0.9;
    const r = 2.18 + rng() * 0.8;
    xyz.push(a, r, rng() * 21);
    seeds.push(rng(), rng(), rng());
  }
  return points(
    scene,
    [
      ["position", xyz, 3],
      ["seed", seeds, 3],
    ],
    u,
    /* glsl */ `
 uniform float travel,time,px,passage;
 uniform vec3 tint;
 attribute vec3 seed;
 varying vec4 light;
 void main(){
   float z=mod(cameraPosition.z+position.z+210.,21.);
   float a=position.x+z*.54+time*.46+cameraPosition.z*.22;
   float radius=position.y*(1.+.17*cos(z*1.34+a)+.068*sin(4.*a+time));
   vec3 p=vec3(cos(a)*radius,sin(a)*radius,cameraPosition.z-z);
   // The gallery is approached through two drifting streams, the laptop
   // through the lines of a circuit board, and the crown through a gold arc.
   if(passage==1.||passage==2.){
     float side=seed.x>.5?1.:-1.;
     float wave=sin(z*.64+time*.72+cameraPosition.z*.31);
     p.x=side*radius*(.91+.34*wave);
     p.y=cos(z*.53+time*.54+cameraPosition.z*.22)*side*1.84+(seed.z-.5)*1.9;
   }else if(passage==3.){
     float lane=floor(seed.x*26.)/26.;
     float rail=2.35+.22*smoothstep(3.,3.6,mod(z+lane*32.,8.));
     vec2 circuit=vec2(rail*(seed.y>.5?1.:-1.),(lane-.5)*4.7);
     p.xy=seed.z>.5?circuit:circuit.yx;
   }else if(passage==4.){
     float theta=seed.x*6.283+position.x+.2*time;
     p.xy=vec2(cos(theta),sin(theta))*radius*(.91+.27*sin(z*.71+time*.66));
   }
   p.xy+=cameraPosition.xy*.72;
   vec4 mv=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*mv;
   float bead=pow(seed.y,20.);
   gl_PointSize=clamp(px*(.022+.082*seed.z*seed.z+.26*bead)/max(.4,-mv.z),1.5,74.);
   vec3 fire=vec3(1.,.55,.23);
   vec3 ice=vec3(.21,.6,1.);
   if(passage==1.||passage==2.)fire=vec3(1.,.41,.81);
   if(passage==3.)fire=vec3(.18,1.,.94);
   if(passage==4.)ice=vec3(1.,.84,.41);
   vec3 color=mix(ice,fire,smoothstep(-.5,.9,cos(position.x+.28*z+seed.x)));
   color=mix(color,tint,.24)+.12*bead;
   float intensity=smoothstep(.28,.85,travel)*smoothstep(.9,4.,z)*(1.-smoothstep(10.,20.99,z));
   light=vec4(color,intensity*(.5+seed.z*.68+bead*.43));
 }`,
    starFragment,
    7,
  );
}
