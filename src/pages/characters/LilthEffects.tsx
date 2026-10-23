import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import './LilthEffects.css'

export function useLilthEffects() {
  const pageRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const page = pageRef.current
    if (!page) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let cleanup = () => {}
    const setup = () => {
      cleanup()
      if (motion.matches) return
      const animations = new Set<Animation>()
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          observer.unobserve(entry.target)
          const animation = entry.target.animate([
            { opacity: 0, transform: 'translateY(24px)', filter: 'blur(5px)' },
            { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' },
          ], { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)' })
          animations.add(animation)
          animation.onfinish = () => animations.delete(animation)
        })
      }, { threshold: .08 })
      page.querySelectorAll('.lilth-identity, .lilth-section > h2, .lilth-section li, .lilth-history-heading, .lilth-history-text > p').forEach(element => observer.observe(element))
      const portrait = page.querySelector<HTMLElement>('.lilth-portrait-frame')
      let frame = 0
      let pointerX = 0
      let pointerY = 0
      const move = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return
        pointerX = event.clientX
        pointerY = event.clientY
        if (frame) return
        frame = requestAnimationFrame(() => {
          page.style.setProperty('--ice-x', `${pointerX}px`)
          page.style.setProperty('--ice-y', `${pointerY}px`)
          if (portrait) {
            const rect = portrait.getBoundingClientRect()
            const x = Math.max(-1, Math.min(1, (pointerX - rect.left) / rect.width * 2 - 1))
            const y = Math.max(-1, Math.min(1, (pointerY - rect.top) / rect.height * 2 - 1))
            const range = Math.min(18, rect.width * .04, rect.height * .04)
            portrait.style.setProperty('--ice-offset-x', `${x * range}px`)
            portrait.style.setProperty('--ice-offset-y', `${y * range}px`)
          }
          frame = 0
        })
      }
      const visibility = () => page.classList.toggle('lilth-effects-paused', document.hidden)
      page.addEventListener('pointermove', move, { passive: true })
      document.addEventListener('visibilitychange', visibility)
      visibility()
      cleanup = () => {
        observer.disconnect()
        animations.forEach(animation => animation.cancel())
        cancelAnimationFrame(frame)
        page.removeEventListener('pointermove', move)
        document.removeEventListener('visibilitychange', visibility)
        page.classList.remove('lilth-effects-paused')
        page.style.removeProperty('--ice-x')
        page.style.removeProperty('--ice-y')
        portrait?.style.removeProperty('--ice-offset-x')
        portrait?.style.removeProperty('--ice-offset-y')
      }
    }
    setup()
    motion.addEventListener('change', setup)
    return () => { cleanup(); motion.removeEventListener('change', setup) }
  }, [])
  return pageRef
}

export function LilthAtmosphere() {
  return <div className="lilth-atmosphere" aria-hidden="true">
    <div className="lilth-mist lilth-mist-one" /><div className="lilth-mist lilth-mist-two" />
    <div className="lilth-cursor-frost" />
    {Array.from({ length: 32 }, (_, index) => <i className={`lilth-ice-mote ${index % 5 === 0 ? 'lilth-ice-shard' : ''}`} key={index} style={{
      '--x': `${(index * 37 + 9) % 100}%`, '--y': `${(index * 19 + 13) % 100}%`,
      '--drift': `${(index % 2 ? 1 : -1) * (25 + index * 2)}px`,
      '--duration': `${14 + index % 12}s`, '--delay': `${-index * 2.1}s`,
      '--size': `${2 + index % 3}px`,
    } as CSSProperties} />)}
  </div>
}

export function LilthBladeEmblem() {
  return <div className="lilth-blade-emblem" aria-hidden="true"><svg viewBox="0 0 400 400" fill="none">
    <defs>
      <linearGradient id="lilth-blade-steel" x1="174" y1="0" x2="226" y2="0" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4d7392" stopOpacity=".2" /><stop offset=".48" stopColor="#d7f2ff" stopOpacity=".6" /><stop offset=".52" stopColor="#6f9fbc" stopOpacity=".2" /><stop offset="1" stopColor="#badbea" stopOpacity=".35" />
      </linearGradient>
    </defs>
    <g className="lilth-crossed-blades">
      {[-42, 42].map(angle => <g key={angle} transform={`rotate(${angle} 200 200)`}>
        <path d="m200 32-22 58 5 137 17 17 17-17 5-137Z" fill="url(#lilth-blade-steel)" />
        <path d="M200 32v212m0-154-11 23 11 94 11-94Z" strokeOpacity=".7" />
        <path d="m154 238 16-10 30 15 30-15 16 10-5 14-17-8-24 12-24-12-17 8Z" fill="#7396b233" />
        <path d="M191 254h18l-3 74h-12Z" fill="#19344999" />
        <path d="m192 265 15 7m-15 6 15 7m-14 6 13 7m-13 6 13 7m-12 6 12 6" />
        <path d="m200 328 13 12-13 20-13-20Z" fill="#a6cfe533" />
      </g>)}
      <path d="m200 177 12 23-12 23-12-23Z" fill="#c5e9ff55" />
    </g>
  </svg></div>
}
