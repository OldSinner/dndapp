import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import './VanneaherEffects.css'

export function useVanneaherEffects() {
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
      page.querySelectorAll('.van-identity, .van-section-heading, .van-entries > li, .van-history-heading, .van-history-text > p').forEach(element => observer.observe(element))

      let frame = 0
      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse' || frame) return
        frame = requestAnimationFrame(() => {
          page.style.setProperty('--cursor-x', `${event.clientX}px`)
          page.style.setProperty('--cursor-y', `${event.clientY}px`)
          const portrait = page.querySelector<HTMLElement>('.van-portrait')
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
      const onVisibility = () => page.classList.toggle('van-effects-paused', document.hidden)
      page.addEventListener('pointermove', onPointerMove, { passive: true })
      document.addEventListener('visibilitychange', onVisibility)
      onVisibility()
      dispose = () => {
        observer.disconnect()
        animations.forEach(animation => animation.cancel())
        cancelAnimationFrame(frame)
        page.removeEventListener('pointermove', onPointerMove)
        document.removeEventListener('visibilitychange', onVisibility)
        page.classList.remove('van-effects-paused')
        page.style.removeProperty('--cursor-x')
        page.style.removeProperty('--cursor-y')
        const portrait = page.querySelector<HTMLElement>('.van-portrait')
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

export function VanneaherAtmosphere() {
  return <div className="van-atmosphere" aria-hidden="true">
    <div className="van-aurora van-aurora-one" />
    <div className="van-aurora van-aurora-two" />
    <div className="van-cursor-aura" />
    {Array.from({ length: 28 }, (_, index) => <i className="van-firefly" key={index} style={{
      '--x': `${(index * 37 + 11) % 100}%`,
      '--y': `${(index * 23 + 7) % 100}%`,
      '--drift': `${(index % 2 ? 1 : -1) * (30 + index * 3)}px`,
      '--duration': `${12 + index % 9}s`,
      '--delay': `${-index * 1.7}s`,
      '--size': `${2 + index % 3}px`,
    } as CSSProperties} />)}
  </div>
}

export function VanneaherSigil() {
  return <div className="van-magic-seal" aria-hidden="true">
    <svg viewBox="0 0 400 400" fill="none">
      <g className="van-sigil-outer"><circle cx="200" cy="200" r="185" /><circle cx="200" cy="200" r="173" strokeDasharray="2 15" /><path d="M200 15 360 292H40ZM200 385 40 108h320Z" /></g>
      <g className="van-sigil-inner"><circle cx="200" cy="200" r="148" /><path d="m200 52 148 148-148 148L52 200Z" /><circle cx="200" cy="200" r="105" strokeDasharray="32 12 2 12" /></g>
      <g className="van-sigil-stars"><path d="m200 4 5 11-5 11-5-11ZM374 195l11 5-11 5-11-5ZM200 374l5 11-5 11-5-11ZM4 200l11-5 11 5-11 5Z" /></g>
    </svg>
  </div>
}
