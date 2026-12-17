import portrait from "../../../athumb.png";
import { elytria } from "../../data/elytria";
import type { CharacterEntry } from "../../data/vanneaher";
import "./ElytriaPage.css";
import ElytriaIntro from "./ElytriaIntro";

import { AppLink } from "../../navigation";
import { useElytriaEffects, ElytriaAtmosphere, ElytriaSigil } from "./ElytriaEffects";


function AbilitySection({
  id,
  number,
  title,
  entries,
  empty,
  racialTraits,
}: {
  id: string;
  number: string;
  title: string;
  entries: CharacterEntry[];
  empty: string;
  racialTraits?: CharacterEntry[];
}) {
  return (
    <section className="ely-section" id={id} aria-labelledby={`${id}-title`}>
      <div className="ely-section-heading">
        <span className="ely-section-number">{number}</span>
        <h2 id={`${id}-title`}>{title}</h2>
      </div>
      {entries.length ? (
        <ul className="ely-entries">
          {entries.map((entry) => (
            <li key={entry.name}>
              <h3>{entry.name}</h3>
              {entry.detail && (
                <span className="ely-entry-detail">{entry.detail}</span>
              )}
              <p>{entry.description}</p>
              {entry.quote && (
                <blockquote className="ely-entry-quote">
                  „{entry.quote}”
                </blockquote>
              )}
              {(entry.usage || entry.availability) && (
                <dl className="ely-entry-rules">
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
        <div className="ely-empty">
          <span aria-hidden="true">◇</span>
          <p>{empty}</p>
          <span className="ely-pending">Do uzupełnienia</span>
        </div>
      )}
      {racialTraits && (
        <section
          className="ely-racial-traits"
          aria-labelledby={`${id}-racial-title`}
        >
          <h3 id={`${id}-racial-title`}>Cechy rasowe</h3>
          <ul className="ely-entries">
            {racialTraits.map((entry, index) => (
              <li key={`${entry.name}-${index}`}>
                <h4>{entry.name}</h4>
                <p>{entry.description}</p>
                {entry.quote && (
                  <blockquote className="ely-entry-quote">
                    „{entry.quote}”
                  </blockquote>
                )}
              </li>
            ))}
          </ul>
          {!racialTraits.length && <p className="ely-placeholder">Cechy rasowe do uzupełnienia.</p>}
        </section>
      )}
    </section>
  );
}

export default function ElytriaPage() {
  const pageRef = useElytriaEffects();

  return (
    <main
      ref={pageRef}

      className="ely-page"
      aria-label={`Karta postaci: ${elytria.name}`}
    >

      <ElytriaAtmosphere />
      <div className="ely-container">
        <nav className="ely-navigation" aria-label="Nawigacja karty postaci">
          <AppLink href="/">← Wróć do bohaterów</AppLink>
          <span>
            Karta postaci <span aria-hidden="true">/</span> 03
          </span>
        </nav>

        <header className="ely-profile">
          <figure className="ely-portrait">
            <img
              src={portrait}
              alt="Elytria w ciemnym, zdobionym kapturze, siedząca przy kominku w blasku świec"
            />

            <ElytriaSigil />
            <figcaption>
              <span aria-hidden="true">✦</span> Elytria
            </figcaption>
          </figure>
          <div className="ely-identity">
            <p className="ely-eyebrow">
              Legenda o Czterech Pomyłkach <span aria-hidden="true">/</span>{" "}
              Elytria
            </p>
            <span className="ely-field-label">Imię</span>
            <h1>{elytria.name}</h1>
            {elytria.title && <p className="ely-subtitle">{elytria.title}</p>}
            <ElytriaIntro />

            <div className="ely-divider" aria-hidden="true">
              <span>✧</span>
            </div>
            <dl className="ely-facts">
              {[
                ["Rasa", elytria.race],
                ["Klasa", elytria.characterClass],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value || "—"}</dd>
                </div>
              ))}
            </dl>
            <section
              className="ely-description"
              aria-labelledby="description-title"
            >
              <h2 id="description-title">Opis postaci</h2>
              {elytria.description.length ? elytria.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              )) : <p className="ely-placeholder">Opis postaci czeka na uzupełnienie.</p>}
            </section>
          </div>
        </header>

        <div className="ely-abilities">
          <AbilitySection
            id="ataki"
            number="I"
            title="Podstawowe ataki"
            entries={elytria.attacks}
            empty="Oręż i sposoby walki."
          />
          <AbilitySection
            id="czary"
            number="II"
            title="Czary i zdolności"
            entries={elytria.spellsAndAbilities}
            empty="Magia i wyjątkowe umiejętności."
          />
          <AbilitySection
            id="cechy"
            number="III"
            title="Cechy"
            entries={elytria.traits}
            racialTraits={elytria.racialTraits}
            empty="To, co ją wyróżnia."
          />
        </div>

        <section
          className="ely-history"
          id="historia"
          aria-labelledby="history-title"
        >
          <div className="ely-history-heading">
            <h2 id="history-title">Historia</h2>
            <span className="ely-history-ornament" aria-hidden="true">
              ── ◇ ──
            </span>
          </div>
          {elytria.history.length ? (
            <div className="ely-history-text">
              {elytria.history.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          ) : (
            <div className="ely-history-text ely-placeholder">
              <p>Historia Elytria czeka na zapisanie.</p>
              <span className="ely-pending">Do uzupełnienia</span>
            </div>
          )}
        </section>
        <footer className="ely-footer">
          <span>Elytria · Legenda o Czterech Pomyłkach</span>
          <span aria-hidden="true">✧</span>
        </footer>
      </div>
    </main>
  );
}

