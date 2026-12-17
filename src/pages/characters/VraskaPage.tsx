import portrait from "../../../kthumb.png";
import { vraska } from "../../data/vraska";
import { AppLink } from "../../navigation";
import VraskaIntro from "./VraskaIntro";
import "./VraskaPage.css";
import {
  useVraskaEffects,
  VraskaAtmosphere,
  VraskaSigil,
} from "./VraskaEffects";

const sections = [
  {
    id: "vraska-ataki",
    number: "I",
    title: "Podstawowe ataki",
    entries: vraska.attacks,
  },
  {
    id: "vraska-zdolnosci",
    number: "II",
    title: "Czary i zdolności",
    entries: vraska.spellsAndAbilities,
  },
  {
    id: "vraska-cechy",
    number: "III",
    title: "Cechy",
    entries: vraska.traits,
    racialTraits: vraska.racialTraits,
  },
];

export default function VraskaPage() {
  const pageRef = useVraskaEffects();

  return (
    <main
      ref={pageRef}
      className="vraska-page"
      aria-label={`Karta postaci: ${vraska.name}`}
    >
      <VraskaAtmosphere />
      <div className="vraska-container">
        <nav className="vraska-navigation" aria-label="Nawigacja karty postaci">
          <AppLink href="/">← Wróć do bohaterów</AppLink>
          <span>
            Karta postaci <span aria-hidden="true">/</span> 04
          </span>
        </nav>

        <header className="vraska-profile">
          <figure className="vraska-portrait">
            <img src={portrait} alt={`${vraska.name} w ciemnym kapturze`} />
            <VraskaSigil />
            <figcaption>
              <span aria-hidden="true">✦</span> {vraska.name}
            </figcaption>
          </figure>
          <div className="vraska-identity">
            <p className="vraska-eyebrow">
              Legenda o Czterech Pomyłkach <span aria-hidden="true">/</span>{" "}
              {vraska.name}
            </p>
            <span className="vraska-field-label">Imię</span>
            <h1>{vraska.name}</h1>
            <p className="vraska-subtitle">{vraska.title}</p>
            <VraskaIntro />
            <div className="vraska-divider" aria-hidden="true">
              <span>✧</span>
            </div>
            <dl className="vraska-facts">
              <div>
                <dt>Rasa</dt>
                <dd>{vraska.race || "—"}</dd>
              </div>
              <div>
                <dt>Klasa</dt>
                <dd>{vraska.characterClass || "—"}</dd>
              </div>
            </dl>
            <section
              className="vraska-description"
              aria-labelledby="vraska-description-title"
            >
              <h2 id="vraska-description-title">Opis postaci</h2>
              {vraska.description.length ? (
                vraska.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))
              ) : (
                <p className="vraska-placeholder">
                  Opis postaci czeka na uzupełnienie.
                </p>
              )}
            </section>
          </div>
        </header>

        <div className="vraska-abilities">
          {sections.map((section) => (
            <section
              className="vraska-section"
              id={section.id}
              key={section.id}
              aria-labelledby={`${section.id}-title`}
            >
              <div className="vraska-section-heading">
                <span className="vraska-section-number">{section.number}</span>
                <h2 id={`${section.id}-title`}>{section.title}</h2>
              </div>
              {section.entries.length ? (
                <ul className="vraska-entries">
                  {section.entries.map((entry) => (
                    <li key={entry.name}>
                      <h3>{entry.name}</h3>
                      {entry.detail && (
                        <span className="vraska-entry-detail">
                          {entry.detail}
                        </span>
                      )}
                      <p>{entry.description}</p>
                      {entry.quote && <blockquote>„{entry.quote}”</blockquote>}
                      {(entry.usage || entry.availability) && (
                        <dl className="vraska-entry-rules">
                          {entry.usage && (
                            <div>
                              <dt>Limit użycia</dt>
                              <dd>{entry.usage}</dd>
                            </div>
                          )}
                          {entry.availability && (
                            <div>
                              <dt>Dostępność</dt>
                              <dd>{entry.availability}</dd>
                            </div>
                          )}
                        </dl>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="vraska-empty">
                  <span aria-hidden="true">◇</span>
                  <p>Informacje zostaną dodane.</p>
                  <span className="vraska-pending">Do uzupełnienia</span>
                </div>
              )}
              {section.racialTraits && section.racialTraits.length > 0 && (
                <section
                  className="vraska-racial-traits"
                  aria-labelledby={`${section.id}-racial-title`}
                >
                  <h3 id={`${section.id}-racial-title`}>Cechy rasowe</h3>
                  <ul className="vraska-entries">
                    {section.racialTraits.map((entry) => (
                      <li key={entry.name}>
                        <h4>{entry.name}</h4>
                        <p>{entry.description}</p>
                        {entry.quote && (
                          <blockquote>„{entry.quote}”</blockquote>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </section>
          ))}
        </div>

        <section
          className="vraska-history"
          id="vraska-historia"
          aria-labelledby="vraska-history-title"
        >
          <div className="vraska-history-heading">
            <h2 id="vraska-history-title">Historia</h2>
            <span className="vraska-history-ornament" aria-hidden="true">
              ── ◇ ──
            </span>
          </div>
          {vraska.history.length ? (
            <div className="vraska-history-text">
              {vraska.history.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          ) : (
            <p className="vraska-placeholder">
              Historia {vraska.name} czeka na zapisanie.
            </p>
          )}
        </section>

        <footer className="vraska-footer">
          <span>
            {vraska.name} · {vraska.title}
          </span>
          <span aria-hidden="true">✧</span>
        </footer>
      </div>
    </main>
  );
}
