import portrait from "../../../pthumb.png";
import { vanneaher } from "../../data/vanneaher";
import type { CharacterEntry } from "../../data/vanneaher";
import "./VanneaherPage.css";
import VanneaherIntro from "./VanneaherIntro";
import { AppLink } from "../../navigation";
import {
  useVanneaherEffects,
  VanneaherAtmosphere,
  VanneaherSigil,
} from "./VanneaherEffects";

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
    <section className="van-section" id={id} aria-labelledby={`${id}-title`}>
      <div className="van-section-heading">
        <span className="van-section-number">{number}</span>
        <h2 id={`${id}-title`}>{title}</h2>
      </div>
      {entries.length ? (
        <ul className="van-entries">
          {entries.map((entry) => (
            <li key={entry.name}>
              <h3>{entry.name}</h3>
              {entry.detail && (
                <span className="van-entry-detail">{entry.detail}</span>
              )}
              <p>{entry.description}</p>
              {entry.quote && (
                <blockquote className="van-entry-quote">
                  „{entry.quote}”
                </blockquote>
              )}
              {(entry.usage || entry.availability) && (
                <dl className="van-entry-rules">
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
        <div className="van-empty">
          <span aria-hidden="true">◇</span>
          <p>{empty}</p>
          <span className="van-pending">Do uzupełnienia</span>
        </div>
      )}
      {racialTraits && racialTraits.length > 0 && (
        <section
          className="van-racial-traits"
          aria-labelledby={`${id}-racial-title`}
        >
          <h3 id={`${id}-racial-title`}>Cechy rasowe</h3>
          <ul className="van-entries">
            {racialTraits.map((entry, index) => (
              <li key={`${entry.name}-${index}`}>
                <h4>{entry.name}</h4>
                <p>{entry.description}</p>
                {entry.quote && (
                  <blockquote className="van-entry-quote">
                    „{entry.quote}”
                  </blockquote>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </section>
  );
}

export default function VanneaherPage() {
  const pageRef = useVanneaherEffects();
  return (
    <main
      ref={pageRef}
      className="van-page"
      aria-label={`Karta postaci: ${vanneaher.name}`}
    >
      <VanneaherAtmosphere />
      <div className="van-container">
        <nav className="van-navigation" aria-label="Nawigacja karty postaci">
          <AppLink href="/">← Wróć do bohaterów</AppLink>
          <span>
            Karta postaci <span aria-hidden="true">/</span> 02
          </span>
        </nav>

        <header className="van-profile">
          <figure className="van-portrait">
            <img
              src={portrait}
              alt="Vanneaher w zielonym kapturze i ozdobnej masce, siedząca w karczmie"
            />
            <VanneaherSigil />
            <figcaption>
              <span aria-hidden="true">✦</span> Vanneaher
            </figcaption>
          </figure>
          <div className="van-identity">
            <p className="van-eyebrow">
              Legenda o Czterech Pomyłkach <span aria-hidden="true">/</span>{" "}
              Vanneaher
            </p>
            <span className="van-field-label">Imię</span>
            <h1>{vanneaher.name}</h1>
            <p className="van-subtitle">{vanneaher.title}</p>
            <VanneaherIntro />
            <div className="van-divider" aria-hidden="true">
              <span>✧</span>
            </div>
            <dl className="van-facts">
              {[
                ["Rasa", vanneaher.race],
                ["Klasa", vanneaher.characterClass],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value || "—"}</dd>
                </div>
              ))}
            </dl>
            <section
              className="van-description"
              aria-labelledby="description-title"
            >
              <h2 id="description-title">Opis postaci</h2>
              {vanneaher.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          </div>
        </header>

        <div className="van-abilities">
          <AbilitySection
            id="ataki"
            number="I"
            title="Podstawowe ataki"
            entries={vanneaher.attacks}
            empty="Oręż i sposoby walki."
          />
          <AbilitySection
            id="czary"
            number="II"
            title="Czary i zdolności"
            entries={vanneaher.spellsAndAbilities}
            empty="Magia i wyjątkowe umiejętności."
          />
          <AbilitySection
            id="cechy"
            number="III"
            title="Cechy"
            entries={vanneaher.traits}
            racialTraits={vanneaher.racialTraits}
            empty="To, co ją wyróżnia."
          />
        </div>

        <section
          className="van-history"
          id="historia"
          aria-labelledby="history-title"
        >
          <div className="van-history-heading">
            <h2 id="history-title">Historia</h2>
            <span className="van-history-ornament" aria-hidden="true">
              ── ◇ ──
            </span>
          </div>
          {vanneaher.history.length ? (
            <div className="van-history-text">
              {vanneaher.history.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          ) : (
            <div className="van-history-text van-placeholder">
              <p>Historia Vanneaher czeka na zapisanie.</p>
              <span className="van-pending">Do uzupełnienia</span>
            </div>
          )}
        </section>
        <footer className="van-footer">
          <span>Vanneaher · Niedoszła bogini</span>
          <span aria-hidden="true">✧</span>
        </footer>
      </div>
    </main>
  );
}
