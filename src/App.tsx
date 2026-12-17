import { useEffect, useRef, useState } from "react";
import lilth from "../nthumb.png";
import vanneaher from "../pthumb.png";
import locked from "../kthumb.png";
import elytria from "../athumb.png";
import { elytria as elytriaCharacter } from "./data/elytria";
import LilthPage from "./pages/characters/LilthPage";
import VanneaherPage from "./pages/characters/VanneaherPage";
import ElytriaPage from "./pages/characters/ElytriaPage";
import LockedCharacterFourPage from "./pages/characters/LockedCharacterFourPage";
import { AppLink, usePathname } from "./navigation";
import { HomeAtmosphere, useHomeEffects } from "./HomeEffects";
import MainIntro from "./MainIntro";
import type { MainIntroHandle } from "./MainIntro";
import "./Entrance.css";
import HistoryPage from "./pages/HistoryPage";
import { GameMasterPanel, PlayerScreen } from "./pages/SessionPage";
import AvailableCharactersPage from "./pages/AvailableCharactersPage";
import AvailableCharacterPage from "./pages/AvailableCharacterPage";
import { availableCharacters } from "./data/availableCharacters";

const heroes = [
  {
    slug: "lilth-frigidus-aameah",
    name: "Lilth Frigidus Aameah",
    title: "Ta, Która Nie Umiera (Jeszcze)",
    art: lilth,
    locked: false,
    Page: LilthPage,
  },
  {
    slug: "vanneaher",
    name: "Vanneaher",
    title: "Niedoszła bogini",
    art: vanneaher,
    locked: false,
    Page: VanneaherPage,
  },
  {
    slug: "elytria",
    name: elytriaCharacter.name,
    title: elytriaCharacter.title,
    art: elytria,
    locked: false,
    Page: ElytriaPage,
  },
  {
    slug: "nieodblokowana-4",
    name: "Vraska",
    title: "Lekarka co łaska",
    art: locked,
    locked: false,
    Page: LockedCharacterFourPage,
  },
];

export default function App() {
  const path = usePathname();
  const [hasEntered, setHasEntered] = useState(false);
  const character = heroes.find((hero) => path === `/postacie/${hero.slug}`);
  const isHistory = path === "/historia";
  const sessionTitle =
    path === "/mg" ? "Panel MG" : path === "/ekran" ? "Ekran graczy" : null;
  const isAvailableCharacters = path === "/postacie-do-wyboru";
  const availableCharacter = availableCharacters.find(
    (entry) => path === `/postacie-do-wyboru/${entry.id}`,
  );

  useEffect(() => {
    document.title =
      sessionTitle ??
      (!hasEntered
        ? "Legenda o Czterech Pomyłkach"
        : availableCharacter
          ? `${availableCharacter.name} · Postacie do wyboru`
          : isAvailableCharacters
            ? "Postacie do wyboru · Legenda o Czterech Pomyłkach"
            : isHistory
              ? "Historia gry · Legenda o Czterech Pomyłkach"
              : character
                ? `${character.name} · Legenda o Czterech Pomyłkach`
                : "Legenda o Czterech Pomyłkach");
  }, [
    character,
    isHistory,
    isAvailableCharacters,
    availableCharacter,
    hasEntered,
    sessionTitle,
  ]);

  if (path === "/mg") return <GameMasterPanel />;
  if (path === "/ekran") return <PlayerScreen />;

  const Page = character?.Page;
  return (
    <>
      {!hasEntered ? (
        <HomePage
          hasEntered={false}
          showSessionLinks={!path}
          onEnter={() => setHasEntered(true)}
        />
      ) : Page ? (
        <Page />
      ) : availableCharacter ? (
        <AvailableCharacterPage
          key={availableCharacter.id}
          character={availableCharacter}
        />
      ) : isHistory ? (
        <HistoryPage />
      ) : isAvailableCharacters ? (
        <AvailableCharactersPage />
      ) : (
        <HomePage
          hasEntered
          showSessionLinks={!path}
          onEnter={() => setHasEntered(true)}
        />
      )}
    </>
  );
}

