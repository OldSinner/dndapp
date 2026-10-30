import type { AvailableCharacter, AvailableCharacterEntry } from '../data/availableCharacters'
import type { CSSProperties } from 'react'
import { AppLink } from '../navigation'
import './AvailableCharactersPage.css'

function Entries({ entries, nested = false }: { entries: AvailableCharacterEntry[]; nested?: boolean }) {
  const Heading = nested ? 'h4' : 'h3'
  return entries.length ? <ul className="prepared-entries">{entries.map((entry, index) => <li key={`${entry.name}-${index}`}>
    <Heading>{entry.name}</Heading><p>{entry.description}</p>
    {entry.quote && <blockquote>„{entry.quote}”</blockquote>}
    {(entry.usage || entry.availability) && <dl className="prepared-rules">
      {entry.usage && <div><dt>Limit użycia</dt><dd>{entry.usage}</dd></div>}
      {entry.availability && <div><dt>Dostępność</dt><dd>{entry.availability}</dd></div>}
    </dl>}
  </li>)}</ul> : <p className="prepared-empty">Do uzupełnienia.</p>
}

export default function AvailableCharacterPage({ character }: { character: AvailableCharacter }) {
  const description = Array.isArray(character.description) ? character.description : character.description ? [character.description] : []
  return <main className="available-page prepared-page" style={{ '--character-color': character.color } as CSSProperties} aria-labelledby="prepared-name">
    <div className="available-container">
      <AppLink className="available-back" href="/postacie-do-wyboru">← Wróć do postaci do wyboru</AppLink>
      <header className="prepared-profile">
        <div className="prepared-portrait">{character.portrait ? <img src={character.portrait} alt={character.name} /> : <div><span aria-hidden="true">✧</span><p>Portret w przygotowaniu</p></div>}</div>
        <div className="prepared-identity">
          <span className="prepared-label">Imię</span><h1 id="prepared-name">{character.name}</h1>
          {character.title && <p className="prepared-title">{character.title}</p>}
          <dl className="prepared-facts"><div><dt>Rasa</dt><dd>{character.race || '—'}</dd></div><div><dt>Klasa</dt><dd>{character.characterClass || '—'}</dd></div></dl>
          <section aria-labelledby="prepared-description"><h2 id="prepared-description">Opis postaci</h2>{description.length ? description.map((text, index) => <p key={index}>{text}</p>) : <p className="prepared-empty">Do uzupełnienia.</p>}</section>
        </div>
      </header>
      <div className="prepared-sections">
        <section aria-labelledby="prepared-attacks"><h2 id="prepared-attacks">Podstawowe ataki</h2><Entries entries={character.attacks} /></section>
        <section aria-labelledby="prepared-abilities"><h2 id="prepared-abilities">Czary i zdolności</h2><Entries entries={character.spellsAndAbilities} /></section>
        <section aria-labelledby="prepared-traits"><h2 id="prepared-traits">Cechy</h2><Entries entries={character.traits} /><section className="prepared-racial" aria-labelledby="prepared-racial"><h3 id="prepared-racial">Cechy rasowe</h3><Entries entries={character.racialTraits} nested /></section></section>
      </div>
      <section className="prepared-history" aria-labelledby="prepared-history"><h2 id="prepared-history">Historia</h2><span className="available-divider" aria-hidden="true">── ✧ ──</span><div>{character.history.length ? character.history.map((paragraph, index) => <p key={index}>{paragraph}</p>) : <p className="prepared-empty">Ta historia czeka na zapisanie.</p>}</div></section>
    </div>
  </main>
}
