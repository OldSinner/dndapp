import { availableCharacters } from '../data/availableCharacters'
import type { CSSProperties } from 'react'
import { AppLink } from '../navigation'
import './AvailableCharactersPage.css'

export default function AvailableCharactersPage() {
  return <main className="available-page" aria-labelledby="available-title">
    <div className="available-container">
      <AppLink className="available-back" href="/">← Wróć do bohaterów</AppLink>
      <header className="available-heading">
        <span className="available-emblem" aria-hidden="true">◇</span>
        <p>Legenda o Czterech Pomyłkach</p>
        <h1 id="available-title">Postacie do wyboru</h1>
        <div className="available-divider" aria-hidden="true">── ✧ ──</div>
        <p className="available-lead">Gotowe postacie, które mogą dołączyć do przygody.</p>
      </header>
      {availableCharacters.length ? <section className="available-grid" aria-label="Dostępne postacie">
        {availableCharacters.map((character, index) => <AppLink className="available-card" style={{ '--character-color': character.color } as CSSProperties} key={character.id} href={`/postacie-do-wyboru/${character.id}`} aria-label={`Otwórz kartę: ${character.name}`}>
          <div className="available-portrait">{character.portrait ? <img src={character.portrait} alt={character.name} /> : <span aria-hidden="true">◇</span>}<span className="available-number">{String(index + 1).padStart(2, '0')}</span></div>
          <div className="available-card-copy"><h2>{character.name}</h2>{character.title && <p className="available-subtitle">{character.title}</p>}<p>{(Array.isArray(character.description) ? character.description[0] : character.description) || 'Karta gotowa do uzupełnienia.'}</p><span className="available-card-link">Poznaj postać ↗</span></div>
        </AppLink>)}
      </section> : <section aria-label="Plansza postaci w przygotowaniu">
        <p className="available-empty-note">Pierwsze postacie pojawią się tutaj wkrótce.</p>
        <div className="available-grid">{[1, 2, 3].map(number => <div className="available-placeholder" key={number}>
          <span className="available-number">0{number}</span><span className="available-placeholder-symbol" aria-hidden="true">✧</span>
          <h2>Historia czeka na bohatera</h2><p>Postać w przygotowaniu</p>
        </div>)}</div>
      </section>}
    </div>
  </main>
}
