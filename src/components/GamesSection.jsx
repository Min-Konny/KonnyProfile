import { GAMES } from "../data/content.js";
import { Heading } from "./UI.jsx";

const patterns = [
  [
    [8, 29],
    [32, 50],
    [45, 22],
    [64, 46],
    [87, 10],
    [74, 67],
    [28, 71],
    [8, 29],
  ],
  [
    [8, 55],
    [33, 22],
    [53, 44],
    [33, 66],
    [8, 55],
    [53, 44],
    [81, 16],
    [87, 58],
    [53, 44],
  ],
  [
    [9, 61],
    [33, 25],
    [48, 52],
    [76, 12],
    [88, 36],
    [48, 52],
    [63, 72],
  ],
  [
    [5, 31],
    [29, 11],
    [48, 55],
    [75, 38],
    [91, 68],
    [48, 55],
    [24, 66],
    [5, 31],
  ],
  [
    [5, 60],
    [25, 64],
    [42, 34],
    [67, 53],
    [88, 10],
    [52, 12],
    [42, 34],
  ],
  [
    [9, 58],
    [29, 41],
    [53, 49],
    [65, 25],
    [84, 19],
    [90, 42],
    [69, 59],
    [53, 49],
  ],
];
function Stars({ points }) {
  return (
    <svg viewBox="0 0 100 80" aria-hidden="true">
      <polyline
        pathLength="1"
        points={points.map((p) => p.join(",")).join(" ")}
        stroke="currentColor"
        strokeWidth=".5"
        fill="none"
      />
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 1 ? 2 : 1.2} fill="currentColor" />
      ))}
    </svg>
  );
}
export function GamesSection({ selected, onSelect, ready }) {
  const active = GAMES[selected];
  if (ready)
    return (
      <section id="games" className="chapter">
        <Heading en="Games" ja="よく遊ぶゲーム" />
        <p>初心者も大歓迎！ VALORANT や Overwatch も遊んでます。</p>
        <div className="game-switch" role="group" aria-label="ゲームを選択">
          {GAMES.map((g, i) => (
            <button key={g.code} aria-pressed={selected === i} onClick={() => onSelect(i)}>
              <span>{g.name}</span>
              <em>{g.rank}</em>
            </button>
          ))}
        </div>
        <div className="game-note" aria-live="polite">
          <p key={selected}>{active.note}</p>
        </div>
      </section>
    );
  return (
    <section id="games" className="chapter">
      <Heading en="Games" ja="よく遊ぶゲーム" />
      <p>初心者も大歓迎！ VALORANT や Overwatch も遊んでます。</p>
      <div className="games">
        {GAMES.map((g, i) => (
          <article key={g.code} id={"game-" + g.code} style={{ "--tint": g.a1 }}>
            <Stars points={patterns[i % patterns.length]} />
            <small>{g.tag}</small>
            <h3>{g.name}</h3>
            <strong>{g.rank}</strong>
            <p>{g.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
