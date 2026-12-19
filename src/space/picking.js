import { Raycaster, Vector2 } from "three";

// Mirror the adjacent HTML controls on the actual surfaces of the 3D objects.
// Only the selected chapter is raycast, and native links and text remain untouched.
export function bindPicking(canvas, camera, stops, state, current) {
  const root = document.documentElement;
  const ray = new Raycaster(),
    point = new Vector2();
  const surfaces = stops.map(({ node }) => {
    const objects = [];
    node.traverse((part) => {
      if (part.userData.action) objects.push(part);
    });
    return objects;
  });
  function hit(event) {
    const progress = current();
    const i = Math.round(progress);
    if (!surfaces[i]?.length || Math.abs(progress - i) > 0.09) return;
    if (
      !event.target.closest("main") ||
      event.target.closest(
        "dialog,a,button,select,input,h1,h2,h3,p,dl,li,.identity,.filters,.picker,.game-switch",
      )
    )
      return;
    const bounds = canvas.getBoundingClientRect();
    point.set(
      (2 * (event.clientX - bounds.left)) / bounds.width - 1,
      1 - (2 * (event.clientY - bounds.top)) / bounds.height,
    );
    ray.setFromCamera(point, camera);
    const object = ray.intersectObjects(surfaces[i], false).find((h) => h.object.visible)?.object;
    return object?.userData.action;
  }
  function move(e) {
    if (e.pointerType !== "mouse") return;
    root.classList.toggle("over-object", !!hit(e));
  }
  function click(e) {
    if (e.defaultPrevented || e.detail === 0 || e.button !== 0 || !window.getSelection()?.isCollapsed)
      return;
    const action = hit(e);
    if (action) state.current.activate(action);
  }
  const reset = () => root.classList.remove("over-object");
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("scroll", reset, { passive: true });
  window.addEventListener("click", click);
  return () => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("scroll", reset);
    window.removeEventListener("click", click);
    reset();
  };
}
