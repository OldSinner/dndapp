import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import './HomeEffects.css'

export function useHomeEffects(enabled = true) {
  const rootRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const root = rootRef.current
    if (!root || !enabled) return
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    let dispose = () => {}
    const setup = () => {
      dispose()
      if (preference.matches) return
      let frame = 0
      let pointerX = 0
      let pointerY = 0
      const panels = [...root.querySelectorAll<HTMLElement>('.hero-panel')]
      const move = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return
        pointerX = event.clientX
        pointerY = event.clientY
        if (frame) return
        frame = requestAnimationFrame(() => {
          panels.forEach(panel => {
            const rect = panel.getBoundingClientRect()
            const x = pointerX - rect.left
            const y = pointerY - rect.top
            panel.style.setProperty('--light-x', `${x}px`)
            panel.style.setProperty('--light-y', `${y}px`)
            if (panel.classList.contains('unlocked')) {
              const range = Math.min(10, rect.width * .025, rect.height * .025)
              panel.style.setProperty('--art-x', `${Math.max(-1, Math.min(1, x / rect.width * 2 - 1)) * range}px`)
              panel.style.setProperty('--art-y', `${Math.max(-1, Math.min(1, y / rect.height * 2 - 1)) * range}px`)
            }
          })
          frame = 0
        })
      }
      const visibility = () => root.classList.toggle('home-effects-paused', document.hidden)
      root.addEventListener('pointermove', move, { passive: true })
      document.addEventListener('visibilitychange', visibility)
      visibility()
      dispose = () => {
        cancelAnimationFrame(frame)
        root.removeEventListener('pointermove', move)
        document.removeEventListener('visibilitychange', visibility)
        root.classList.remove('home-effects-paused')
        panels.forEach(panel => ['--light-x', '--light-y', '--art-x', '--art-y'].forEach(name => panel.style.removeProperty(name)))
      }
    }
    setup()
    preference.addEventListener('change', setup)
    return () => { dispose(); preference.removeEventListener('change', setup) }
  }, [enabled])
  return rootRef
}

export function HomeAtmosphere() {
  return <>
    <div className="home-atmosphere" aria-hidden="true">
      <div className="home-smoke home-smoke-one" /><div className="home-smoke home-smoke-two" />
      {Array.from({ length: 30 }, (_, index) => <i className="home-ember" key={index} style={{
        '--ember-x': `${(index * 37 + 5) % 100}%`, '--ember-y': `${(index * 23 + 17) % 100}%`,
        '--ember-size': `${2 + index % 3}px`, '--ember-drift': `${(index % 2 ? -1 : 1) * (20 + index * 2)}px`,
        '--ember-duration': `${11 + index % 10}s`, '--ember-delay': `${-index * 1.8}s`,
      } as CSSProperties} />)}
    </div>
    <div className="home-story-halo" aria-hidden="true"><span /><span /><span>✧</span></div>
  </>
}
