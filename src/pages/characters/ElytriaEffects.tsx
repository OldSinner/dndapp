import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import './ElytriaEffects.css'

export function useElytriaEffects() {
  const pageRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const page = pageRef.current
    if (!page) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let dispose = () => {}

    const setup = () => {
      dispose()
      if (preference.matches) return
      const animations = new Set<Animation>()
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          observer.unobserve(entry.target)
          const animation = entry.target.animate([
            { opacity: 0, transform: 'translateY(28px)', filter: 'blur(4px)' },
            { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' },
          ], { duration: 850, easing: 'cubic-bezier(.16,1,.3,1)' })
          animations.add(animation)
          animation.onfinish = () => animations.delete(animation)
        }
      }, { threshold: 0.08 })
      page.querySelectorAll('.ely-identity, .ely-section-heading, .ely-entries > li, .ely-history-heading, .ely-history-text > p, .ely-empty, .ely-racial-traits').forEach(element => observer.observe(element))

      let frame = 0
      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse' || frame) return
        frame = requestAnimationFrame(() => {
          page.style.setProperty('--cursor-x', `${event.clientX}px`)
          page.style.setProperty('--cursor-y', `${event.clientY}px`)
          const portrait = page.querySelector<HTMLElement>('.ely-portrait')
          if (portrait) {
            const rect = portrait.getBoundingClientRect()
            const x = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1))
            const y = Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1))
            portrait.style.setProperty('--portrait-x', `${x * 6}px`)
            portrait.style.setProperty('--portrait-y', `${y * 6}px`)
          }
          frame = 0
        })
      }
      const onVisibility = () => page.classList.toggle('ely-effects-paused', document.hidden)
      page.addEventListener('pointermove', onPointerMove, { passive: true })
      document.addEventListener('visibilitychange', onVisibility)
      onVisibility()
      dispose = () => {
        observer.disconnect()
        animations.forEach(animation => animation.cancel())
        cancelAnimationFrame(frame)
        page.removeEventListener('pointermove', onPointerMove)
        document.removeEventListener('visibilitychange', onVisibility)
        page.classList.remove('ely-effects-paused')
        page.style.removeProperty('--cursor-x')
        page.style.removeProperty('--cursor-y')
        const portrait = page.querySelector<HTMLElement>('.ely-portrait')
        portrait?.style.removeProperty('--portrait-x')
        portrait?.style.removeProperty('--portrait-y')
      }
    }
    setup()
    preference.addEventListener('change', setup)
    return () => { dispose(); preference.removeEventListener('change', setup) }
  }, [])
  return pageRef
}

export function ElytriaAtmosphere() {
  return <div className="ely-atmosphere" aria-hidden="true">
    <div className="ely-aurora ely-aurora-one" />
    <div className="ely-aurora ely-aurora-two" />
    <div className="ely-cursor-aura" />
    {Array.from({ length: 28 }, (_, index) => <i className="ely-firefly" key={index} style={{
      '--x': `${(index * 37 + 11) % 100}%`,
      '--y': `${(index * 23 + 7) % 100}%`,
      '--drift': `${(index % 2 ? 1 : -1) * (30 + index * 3)}px`,
      '--duration': `${12 + index % 9}s`,
      '--delay': `${-index * 1.7}s`,
      '--size': `${2 + index % 3}px`,
    } as CSSProperties} />)}
  </div>
}

export function ElytriaSigil() {
  return <div className="ely-magic-seal" aria-hidden="true">
    <svg viewBox="0 0 400 400" fill="none">
      <g className="ely-sigil-outer">
        <circle cx="200" cy="200" r="185" />
        <circle cx="200" cy="200" r="173" strokeDasharray="2 15" />
        <path d="m200 15 54 131 131 54-131 54-54 131-54-131L15 200l131-54Z" />
      </g>
      <g className="ely-sigil-inner">
        <circle cx="200" cy="200" r="145" strokeDasharray="32 12 2 12" />
        <path d="m200 55 145 145-145 145L55 200Z" />
      </g>
      <g className="ely-sigil-moon">
        <path d="M225 110a92 92 0 1 0 65 145 82 82 0 0 1-65-145Z" />
        <path d="m253 134 7 17 17 7-17 7-7 17-7-17-17-7 17-7ZM285 198l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" />
      </g>
    </svg>
  </div>
}
