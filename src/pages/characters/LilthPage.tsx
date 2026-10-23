import portrait from '../../../nthumb.png'
import { lilth } from '../../data/lilth'
import { AppLink } from '../../navigation'
import './LilthPage.css'
import LilthIntro from './LilthIntro'
import { LilthAtmosphere, LilthBladeEmblem, useLilthEffects } from './LilthEffects'

export default function LilthPage() {
  const pageRef = useLilthEffects()
  const sections = [
    { id: 'lilth-ataki', title: 'Podstawowe ataki', entries: lilth.attacks },
    { id: 'lilth-czary', title: 'Czary i zdolności', entries: lilth.spellsAndAbilities },
    { id: 'lilth-cechy', title: 'Cechy', entries: lilth.traits },
  ]

  return (
    <main ref={pageRef} className="character-page lilth-page" aria-label={`Karta postaci: ${lilth.name}`}>
      <LilthAtmosphere />
      <div className="lilth-container">
        <AppLink className="lilth-back" href="/">← Wróć do bohaterów</AppLink>
        <header className="lilth-profile">
          <div className="lilth-portrait-frame">
            <img className="lilth-portrait" src={portrait} alt="Lilth Frigidus Aameah w ciemnej zbroi, siedząca w karczmie" />
            <div className="lilth-frost-veins" aria-hidden="true" />
            <LilthBladeEmblem />
            <span className="lilth-portrait-caption" aria-hidden="true">✧ Frigidus Aameah ✧</span>
          </div>
          <div className="lilth-identity">
            <span className="lilth-label">Imię</span>
            <h1>{lilth.name}</h1>
            <p className="lilth-subtitle">{lilth.title}</p>
            <LilthIntro />
            <dl className="lilth-facts">
              <div><dt>Rasa</dt><dd>{lilth.race || '—'}</dd></div>
              <div><dt>Klasa</dt><dd>{lilth.characterClass || '—'}</dd></div>
            </dl>
            <section aria-labelledby="lilth-opis"><h2 id="lilth-opis">Opis postaci</h2>
              {lilth.description.length ? lilth.description.map((paragraph, index) => <p key={index}>{paragraph}</p>) : <p className="lilth-empty">Do uzupełnienia.</p>}
            </section>
          </div>
        </header>

        <div className="lilth-sections">
          {sections.map(section => <section className="lilth-section" key={section.id} aria-labelledby={section.id}>
            <h2 id={section.id}>{section.title}</h2>
            {section.entries.length ? <ul>{section.entries.map(entry => <li key={entry.name}>
              <h3>{entry.name}</h3><p>{entry.description}</p>
              {entry.quote && <blockquote className="lilth-quote">„{entry.quote}”</blockquote>}
              {(entry.usage || entry.availability) && <dl className="lilth-entry-rules">
                {entry.usage && <div><dt>Limit użycia</dt><dd>{entry.usage}</dd></div>}
                {entry.availability && <div><dt>Dostępność</dt><dd>{entry.availability}</dd></div>}
              </dl>}
            </li>)}</ul> : <p className="lilth-empty">Do uzupełnienia.</p>}
            {section.id === 'lilth-cechy' && <section className="lilth-racial-traits" aria-labelledby="lilth-cechy-rasowe">
              <h3 id="lilth-cechy-rasowe">Cechy rasowe</h3>
              <ul>{lilth.racialTraits.map(entry => <li key={entry.name}><h4>{entry.name}</h4><p>{entry.description}</p>{entry.quote && <blockquote className="lilth-quote">„{entry.quote}”</blockquote>}</li>)}</ul>
            </section>}
          </section>)}
        </div>

        <section className="lilth-history" aria-labelledby="lilth-historia">
          <div className="lilth-history-heading">
            <h2 id="lilth-historia">Historia</h2>
            <span className="lilth-history-ornament" aria-hidden="true">── ◇ ──</span>
          </div>
          <div className="lilth-history-text">
            {lilth.history.length ? lilth.history.map((paragraph, index) => <p key={index}>{paragraph}</p>) : <p className="lilth-empty">Historia Lilth czeka na zapisanie.</p>}
          </div>
        </section>
      </div>
    </main>
  )
}
