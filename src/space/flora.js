import * as T from "three";
import { batch, chrome, seeded, group, TAU, shader, metalVertex, surface } from "./studio.js";

// A gently cupped, notched petal with a central fold. Each bloom shares this mesh.
function petalGeometry() {
  const geom = new T.PlaneGeometry(1, 1, 6, 8);
  const { position, uv } = geom.attributes;
  for (let i = 0; i < position.count; i++) {
    const x = uv.getX(i) * 2 - 1,
      y = uv.getY(i),
      w = 0.445 * Math.pow(Math.sin(Math.PI * y * 0.88), 0.7);
    const notch = 0.12 * Math.pow(1 - Math.abs(x), 4) * y ** 6;
    position.setXYZ(
      i,
      x * w,
      y - x * x * 0.19 * y ** 4 - notch,
      0.34 * y + 0.18 * x * x * y - 0.35 * y ** 4 + 0.03 * Math.cos(x * 6) * y,
    );
  }
  geom.computeVertexNormals();
  return geom;
}
function petals(shared) {
  return shader(
    shared,
    metalVertex,
    surface +
      /* glsl */ `
 void main(){
   vec3 n=normalize(N);
   if(!gl_FrontFacing)n=-n;
   vec3 v=normalize(V);
   float a=abs(n.z);
   float t=vUv.y;
   float edge=pow(abs(2.*vUv.x-1.),6.);
   float veins=.5+.5*cos(vUv.x*53.+t*1.9);
   vec3 base=paint*mix(.37,1.,sqrt(t))*(.38+.55*a+.14*n.y);
   vec3 c=base*(1.+.08*veins)+.16*silver(n,v)+.15*tint*t;
   c+=edge*.12*paint+vec3(.18,.13,.16)*pow(t,6.);
   gl_FragColor=vec4(c,fade);
 }`,
    { side: T.DoubleSide, forceSinglePass: true },
  );
}

export function flowers(parent, shared, samples, seed = 711) {
  const rand = seeded(seed),
    blooms = samples.map(([x, y, z, s]) => {
      const rot = new T.Quaternion().setFromEuler(
        new T.Euler(rand() * 1.7 - 0.86, rand() * 1.8 - 0.9, rand() * TAU),
      );
      const warmth = rand();
      const tone = new T.Color().setRGB(0.44 + 0.48 * warmth, 0.5 + 0.22 * rand(), 0.93 + rand() * 0.1);
      if (warmth > 0.82) tone.setRGB(0.99, 0.72 + 0.2 * rand(), 0.91);
      if (warmth < 0.2) tone.setRGB(0.2, 0.39, 0.8);
      return { pos: new T.Vector3(x, y, z), scale: s, rot, tone };
    });
  const pieces = 10;
  batch(
    parent,
    petalGeometry(),
    petals(shared),
    blooms.length * pieces,
    (dummy, i) => {
      const b = blooms[Math.floor(i / pieces)],
        j = i % pieces;
      dummy.position.copy(b.pos);
      dummy.quaternion.copy(b.rot);
      dummy.rotateZ((j * TAU) / 5 + (j >= 5 ? 0.59 : 0) + rand() * 0.21);
      dummy.rotateX((j >= 5 ? 0.5 : 0) + rand() * 0.23);
      dummy.scale.setScalar(b.scale * (j >= 5 ? 0.6 : 1) * (0.86 + 0.3 * rand()));
      return b.tone;
    },
    3,
  );
  batch(
    parent,
    new T.IcosahedronGeometry(0.15, 0),
    chrome(shared, 1.6, 1.18, 0.72, 0.27),
    blooms.length,
    (dummy, i) => {
      const b = blooms[i];
      dummy.position
        .set(0, 0, 0.14 * b.scale)
        .applyQuaternion(b.rot)
        .add(b.pos);
      dummy.scale.setScalar(b.scale);
    },
    4,
  );
}

export function wind(parent, shared, n, seed) {
  const rand = seeded(seed);
  const bunch = group(parent);
  const materials = petals(shared);
  materials.vertexShader = metalVertex
    .replace(
      "vec4 mv=",
      /* glsl */ `
  float a=instanceMatrix[3].x*7.1+time*.38;
  vec3 center=instanceMatrix[3].xyz;
  vec3 l=p-center;
  mat2 twirl=mat2(cos(a),-sin(a),sin(a),cos(a));
  l.xy=twirl*l.xy;l.xz=twirl*l.xz;
  n.xy=twirl*n.xy;n.xz=twirl*n.xz;
  p=center+l+vec3(.48*sin(a+center.y),.52*cos(a*.68+center.x),.33*cos(a));
  vec4 mv=`,
    )
    .replace("void main()", "uniform float time;void main()");
  batch(
    bunch,
    petalGeometry(),
    materials,
    n,
    (dummy, i) => {
      const a = rand() * TAU;
      const radius = 3.7 + Math.pow(rand(), 1.4) * 4.8;
      dummy.position.set(Math.cos(a) * radius, Math.sin(a) * radius, rand() * 6 - 2);
      dummy.rotation.set(rand() * 5, rand() * TAU, rand() * TAU);
      dummy.scale.setScalar(0.045 + rand() ** 3 * 0.135);
      return new T.Color().setRGB(0.58 + 0.42 * rand(), 0.48 + 0.45 * rand(), 1);
    },
    4,
  );
  return bunch;
}
