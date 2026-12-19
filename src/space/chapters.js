import { makePortal } from "./portal.js";
import { makeGarden, flutter, butterflies } from "./butterfly.js";
import { makeArchive } from "./archive.js";
import { makeDice, makeComputer, makeCrown } from "./objects.js";
import { group } from "./studio.js";

function makeFinale(node, u, load, mobile, state) {
  const outer = group(node, 0, 0, -1.35);
  const frame = makePortal(outer, u, load, state.current.files, mobile, true);
  const flock = butterflies(outer, u, 4);
  return (data) => {
    const { time, compact } = data;
    outer.scale.setScalar(compact ? 0.88 : 1.28);
    outer.position.y = compact ? 1.54 : 0.32;
    frame(data);
    flock.forEach((f, i) => {
      flutter(f, time * (3 + i * 0.17) + i);
      const a = time * 0.24 + i * 1.71;
      f.body.scale.setScalar(0.081 + 0.063 * (i % 2));
      f.body.position.set(3.33 * Math.sin(a), 3.24 * Math.cos(a), Math.sin(i * 4 + time) * 0.5 + 0.82);
      f.body.rotation.z = Math.cos(a) * 0.61;
    });
  };
}
export function buildChapter(i, node, u, load, mobile, state) {
  if (i === 1) return makeGarden(node, u, load, mobile);
  if (i === 2) return makeArchive(node, u, load, mobile, state);
  if (i === 3) return makeDice(node, u);
  if (i === 4) return makeComputer(node, u, load);
  if (i === 5) return makeCrown(node, u);
  return makeFinale(node, u, load, mobile, state);
}
