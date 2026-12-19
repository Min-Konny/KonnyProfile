import { useEffect, useLayoutEffect, useState } from "react";

const key = "konny.motionPaused";
const elements = [
  ".heading",
  ".about > *",
  ".hobby-photo",
  ".hobby-content",
  ".photos",
  ".games article",
  ".product-showcase-video",
  ".product-showcase-product",
  ".projects a",
  ".career > div",
  ".career li",
  "#contact > h2",
  "#contact > p",
  "#contact > .socials",
].join(",");

function savedPreference() {
  try {
    return localStorage.getItem(key) === "true";
  } catch {
    return false;
  }
}

export function useMotion(ready) {
  const [paused, setPaused] = useState(savedPreference);
  const [reduced, setReduced] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.toggleAttribute("data-paused", paused);
    // Resuming should not make text that is already visible disappear again.
    if (paused || reduced) {
      document.querySelectorAll("#hero,.entered").forEach((el) => el.classList.add("settled"));
    }
    return () => root.removeAttribute("data-paused");
  }, [paused, reduced]);
  useEffect(() => {
    if (ready || paused || reduced) return;
    const hero = document.getElementById("hero");
    const sky = hero.querySelector(".cosmos");
    const orbit = hero.querySelector(".portrait");
    let frame = 0;
    function track(event) {
      if (event.pointerType !== "mouse") return;
      const x = event.clientX / window.innerWidth - 0.5;
      const y = (event.clientY + window.scrollY) / hero.clientHeight - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        sky.style.translate = x * 55 + "px " + y * 36 + "px";
        orbit.style.translate = -x * 18 + "px " + -y * 12 + "px";
      });
    }
    function reset() {
      cancelAnimationFrame(frame);
      sky.style.removeProperty("translate");
      orbit.style.removeProperty("translate");
    }
    hero.addEventListener("pointermove", track);
    hero.addEventListener("pointerleave", reset);
    // Animate only as elements enter. Content remains visible without the observer.
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("entered");
          reveal.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -3% 0px" },
    );
    const targets = document.querySelectorAll(elements);
    targets.forEach((el) => reveal.observe(el));
    const games = document.getElementById("games");
    const visibility = new IntersectionObserver((entries) => {
      for (const entry of entries) entry.target.classList.toggle("offscreen", !entry.isIntersecting);
    });
    visibility.observe(hero);
    visibility.observe(games);
    return () => {
      reveal.disconnect();
      visibility.disconnect();
      hero.classList.remove("offscreen");
      games.classList.remove("offscreen");
      hero.removeEventListener("pointermove", track);
      hero.removeEventListener("pointerleave", reset);
      reset();
    };
  }, [ready, paused, reduced]);
  function toggleMotion() {
    try {
      localStorage.setItem(key, String(!paused));
    } catch {
      /* Private browsing can disable storage. */
    }
    setPaused(!paused);
  }
  return { paused, reduced, toggleMotion };
}
