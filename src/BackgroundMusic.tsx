import { useEffect, useRef, useState } from 'react'

export default function BackgroundMusic({ src, activationSelector, volume = 0.4 }: { src: string; activationSelector: string; volume?: number }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = volume

    const removeListeners = () => {
      document.removeEventListener('click', start)
      document.removeEventListener('keydown', start)
      document.removeEventListener('pointerover', startOnHero)
    }
    const start = () => {
      void audio.play().then(removeListeners).catch(() => {
        // Autoplay can require a user gesture. Keep listening until it succeeds.
      })
    }
    const startOnHero = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return
      const panel = event.target.closest(activationSelector)
      if (!panel) return
      if (event.relatedTarget instanceof Node && panel.contains(event.relatedTarget)) return
      start()
    }

    document.addEventListener('click', start)
    document.addEventListener('keydown', start)
    document.addEventListener('pointerover', startOnHero)
    audio.addEventListener('play', removeListeners)
    start()

    return () => {
      removeListeners()
      audio.removeEventListener('play', removeListeners)
      audio.pause()
    }
  }, [src, activationSelector, volume])

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button
        className="music-toggle"
        aria-label={playing ? 'Wstrzymaj muzykę' : 'Włącz muzykę'}
        aria-pressed={playing}
        onKeyDown={event => event.stopPropagation()}
        onClick={event => {
          event.stopPropagation()
          const audio = audioRef.current
          if (!audio) return
          if (audio.paused) void audio.play().catch(() => {})
          else audio.pause()
        }}
      >
        <span aria-hidden="true">{playing ? 'Ⅱ' : '♫'}</span>
        {playing ? 'Muzyka · włączona' : 'Włącz muzykę'}
      </button>
    </>
  )
}
