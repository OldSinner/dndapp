import { useRef, useState } from 'react'
import intro from '../../../lilthintro.mp3'

export default function LilthIntro() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)

  async function togglePlayback() {
    const audio = audioRef.current
    if (!audio) return
    setError(false)
    if (!audio.paused) {
      audio.pause()
      return
    }
    try {
      if (audio.ended) audio.currentTime = 0
      await audio.play()
    } catch {
      setError(true)
    }
  }

  return (
    <div className="lilth-intro">
      <audio ref={audioRef} src={intro} preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => { setPlaying(false); setError(true) }} />
      <button type="button" className="lilth-intro-button" onClick={() => void togglePlayback()} aria-label={playing ? 'Wstrzymaj nagranie O mnie' : 'Odtwórz nagranie O mnie'} aria-pressed={playing}>
        <span className="lilth-intro-icon" aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>
        <span>O mnie<span className="lilth-intro-hint">{playing ? 'Wstrzymaj opowieść' : 'Posłuchaj Lilth'}</span></span>
      </button>
      {error && <p role="status">Nie udało się odtworzyć nagrania. Spróbuj ponownie.</p>}
    </div>
  )
}
