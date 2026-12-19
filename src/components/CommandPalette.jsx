import { useEffect, useRef, useState } from "react";
import { NAV, GAMES, HOBBIES, PROJECTS, PROFILE } from "../data/content.js";
import { Icon, Modal } from "./UI.jsx";

const pages = ["トップ", "自己紹介・趣味", "写真帳", "ゲーム", "制作物", "コーチ歴", "連絡先・Discord"];
const choices = [
  ...NAV.map((n, i) => ({ label: n.label + "　" + pages[i], id: n.id })),
  ...HOBBIES.map((h) => ({
    label: h.label,
    keyword: h.title + " " + h.body,
    id: "interests",
    hobby: h.id,
  })),
  ...GAMES.map((g) => ({
    label: g.name + "　" + g.rank,
    keyword: [g.code, g.alias].filter(Boolean).join(" "),
    code: g.code.toLowerCase(),
    id: "game-" + g.code,
  })),
  ...PROJECTS.map((p) => ({ label: p.name, url: p.url })),
  { label: "おれたちの放課後・虹色映像神社", id: "dev" },
  { label: "詳しいプロフィール", id: "profile-details" },
  { label: "VRChat　" + PROFILE.vrcId, url: PROFILE.vrcUrl },
  { label: "X　@" + PROFILE.twitter, url: "https://x.com/" + PROFILE.twitter, keyword: "Twitter" },
  { label: "Discord　" + PROFILE.discord, id: "contact" },
];
export function CommandPalette({ onClose, setHobby, jump }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const input = useRef(null);
  const list = useRef(null);
  const term = query.trim().toLowerCase();
  // An exact game code, e.g. EFT, takes precedence over a substring like "Left".
  const items = choices
    .filter((x) => (x.label + " " + (x.keyword || "")).toLowerCase().includes(term))
    .sort((a, b) => Number(b.code === term) - Number(a.code === term));
  useEffect(() => {
    input.current.focus();
  }, []);
  useEffect(() => {
    list.current.children[selected]?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [selected, query]);
  function onKey(e) {
    if (e.target !== input.current || e.nativeEvent.isComposing) return;
    if (e.key === "Enter") {
      e.preventDefault();
      list.current.children[selected]?.click();
    }
    if (items.length && ["ArrowDown", "ArrowUp"].includes(e.key)) {
      e.preventDefault();
      setSelected((s) => (s + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length);
    }
  }
  return (
    <Modal className="search" label="サイト内検索" onClose={onClose} onKeyDown={onKey}>
      <label>
        <Icon name="search" />
        <input
          type="search"
          ref={input}
          aria-label="検索"
          value={query}
          aria-controls="search-links"
          onChange={(e) => {
            setSelected(0);
            setQuery(e.target.value);
          }}
          placeholder="趣味、ゲーム、制作物を検索"
        />
      </label>
      <div id="search-links" ref={list}>
        {items.map((x, i) => (
          <a
            key={x.label}
            href={x.url || "#" + x.id}
            target={x.url ? "_blank" : undefined}
            rel="noopener noreferrer"
            onFocus={() => setSelected(i)}
            className={selected === i ? "selected" : ""}
            onClick={(event) => {
              if (x.id && !event.metaKey && !event.ctrlKey && !event.shiftKey) {
                event.preventDefault();
                if (location.hash !== "#" + x.id) history.pushState(null, "", "#" + x.id);
                requestAnimationFrame(() => jump(x.id));
              }
              if (x.hobby) setHobby(x.hobby);
              onClose();
            }}
          >
            {x.label}
            <Icon name={x.url ? "external" : "arrow"} size={16} />
          </a>
        ))}
      </div>
      {!items.length && <p role="status">見つかりませんでした。別の言葉で検索してみてください。</p>}
    </Modal>
  );
}
