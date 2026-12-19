import { useCallback, useEffect, useState, useRef } from "react";
import { Nav } from "./components/Nav.jsx";
import { Hero, avatars } from "./components/Hero.jsx";
import { Space } from "./components/Space.jsx";
import { HobbiesSection } from "./components/HobbiesSection.jsx";
import { GallerySection, exhibits } from "./components/GallerySection.jsx";
import { GamesSection } from "./components/GamesSection.jsx";
import { DevSection } from "./components/DevSection.jsx";
import { CareerSection } from "./components/CareerSection.jsx";
import { HOBBIES, GAMES } from "./data/content.js";
import { Contact } from "./components/Contact.jsx";
import { CommandPalette } from "./components/CommandPalette.jsx";
import { useMotion } from "./hooks/useMotion.js";

export function App() {
  const [ready, setReady] = useState(false);
  const { paused, reduced, toggleMotion } = useMotion(ready);
  const [game, setGame] = useState(0);
  const deck = useRef({ shift: 0, focus: () => {} });
  const [avatar, setAvatar] = useState(0);
  const [reel, setReel] = useState(false);
  const [search, setSearch] = useState(false);
  const [hobby, setHobby] = useState("art");
  function activate(action) {
    if (action === "avatar") setAvatar((index) => (index + 1) % avatars.length);
    if (action === "hobby")
      setHobby((id) => HOBBIES[(HOBBIES.findIndex((h) => h.id === id) + 1) % HOBBIES.length].id);
    if (action === "game") setGame((index) => (index + 1) % GAMES.length);
    if (action === "reel") setReel(true);
  }
  const jump = useCallback(
    (id, behavior = "auto") => {
      if (!id) return;
      const selected = GAMES.findIndex((g) => "game-" + g.code === id);
      if (selected !== -1) setGame(selected);
      let target = id;
      if (ready) {
        if (selected !== -1) target = "games";
        if (id === "interests") target = "hobbies";
        if (id === "profile-details") target = "career";
      }
      const chapter = document.getElementById(target);
      if (!chapter) return;
      if (target === id) {
        chapter.scrollIntoView({ behavior });
        return;
      }
      // Keep the chosen hobby or game on screen below the artwork on small phones.
      const control =
        selected !== -1
          ? chapter.querySelectorAll(".game-switch button")[selected]
          : chapter.querySelector('.filters [aria-pressed="true"], .detail-profile-toggle');
      control?.focus({ preventScroll: true });
      const bottom = Math.max(0, chapter.offsetHeight - window.innerHeight);
      window.scrollTo({ top: window.scrollY + chapter.getBoundingClientRect().top + bottom, behavior });
    },
    [ready],
  );
  useEffect(() => {
    function followHash() {
      jump(location.hash.slice(1));
    }
    jump(location.hash.slice(1), "instant");
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, [jump]);
  useEffect(() => {
    function key(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!document.querySelector("dialog[open]:not(.search)")) setSearch((v) => !v);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <>
      <Nav ready={ready} onOpenCmd={() => setSearch(true)} paused={paused} toggleMotion={toggleMotion} />
      <Space
        options={{
          files: avatars.map((a) => "/assets/" + a[1]),
          avatar,
          game,
          deck,
          exhibits,
          activate,
          hobbyIndex: HOBBIES.findIndex((h) => h.id === hobby),
          paused: paused || reduced,
        }}
        setReady={setReady}
      />
      <main>
        <Hero index={avatar} setIndex={setAvatar} />
        <HobbiesSection active={hobby} setActive={setHobby} />
        <GallerySection deck={deck} ready={ready} />
        <GamesSection selected={game} onSelect={setGame} ready={ready} />
        <DevSection ready={ready} reel={reel} setReel={setReel} />
        <CareerSection />

        <Contact />
      </main>
      {search && <CommandPalette onClose={() => setSearch(false)} setHobby={setHobby} jump={jump} />}
    </>
  );
}
