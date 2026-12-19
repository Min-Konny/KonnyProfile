import manifest from "../../gallery-manifest.json";
import { useState, useMemo, useRef, useEffect } from "react";
import { GALLERY_PAGE_SIZES, galleryThumbSrc, shuffleArrayInPlace } from "../lib/gallery.js";
import { Heading, Icon, Modal } from "./UI.jsx";

// Keep the opening spread stable as new albums are added.
const captions = {
  "725623bf33161ef60e03": "青い水面と夜空に広がる花火",
  dcb2a15c2838d85ff2bc: "山を背景に咲く桜",
  "1eabb5bfa23e0a09161f": "謎解きワールドをクリアして記念撮影",
  "3eafe64714b748dacd28": "夜空に輝く虹色の観覧車",
  e21b546091b32c902b21: "カメラを見上げる茶色い犬",
  "5d514abae8ea3ad21f01": "青と紫に光る花のアート",
  "5dab5e06ac12b7bee892": "ハロウィンの飾りの前でふたりで記念撮影",
  "5e88688ec790a85a97b2": "雪のゲレンデ",
  "7a6ae3f4ab81ff5fca70": "焼肉の盛り合わせ",
  "741cb990c7e456a4328e": "色とりどりの光に包まれたワールド",
  "830599b080ed90a9870b": "高層階から見た東京タワー",
};
const picks = Object.keys(captions);
const byId = new Map(manifest.items.map((it) => [it.id, it]));
const featured = picks.map((id) => byId.get(id)).filter(Boolean);
const photos = [...featured, ...manifest.items.filter((it) => !picks.includes(it.id))];

export const exhibits = photos.slice(0, 11);
function Lightbox({ items, start, onClose }) {
  const [index, setIndex] = useState(start);
  const [error, setError] = useState(false);
  const item = items[index];
  const touch = useRef();
  function step(delta) {
    setIndex((i) => (i + delta + items.length) % items.length);
    setError(false);
  }
  function swipe(e) {
    if (!touch.current) return;
    const x = e.changedTouches[0].clientX - touch.current.clientX;
    const y = e.changedTouches[0].clientY - touch.current.clientY;
    if (Math.abs(x) > 55 && Math.abs(x) > Math.abs(y) * 1.5) step(x < 0 ? 1 : -1);
    touch.current = null;
  }
  return (
    <Modal
      className="viewer"
      label="写真プレビュー"
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <figure
        onTouchStart={(e) => (touch.current = e.touches.length === 1 ? e.touches[0] : null)}
        onTouchEnd={swipe}
      >
        {error ? (
          <p>写真を読み込めませんでした。</p>
        ) : (
          <img
            key={item.id}
            src={galleryThumbSrc(item)}
            alt={captions[item.id] || item.category + "の写真 " + (index + 1)}
            onError={() => setError(true)}
          />
        )}
        <figcaption aria-live="polite">
          {item.category}　{index + 1} / {items.length}
        </figcaption>
      </figure>
      <button className="prev" aria-label="前の写真" onClick={() => step(-1)}>
        <Icon name="arrow" />
      </button>
      <button className="next" aria-label="次の写真" onClick={() => step(1)}>
        <Icon name="arrow" />
      </button>
    </Modal>
  );
}

