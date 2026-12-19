import { useEffect, useLayoutEffect, useRef } from "react";

// The standalone script served by a basic file server has no module loader.
const loadJourney = import.meta.env.MODE === "legacy" ? null : () => import("../space/journey.js");

export function Space({ options, setReady }) {
  const canvas = useRef(null),
    state = useRef(options),
    engine = useRef(null);
  useEffect(() => {
    state.current = options;
    engine.current?.invalidate();
  }, [options]);
  useLayoutEffect(() => {
    if (!loadJourney) return;
    let alive = true;
    const root = document.documentElement;
    function release() {
      root.classList.remove("space-ready", "space-start");
      engine.current?.dispose();
      engine.current = null;
    }
    function fail(reason) {
      if (!alive) return;
      alive = false;
      console.warn("Using the still profile.", reason);
      release();
      setReady(false);
    }
    const context = canvas.current.getContext("webgl2", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });
    if (!context) return;
    root.classList.add("space-start");
    loadJourney()
      .then(async ({ createJourney }) => {
        if (!alive) return;
        engine.current = createJourney(context, state, () => queueMicrotask(fail));
        await engine.current.ready;
        if (!alive) return;
        root.classList.replace("space-start", "space-ready");
        setReady(true);
      })
      .catch(fail);
    return () => {
      alive = false;
      release();
    };
  }, [setReady]);
  return <canvas className="space" aria-hidden="true" ref={canvas} />;
}
