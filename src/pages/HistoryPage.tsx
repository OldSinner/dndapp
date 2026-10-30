import { AppLink } from "../navigation";
import workInProgress from "../assets/history-work-in-progress.png";
import "./HistoryPage.css";
import InteractiveMap from '../components/InteractiveMap';

export default function HistoryPage() {
  return (
    <main
      className="character-page history-page"
      aria-labelledby="game-history-title"
    >
      <div className="history-page-content">
        <p className="history-page-eyebrow">Legenda o Czterech Pomyłkach</p>
        <h1 id="game-history-title">Historia świata</h1>
        <AppLink className="history-page-back" href="/">← Wróć do bohaterów</AppLink>
        <InteractiveMap />
        <section className="history-in-progress" aria-labelledby="history-in-progress-title">
        <h2 id="history-in-progress-title">Historia jeszcze się pisze…</h2>
        <img
          className="history-work-art"
          src={workInProgress}
          alt="Goblin próbuje naprawić wielką księgę młotkiem, mały smok zadymia pergamin, a czarodziej śpi. Na tabliczce widnieje napis: Prace w trakcie."
        />
        <p className="history-page-joke">
          Tu się pracuje kurwa, idźcie się gapić gdzie indziej
          <br />
          Sio!
        </p>
        <AppLink className="history-page-back" href="/">
          ← Wróć do bohaterów
        </AppLink>
        </section>
      </div>
    </main>
  );
}
