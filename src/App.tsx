import { useEffect } from 'react'
import lilth from '../nthumb.png'
import vanneaher from '../pthumb.png'
import locked from '../thumb.png'
import LilthPage from './pages/characters/LilthPage'
import VanneaherPage from './pages/characters/VanneaherPage'
import LockedCharacterThreePage from './pages/characters/LockedCharacterThreePage'
import LockedCharacterFourPage from './pages/characters/LockedCharacterFourPage'
import HomeMusic from './HomeMusic'

const heroes = [
  { slug: 'lilth-frigidus-aameah', name: 'Lilth Frigidus Aameah', title: 'Ta, Która Nie Umiera (Jeszcze)', art: lilth, locked: false, Page: LilthPage },
  { slug: 'vanneaher', name: 'Vanneaher', title: 'Niedoszła bogini', art: vanneaher, locked: false, Page: VanneaherPage },
  { slug: 'nieodblokowana-3', name: 'Jeszcze w cieniu', title: 'Ta historia czeka na swój początek.', art: locked, locked: true, Page: LockedCharacterThreePage },
  { slug: 'nieodblokowana-4', name: 'Jeszcze w cieniu', title: 'Ta historia czeka na swój początek.', art: locked, locked: true, Page: LockedCharacterFourPage },
]

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '')
  const character = heroes.find(hero => path === `/postacie/${hero.slug}`)
  const isHistory = path === '/historia'

  useEffect(() => {
    document.title = isHistory ? 'Historia gry · Kroniki bohaterów' : character ? `${character.name} · Kroniki bohaterów` : 'Kroniki bohaterów'
  }, [character, isHistory])

  if (character) {
    const Page = character.Page
    return <Page />
  }
  if (isHistory) return <main className="character-page" aria-label="Historia gry" />

  return (
    <main className="chronicle">
      <HomeMusic />
      <section className="hero-grid" aria-label="Bohaterowie">
        {heroes.map((hero, index) => (
          <a className={`hero-panel ${hero.locked ? 'locked' : 'unlocked'}`} key={hero.slug} href={`/postacie/${hero.slug}`} aria-label={`Otwórz stronę postaci: ${hero.locked ? `nieodblokowana ${index + 1}` : hero.name}`}>
            <img className="hero-art" src={hero.art} alt={hero.locked ? 'Tajemnicza postać w kapturze z symbolem kłódki' : hero.name} />
            <span className="panel-shade" />
            <span className="panel-number">0{index + 1} <span>/ {hero.locked ? 'NIEODKRYTA HISTORIA' : 'ODKRYTA HISTORIA'}</span></span>
            <div className="hero-caption"><span className="ornament" aria-hidden="true">◇</span><h2 className="hero-name">{hero.name}</h2><p className="hero-title">{hero.title}</p></div>
            {hero.locked && <span className="locked-label">Nieodblokowana</span>}
            <span className="character-link">Otwórz stronę postaci ↗</span>
          </a>
        ))}
      </section>
      <a className="story-button" href="/historia">
        <span className="story-sigil" aria-hidden="true">✦</span>
        <span>Poznaj Historię Gry</span>
        <span className="story-sigil" aria-hidden="true">✦</span>
      </a>
    </main>
  )
}
