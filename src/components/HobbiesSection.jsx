import { HOBBIES, PROFILE } from "../data/content.js";
import { galleryThumbSrc } from "../lib/gallery.js";
import { Heading, Icon } from "./UI.jsx";
export function HobbiesSection({ active, setActive }) {
  const hobby = HOBBIES.find((item) => item.id === active) || HOBBIES[0];
  return (
    <section id="hobbies" className="chapter">
      <Heading en="About me" ja="自己紹介" />
      <div className="about">
        <div>
          <h3>はじめまして、こにーです。</h3>
          <p>
            VRChatでは、カラオケや謎解きワールドによくいます。デュエットも大歓迎！
            <br />
            平日はフルリモートで、仕事が終わったらだいたいログインしています。土日祝はお休みなので、いつでも誘ってください。
          </p>
        </div>
        <dl>
          <div>
            <dt>遊べる時間</dt>
            <dd>{PROFILE.schedule}</dd>
          </div>
          <div>
            <dt>言語</dt>
            <dd>日本語 ・ English</dd>
          </div>
          <div>
            <dt>プレイ環境</dt>
            <dd>PCVR</dd>
          </div>
        </dl>
      </div>
      <div className="hobbies" id="interests">
        <div className="hobby-photo">
          <img
            key={hobby.id}
            src={galleryThumbSrc({ path: hobby.photo })}
            alt={hobby.label + "のスナップ"}
            loading="lazy"
          />
        </div>
        <div className="hobby-content">
          <div className="eyebrow">
            <Icon name="star" size={16} />
            HOBBIES
          </div>
          <div className="filters" role="group" aria-label="趣味を選ぶ">
            {HOBBIES.map((h) => (
              <button key={h.id} aria-pressed={h.id === hobby.id} onClick={() => setActive(h.id)}>
                {h.label}
              </button>
            ))}
          </div>
          <div key={active} aria-live="polite">
            <h3>{hobby.label}</h3>
            <p>{hobby.body}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