function HomePage({
  hasEntered,
  showSessionLinks,
  onEnter,
}: {
  hasEntered: boolean;
  showSessionLinks: boolean;
  onEnter: () => void;
}) {
  const homeRef = useHomeEffects(hasEntered);
  const introRef = useRef<MainIntroHandle>(null);
  const [departing, setDeparting] = useState(false);
  const [introActive, setIntroActive] = useState(false);

  useEffect(() => {
    if (!departing) return;
    const timer = window.setTimeout(() => {
      setDeparting(false);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [departing, homeRef]);

  useEffect(() => {
    if (hasEntered && !departing && !introActive)
      homeRef.current
        ?.querySelector<HTMLElement>(".hero-panel")
        ?.focus({ preventScroll: true });
  }, [hasEntered, departing, introActive, homeRef]);

  return (
    <main
      ref={homeRef}
      className={`chronicle ${!hasEntered ? "home-awaiting-entry" : ""} ${departing ? "home-entering" : ""}`}
    >
      {showSessionLinks && (
        <nav className="home-session-links" aria-label="Widoki sesji">
          <AppLink href="/mg">MG</AppLink>
          <AppLink href="/ekran">Ekran</AppLink>
        </nav>
      )}
      {((!hasEntered && !introActive) || departing) && (
        <div className={`entrance ${departing ? "entrance-departing" : ""}`}>
          <div
            className="entrance-door entrance-door-left"
            aria-hidden="true"
          />
          <div
            className="entrance-door entrance-door-right"
            aria-hidden="true"
          />
          <div className="entrance-glow" aria-hidden="true" />
          <div className="entrance-content">
            <span className="entrance-ornament" aria-hidden="true">
              ✧
            </span>
            <p className="entrance-eyebrow">Cztery postacie. Zero talentu</p>
            <h1>Legenda o Czterech Pomyłkach</h1>
            <button
              type="button"
              className="entrance-button"
              disabled={departing}
              onClick={() => {
                if (departing) return;
                introRef.current?.start(500);
                setIntroActive(true);
                setDeparting(true);
              }}
            >
              Rozpocznij opowieść <span aria-hidden="true">→</span>
            </button>
            <p className="entrance-hint">
              Wejdź do świata i posłuchaj wprowadzenia
            </p>
            <p className="entrance-audio-reminder">
              <span aria-hidden="true">♫</span> Włącz dźwięk i upewnij się, że
              urządzenie nie jest wyciszone.
            </p>
          </div>
        </div>
      )}
      <div
        className="home-selection"
        hidden={!hasEntered || introActive}
        inert={!hasEntered || departing || introActive}
      >
        <HomeAtmosphere />
        <section className="hero-grid" aria-label="Bohaterowie">
          {heroes.map((hero, index) => (
            <AppLink
              className={`hero-panel ${hero.locked ? "locked" : "unlocked"} hero-${hero.slug}`}
              key={hero.slug}
              href={`/postacie/${hero.slug}`}
              aria-label={`Otwórz stronę postaci: ${hero.locked ? `nieodblokowana ${index + 1}` : hero.name}`}
            >
              <img
                className="hero-art"
                src={hero.art}
                alt={
                  hero.locked
                    ? "Tajemnicza postać w kapturze z symbolem kłódki"
                    : hero.name
                }
              />
              <span className="panel-shade" />
              <span className="panel-number">
                0{index + 1}{" "}
                <span>
                  / {hero.locked ? "NIEODKRYTA HISTORIA" : "ODKRYTA HISTORIA"}
                </span>
              </span>
              <div className="hero-caption">
                <span className="ornament" aria-hidden="true">
                  ◇
                </span>
                <h2 className="hero-name">{hero.name}</h2>
                <p className="hero-title">{hero.title}</p>
              </div>
              {hero.locked && (
                <span className="locked-label">Nieodblokowana</span>
              )}
              <span className="character-link">Otwórz stronę postaci ↗</span>
            </AppLink>
          ))}
        </section>
        <AppLink className="story-button" href="/historia">
          <span className="story-sigil" aria-hidden="true">
            ✦
          </span>
          <span>Poznaj Historię Gry</span>
          <span className="story-sigil" aria-hidden="true">
            ✦
          </span>
        </AppLink>
        <AppLink className="home-roster-link" href="/postacie-do-wyboru">
          <span aria-hidden="true">◇</span> Postacie do wyboru{" "}
          <span aria-hidden="true">↗</span>
        </AppLink>
      </div>
      <MainIntro
        ref={introRef}
        active={introActive}
        showReplay={hasEntered}
        onReplay={() => setIntroActive(true)}
        onComplete={() => {
          setIntroActive(false);
          onEnter();
        }}
      />
    </main>
  );
}
