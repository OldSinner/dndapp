import { useEffect, useImperativeHandle, useRef, useState } from "react";
import type { Ref } from "react";
import intro from "../mainintro.mp3";
import { mainIntroCaptions } from "./data/mainIntroCaptions";
import "./MainIntro.css";

export type MainIntroHandle = { start: (delay?: number) => void };
type Props = {
  ref?: Ref<MainIntroHandle>;
  active: boolean;
  showReplay: boolean;
  onReplay: () => void;
  onComplete: () => void;
};

const sceneNames: Record<string, string> = {
  prophecy: "Pradawna przepowiednia",
  eclipse: "Coś tam pierdoli",
  chosen: "Czterech cweli",
  twist: "Małe problemy",
  doubt: "Duże wątpliwości",
  sarcasm: "Gwarancja odrzucenia",
  heroes: "Wreszcie koniec.",
};
const formatTime = (time: number) =>
  `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, "0")}`;

export default function MainIntro({
  ref,
  active,
  showReplay,
  onReplay,
  onComplete,
}: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const contextRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | undefined>(undefined);
  const [playing, setPlaying] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [error, setError] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(39.76);

  const clearDelay = () => {
    window.clearTimeout(timerRef.current);
    timerRef.current = undefined;
  };

  useEffect(() => {
    const audio = audioRef.current;
    const pauseWhenHidden = () => {
      if (document.hidden) audio?.pause();
    };
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => {
      window.clearTimeout(timerRef.current);
      document.removeEventListener("visibilitychange", pauseWhenHidden);
      audio?.pause();
      if (contextRef.current) void contextRef.current.close().catch(() => {});
    };
  }, []);

  useEffect(() => {
    if (active) stageRef.current?.focus({ preventScroll: true });
  }, [active]);

  function start(delay = 0) {
    const audio = audioRef.current;
    if (!audio) return;
    clearDelay();
    setError(false);
    setWaiting(true);
    try {
      if (!contextRef.current) {
        const context = new AudioContext();
        contextRef.current = context;
        const gain = context.createGain();
        gainRef.current = gain;
        const limiter = context.createDynamicsCompressor();
        limiter.threshold.value = -3;
        limiter.knee.value = 0;
        limiter.ratio.value = 20;
        limiter.attack.value = 0.003;
        limiter.release.value = 0.15;
        context
          .createMediaElementSource(audio)
          .connect(gain)
          .connect(limiter)
          .connect(context.destination);
      }
      const context = contextRef.current;
      const gain = gainRef.current!;
      gain.gain.value = delay ? 0 : 1.3;
      if (audio.ended || delay) {
        audio.currentTime = 0;
        setTime(0);
      }
      void Promise.all([context.resume(), audio.play()]).catch(() => {
        clearDelay();
        audio.pause();
        setWaiting(false);
        setError(true);
      });
      if (delay)
        timerRef.current = window.setTimeout(() => {
          audio.currentTime = 0;
          gain.gain.setValueAtTime(1.3, context.currentTime);
          timerRef.current = undefined;
        }, delay);
    } catch {
      clearDelay();
      setWaiting(false);
      setError(true);
    }
  }

  useImperativeHandle(ref, () => ({ start }));
  const cue = mainIntroCaptions.find(
    (caption) => time >= caption.start && time < caption.end,
  );
  const scene =
    [...mainIntroCaptions].reverse().find((caption) => time >= caption.start)
      ?.scene ?? "prophecy";
  const progress = duration > 0 ? Math.min(100, (time / duration) * 100) : 0;

  return (
    <>
      <audio
        ref={audioRef}
        src={intro}
        preload="auto"
        onLoadedMetadata={(event) => {
          if (Number.isFinite(event.currentTarget.duration))
            setDuration(event.currentTarget.duration);
        }}
        onTimeUpdate={(event) => {
          if (!timerRef.current) setTime(event.currentTarget.currentTime);
        }}
        onPlay={() => setPlaying(true)}
        onPlaying={() => setWaiting(false)}
        onWaiting={() => setWaiting(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setWaiting(false);
          onComplete();
        }}
        onError={() => {
          clearDelay();
          setPlaying(false);
          setWaiting(false);
          setError(true);
        }}
      />
      {active ? (
        <div
          ref={stageRef}
          className={`intro-cinema intro-scene-${scene}`}
          tabIndex={-1}
          role="region"
          aria-label="Głosowe wprowadzenie do gry z napisami"
        >
          <div className="intro-cinema-stars" aria-hidden="true" />
          <div className="intro-cinema-haze" aria-hidden="true" />
          <div className="intro-eclipse" aria-hidden="true">
            <div />
          </div>
          <div className="intro-cinema-top">
            <span>Legenda o Czterech Pomyłkach</span>
            <span>Prolog</span>
          </div>
          <div className="intro-cinema-center">
            <p className="intro-chapter" key={scene}>
              {sceneNames[scene]}
            </p>
            <div className="intro-destiny" aria-hidden="true">
              {time >= 22 ? (
                <div className="intro-four">
                  <span>Ⅰ</span>
                  <span>Ⅱ</span>
                  <span>Ⅲ</span>
                  <span>Ⅳ</span>
                </div>
              ) : (
                <span className="intro-one">✧</span>
              )}
            </div>
            <div className="intro-caption-slot" aria-live="off">
              {cue ? (
                <p className="intro-caption" key={cue.start}>
                  {cue.text}
                </p>
              ) : (
                <span className="intro-pause" aria-hidden="true">
                  · · ·
                </span>
              )}
            </div>
          </div>
          <div className="intro-cinema-bottom">
            {error ? (
              <p className="intro-status" role="status">
                Nie udało się odtworzyć nagrania. Wznów, aby spróbować ponownie.
              </p>
            ) : waiting ? (
              <p className="intro-status" role="status">
                Wczytywanie opowieści…
              </p>
            ) : !playing ? (
              <p className="intro-status" role="status">
                Opowieść wstrzymana. Wznów, gdy będziesz gotowy.
              </p>
            ) : null}
            <div className="intro-playback-row">
              <button
                type="button"
                className="intro-pause-button"
                aria-label={
                  playing ? "Wstrzymaj wprowadzenie" : "Wznów wprowadzenie"
                }
                onClick={() => {
                  const audio = audioRef.current;
                  if (audio && !audio.paused) {
                    clearDelay();
                    audio.pause();
                  } else start();
                }}
              >
                <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>{" "}
                {playing ? "Pauza" : "Wznów"}
              </button>
              <span className="intro-clock">
                {formatTime(time)} / {formatTime(duration)}
              </span>
              <button
                type="button"
                className="intro-skip-button"
                onClick={() => {
                  clearDelay();
                  audioRef.current?.pause();
                  if (audioRef.current) audioRef.current.currentTime = 0;
                  setTime(0);
                  setPlaying(false);
                  setWaiting(false);
                  onComplete();
                }}
              >
                Pomiń <span aria-hidden="true">→</span>
              </button>
            </div>
            <div
              className="intro-progress"
              role="progressbar"
              aria-label="Postęp wprowadzenia"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
            >
              <span style={{ width: `${progress}%` }} />
            </div>
            <p className="intro-unlock-note">
              Posłuchaj opowieści lub przejdź do wyboru postaci przyciskiem
              „Pomiń”.
            </p>
          </div>
        </div>
      ) : showReplay ? (
        <div className="home-intro">
          <button
            className="home-intro-button"
            type="button"
            onClick={() => {
              onReplay();
              start();
            }}
          >
            <span className="home-intro-icon" aria-hidden="true">
              ▶
            </span>
            Posłuchaj wprowadzenia ponownie
          </button>
        </div>
      ) : null}
    </>
  );
}