function Library() {
  const [album, setAlbum] = useState("");
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(GALLERY_PAGE_SIZES[0]);
  const [index, setIndex] = useState(null);
  const [shuffled, setShuffled] = useState(null);
  const grid = useRef(null);
  const items = useMemo(
    () => (shuffled || photos).filter((it) => !album || it.category === album),
    [album, shuffled],
  );
  const pages = Math.ceil(items.length / size);
  const first = page * size;
  function go(n) {
    setPage(n);
    grid.current.focus({ preventScroll: true });
    grid.current.scrollIntoView({ block: "start", behavior: "instant" });
  }
  return (
    <div className="library">
      <Heading en="Gallery" ja="写真帳" />
      <div className="filters" role="group" aria-label="写真のカテゴリー">
        {["", ...manifest.folderOrder].map((name) => (
          <button
            key={name}
            aria-pressed={album === name}
            onClick={() => {
              setAlbum(name);
              setPage(0);
              setShuffled(null);
            }}
          >
            {name || "すべて"}
          </button>
        ))}
      </div>
      <div className="gallery-tools" ref={grid} tabIndex={-1}>
        <span aria-live="polite">
          {items.length ? first + 1 : 0} – {Math.min(first + size, items.length)} / {items.length} 枚
        </span>
        <select
          aria-label="1ページの写真数"
          value={size}
          onChange={(e) => {
            const next = Number(e.target.value);
            setPage(Math.floor(first / next));
            setSize(next);
          }}
        >
          {GALLERY_PAGE_SIZES.map((n) => (
            <option key={n} value={n}>
              {n}枚ずつ
            </option>
          ))}
        </select>
        <button
          onClick={() => {
            setShuffled(shuffleArrayInPlace([...photos]));
            setPage(0);
          }}
        >
          <Icon name="shuffle" size={17} />
          シャッフル
        </button>
      </div>
      <div className="photos">
        {items.slice(first, first + size).map((it, i) => (
          <button key={it.id} onClick={() => setIndex(first + i)}>
            <img
              loading="lazy"
              src={galleryThumbSrc(it)}
              alt={captions[it.id] || it.category + "の写真 " + (first + i + 1)}
            />
            <span aria-hidden="true">
              {it.category}
              <Icon name="external" size={16} />
            </span>
          </button>
        ))}
      </div>
      {pages > 1 && (
        <div className="pager">
          <button aria-label="前のページ" disabled={page === 0} onClick={() => go(page - 1)}>
            <Icon name="arrow" />
          </button>
          <select aria-label="ページを選択" value={page} onChange={(e) => go(Number(e.target.value))}>
            {Array.from({ length: pages }, (_, i) => (
              <option key={i} value={i}>
                {i + 1} / {pages}
              </option>
            ))}
          </select>
          <button aria-label="次のページ" disabled={page === pages - 1} onClick={() => go(page + 1)}>
            <Icon name="arrow" />
          </button>
        </div>
      )}
      {index !== null && <Lightbox start={index} items={items} onClose={() => setIndex(null)} />}
    </div>
  );
}
function Exhibition({ deck }) {
  const [library, setLibrary] = useState(false);
  const [preview, setPreview] = useState(null);
  const [index, setIndex] = useState(0);
  const drag = useRef(null);
  useEffect(() => {
    const model = deck.current;
    model.focus = setIndex;
    setIndex(model.selected || 0);
    return () => {
      model.focus = () => {};
    };
  }, [deck]);
  function rotate(n) {
    const model = deck.current;
    const offset = model.glide || 0;
    model.shift = Math.round(model.shift + offset) + n - offset;
    model.invalidate();
  }
  function start(e) {
    if (e.button !== 0 || !e.isPrimary) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, start: deck.current.shift };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e) {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    const dx = d.x - e.clientX;
    if (!deck.current.dragging && Math.abs(dx) < Math.max(6, Math.abs(d.y - e.clientY))) return;
    deck.current.dragging = true;
    deck.current.shift = d.start + dx / Math.min(window.innerWidth * 0.53, 360);
    deck.current.invalidate();
  }
  function end(e) {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    const model = deck.current;
    if (!model.dragging && e.type === "pointerup" && Math.abs(d.y - e.clientY) < 12) {
      const bounds = document.querySelector(".space").getBoundingClientRect();
      const slide = model.hit(
        (2 * (e.clientX - bounds.left)) / bounds.width - 1,
        1 - (2 * (e.clientY - bounds.top)) / bounds.height,
      );
      if (slide != null) setPreview(slide);
    } else if (model.dragging) rotate(0);
    drag.current = null;
    model.dragging = false;
  }
  const current = exhibits[index];
  return (
    <div className="gallery-stage">
      <Heading en="Gallery" ja="写真帳" />
      <div
        className="gallery-window"
        aria-hidden="true"
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
      />
      <div className="gallery-controls">
        <div className="photo-change">
          <button aria-label="前の展示写真" onClick={() => rotate(-1)}>
            <Icon name="arrow" />
          </button>
          <button
            className="inspect"
            onClick={() => setPreview(index)}
            aria-label={"写真を拡大　" + (captions[current.id] || current.category)}
          >
            <small>
              {String(index + 1).padStart(2, "0")}　/　{exhibits.length}
            </small>
            <span>
              {current.category}
              <Icon name="external" size={13} />
            </span>
          </button>
          <button aria-label="次の展示写真" onClick={() => rotate(1)}>
            <Icon name="arrow" />
          </button>
        </div>
        <span className="gallery-hint">左右にドラッグ　/　タップで拡大</span>
        <button className="outline all-photos" onClick={() => setLibrary(true)}>
          写真一覧　{photos.length} 枚<Icon name="arrow" />
        </button>
      </div>
      {preview !== null && (
        <Lightbox items={exhibits} start={preview} onClose={() => setPreview(null)} />
      )}
      {library && (
        <Modal className="collection" label="写真一覧" onClose={() => setLibrary(false)}>
          <Library />
        </Modal>
      )}
    </div>
  );
}
export function GallerySection({ deck, ready }) {
  return (
    <section id="gallery" className="chapter">
      {ready ? <Exhibition deck={deck} /> : <Library />}
    </section>
  );
}
