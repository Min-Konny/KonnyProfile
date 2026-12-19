import { useState, useEffect, useRef } from "react";
import { NAV } from "../data/content.js";
import { Icon, Modal } from "./UI.jsx";

const jst = new Intl.DateTimeFormat("ja-JP", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Tokyo",
});
function Clock() {
  const [time, setTime] = useState(() => jst.format(Date.now()));
  useEffect(() => {
    const id = setInterval(() => setTime(jst.format(Date.now())), 10000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="clock">
      <Icon name="moon" size={17} />
      {time} JST
    </div>
  );
}
export function Nav({ ready, onOpenCmd, paused, toggleMotion }) {
  const progress = useRef(null);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("hero");
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id));
    function update() {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      progress.current.style.transform =
        "scaleX(" + Math.min(1, Math.max(0, window.scrollY / (range || 1))) + ")";
      setSolid(window.scrollY > 45);
      const current = sections
        .filter((s) => s.getBoundingClientRect().top <= window.innerHeight * 0.38)
        .pop();
      setActive(
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
          ? "contact"
          : current?.id || "hero",
      );
    }
    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ready]);
  const links = (
    <nav aria-label="メインメニュー">
      {NAV.map((n) => (
        <a
          key={n.id}
          aria-current={n.id === active ? "location" : undefined}
          href={"#" + n.id}
          onClick={() => setMenu(false)}
        >
          {n.label}
        </a>
      ))}
    </nav>
  );
  return (
    <header className={solid ? "solid" : ""}>
      <span ref={progress} className="reading-progress" aria-hidden="true" />
      <a className="logo" href="#hero">
        <Icon name="brand" size={41} />
        Konny
      </a>
      {links}
      <div className="tools">
        <Clock />
        <button
          aria-label="サイト内検索"
          aria-keyshortcuts="Control+k Meta+k"
          title="検索 (Ctrl + K)"
          onClick={onOpenCmd}
        >
          <Icon name="search" size={21} />
        </button>
        <button
          className="motion-toggle"
          onClick={toggleMotion}
          title={paused ? "動きを再開" : "動きを止める"}
          aria-label={paused ? "動きを再開" : "動きを止める"}
        >
          <Icon name={paused ? "play" : "pause"} size={19} />
        </button>
        <button
          className="menu-button"
          aria-label="メニューを開く"
          aria-expanded={menu}
          onClick={() => setMenu(true)}
        >
          <Icon name="menu" size={24} />
        </button>
      </div>
      {menu && (
        <Modal label="メニュー" className="menu" onClose={() => setMenu(false)}>
          {links}
        </Modal>
      )}
    </header>
  );
}
