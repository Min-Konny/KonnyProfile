import { Icon, Socials } from "./UI.jsx";
import { PROFILE } from "../data/content.js";

export const avatars = [
  ["Silver", "avatar-silver.webp", "銀髪にグレーのジャケット"],
  ["Winter", "avatar-winter.webp", "黒髪に赤いマフラー"],
  ["Peach", "avatar.jpg", "ピンクの髪"],
  ["Classic", "avatar-alt.jpg", "黒髪に緑の瞳"],
];

export function Hero({ index, setIndex }) {
  const [name, file, description] = avatars[index];
  return (
    <section id="hero" data-look={name}>
      <div className="hero-stage">
        <div className="landscape" aria-hidden="true" />
        <div className="meteors" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="cosmos" aria-hidden="true">
          {Array.from({ length: 28 }, (_, i) => (
            <i
              key={i}
              style={{
                left: ((i * 37 + 5) % 99) + "%",
                top: ((i * 61 + 7) % 93) + "%",
                animationDelay: -i * 0.73 + "s",
              }}
            />
          ))}
        </div>
        <div className="portrait">
          <div className="orbit back" aria-hidden="true">
            <i />
            <i />
          </div>
          <img
            key={name}
            fetchpriority="high"
            className={index < 2 ? "cutout" : "cameo"}
            src={"/assets/" + file}
            alt={description + "のこにー"}
          />
          <div className="orbit front">
            <i aria-hidden="true" />
            <i aria-hidden="true" />
            <Icon name="star" size={30} />
            <Icon name="star" size={15} />
            <Icon name="star" size={22} />
          </div>
        </div>
        <div className="hero-copy">
          <div className="eyebrow">
            <Icon name="star" size={17} />
            VRCHAT PROFILE
          </div>
          <h1>{PROFILE.nameEn}</h1>
          <div className="identity">
            {PROFILE.name}
            <span />{" "}
            <a href={"https://x.com/" + PROFILE.twitter} target="_blank" rel="noopener noreferrer">
              @{PROFILE.twitter}
            </a>
          </div>
          <p>
            {PROFILE.intro[0]}
            <br />
            {PROFILE.intro[1]}
          </p>
          <Socials />
        </div>
        <a className="scroll" href="#hobbies">
          <span>
            <Icon name="arrow" size={19} />
          </span>
          SCROLL
        </a>
        <div className="picker" role="group" aria-label="アバターを切り替え">
          <div className="avatar-label">
            <span>AVATAR</span>
            <strong aria-live="polite">{name}</strong>
          </div>
          {avatars.map(([label], i) => (
            <button
              key={label}
              aria-label={label}
              title={label}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <img alt="" src={"/assets/avatar-" + label.toLowerCase() + "-thumb.webp"} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
