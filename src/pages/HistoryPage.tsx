import { AppLink } from "../navigation";
import workInProgress from "../assets/history-work-in-progress.png";
import "./HistoryPage.css";

export default function HistoryPage() {
  return (
    <main
      className="character-page history-page"
      aria-labelledby="game-history-title"
    >
      <div className="history-page-content">
        <p className="history-page-eyebrow">Legenda o Czterech Pomyłkach</p>
        <h1 id="game-history-title">Historia jeszcze się pisze…</h1>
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
      </div>
    </main>
  );
}
