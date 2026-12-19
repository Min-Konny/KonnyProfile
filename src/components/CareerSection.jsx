import { DetailedProfile } from "./DetailedProfile.jsx";
import { COACH_TIMELINE } from "../data/content.js";
import { Heading, Icon } from "./UI.jsx";

export function CareerSection() {
  return (
    <section id="career" className="chapter">
      <Heading en="Career" ja="コーチ歴" />
      <div className="career">
        <div>
          <span className="eyebrow">ESPORTS COACH</span>
          <h3>SCARZ</h3>
          <p>League of Legends　/　Wild Rift</p>
        </div>
        <ol>
          {COACH_TIMELINE.map((t) => (
            <li key={t.title}>
              <Icon name="star" size={18} />
              <h3>{t.title}</h3>
              {t.desc && <p>{t.desc}</p>}
            </li>
          ))}
        </ol>
      </div>
      <DetailedProfile />
    </section>
  );
}
