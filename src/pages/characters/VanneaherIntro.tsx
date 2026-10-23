import { useEffect, useRef, useState } from "react";
import intro from "../../../VanneaherIntro.mp3";

export default function VanneaherIntro() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const contextRef = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  useEffect(
    () => () => {
      audioRef.current?.pause();
      if (contextRef.current) void contextRef.current.close();
    },
    [],
  );

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;
    setError(false);
    if (!audio.paused) {
      audio.pause();
      return;
    }
    try {
      if (!contextRef.current) {
        const context = new AudioContext();
        const source = context.createMediaElementSource(audio);
        const gain = context.createGain();
        const limiter = context.createDynamicsCompressor();
        gain.gain.value = 1.1;
        limiter.threshold.value = -3;
        limiter.knee.value = 0;
        limiter.ratio.value = 20;
        limiter.attack.value = 0.003;
        limiter.release.value = 0.15;
        source.connect(gain).connect(limiter).connect(context.destination);
        contextRef.current = context;
      }
      await contextRef.current.resume();
      if (audio.ended) audio.currentTime = 0;
      await audio.play();
    } catch {
      setError(true);
    }
  }

  return (
    <div className="van-intro">
      <audio
        ref={audioRef}
        src={intro}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          setError(true);
        }}
      />
      <button
        type="button"
        className="van-intro-button"
        onClick={() => void togglePlayback()}
        aria-label={
          playing ? "Wstrzymaj nagranie O mnie" : "Odtwórz nagranie O mnie"
        }
        aria-pressed={playing}
      >
        <span className="van-intro-icon" aria-hidden="true">
          {playing ? "Ⅱ" : "▶"}
        </span>
        <span>
          O mnie
          <span className="van-intro-hint">
            {playing ? "Wstrzymaj opowieść" : "Posłuchaj Vanneaher"}
          </span>
        </span>
        <span className="van-intro-ornament" aria-hidden="true">
          ✧
        </span>
      </button>
      {error && (
        <p className="van-intro-error" role="status">
          Nie udało się odtworzyć nagrania. Spróbuj ponownie.
        </p>
      )}
    </div>
  );
}
