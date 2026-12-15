import { useEffect, useState } from "react";
import { Nav } from "./components/Nav.jsx";
import { Hero } from "./components/Hero.jsx";
import { HobbiesSection } from "./components/HobbiesSection.jsx";
import { GallerySection } from "./components/GallerySection.jsx";
import { GamesSection } from "./components/GamesSection.jsx";
import { DevSection } from "./components/DevSection.jsx";
import { CareerSection } from "./components/CareerSection.jsx";
import { DetailedProfile } from "./components/DetailedProfile.jsx";
import { Contact } from "./components/Contact.jsx";
import { CommandPalette } from "./components/CommandPalette.jsx";
import { useMotion } from "./hooks/useMotion.js";

export function App() {
  const { paused, toggleMotion } = useMotion();
  const [search, setSearch] = useState(false);
  const [hobby, setHobby] = useState("art");
  useEffect(() => {
    function key(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!document.querySelector("dialog[open]:not(.search)")) setSearch((v) => !v);
      }
    }
    window.addEventListener("keydown", key);
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <>
      <Nav onOpenCmd={() => setSearch(true)} paused={paused} toggleMotion={toggleMotion} />
      <main>
        <Hero />
        <HobbiesSection active={hobby} setActive={setHobby} />
        <GallerySection />
        <GamesSection />
        <DevSection />
        <CareerSection />
        <DetailedProfile />
        <Contact />
      </main>
      {search && <CommandPalette onClose={() => setSearch(false)} setHobby={setHobby} />}
    </>
  );
}
