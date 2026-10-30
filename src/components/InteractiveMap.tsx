import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import rawMap from '../../mapa.svg?raw'
import { mapLocations } from '../data/mapLocations'
import './InteractiveMap.css'

type View = { scale: number; x: number; y: number }
const initialView: View = { scale: 1, x: 0, y: 0 }

// The SVG remains the source of truth for names and locations.
const documentMap = new DOMParser().parseFromString(rawMap, 'image/svg+xml')
documentMap.querySelectorAll('script, foreignObject, style').forEach(node => node.remove())
documentMap.querySelectorAll('*').forEach(node => {
  for (const attribute of [...node.attributes]) {
    if (/^on/i.test(attribute.name) || (/href$/i.test(attribute.name) && !attribute.value.startsWith('#'))) node.removeAttribute(attribute.name)
  }
})
const locations = [...documentMap.querySelectorAll<SVGGElement>('[data-marker-size]')].map(marker => {
  const name = marker.getAttribute('aria-label') || marker.id
  marker.querySelector('title')?.remove()
  marker.setAttribute('role', 'button')
  marker.setAttribute('tabindex', '0')
  marker.setAttribute('aria-pressed', 'false')
  return { id: marker.id, name, type: marker.id.startsWith('town-') ? 'Miejscowość' : marker.id.startsWith('castle-') ? 'Zamek' : marker.id === 'ancient-temple' ? 'Początek przygody' : marker.id === 'chamber-of-ancient-evil' ? 'Koniec przygody' : 'Miejsce na mapie' }
})
const svgRoot = documentMap.documentElement
svgRoot.removeAttribute('style')
svgRoot.setAttribute('width', '100%')
svgRoot.setAttribute('height', '100%')
svgRoot.setAttribute('role', 'group')
svgRoot.setAttribute('aria-label', 'Mapa świata gry z oznaczonymi lokacjami')
const mapMarkup = new XMLSerializer().serializeToString(svgRoot)

export default function InteractiveMap() {
  const viewportRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<HTMLDivElement>(null)
  const viewRef = useRef<View>(initialView)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const gesture = useRef<{ points: { x: number; y: number }[]; view: View } | null>(null)
  const dragged = useRef(false)
  const [view, setView] = useState(initialView)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [pinned, setPinned] = useState(false)
  const popupRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)
  const selected = locations.find(location => location.id === selectedId)

  function updateView(next: View) {
    const rect = viewportRef.current?.getBoundingClientRect()
    if (!rect) return
    const scale = Math.max(1, Math.min(6, next.scale))
    const result = { scale, x: Math.max(-rect.width * (scale - 1), Math.min(0, next.x)), y: Math.max(-rect.height * (scale - 1), Math.min(0, next.y)) }
    viewRef.current = result
    setView(result)
  }

  function zoomAt(factor: number, x?: number, y?: number) {
    const rect = viewportRef.current?.getBoundingClientRect()
    if (!rect) return
    const current = viewRef.current
    const scale = Math.max(1, Math.min(6, current.scale * factor))
    const px = x ?? rect.width / 2
    const py = y ?? rect.height / 2
    updateView({ scale, x: px - (px - current.x) * scale / current.scale, y: py - (py - current.y) * scale / current.scale })
  }

  function choose(id: string, pin = true) {
    window.clearTimeout(closeTimer.current)
    setSelectedId(id)
    setPinned(pin)
  }

  function close() {
    window.clearTimeout(closeTimer.current)
    setSelectedId(null)
    setPinned(false)
  }

  function leave() {
    if (!pinned) closeTimer.current = window.setTimeout(() => setSelectedId(null), 220)
  }

  useLayoutEffect(() => {
    if (!selectedId || !popupRef.current || !viewportRef.current) return
    const marker = mapRef.current?.querySelector<SVGGElement>(`[id="${selectedId}"]`)
    if (!marker) return
    const bounds = marker.getBoundingClientRect()
    const viewport = viewportRef.current.getBoundingClientRect()
    const popup = popupRef.current
    const centerX = bounds.left + bounds.width / 2 - viewport.left
    const markerY = bounds.top - viewport.top
    const left = Math.max(8, Math.min(viewport.width - popup.offsetWidth - 8, centerX - popup.offsetWidth / 2))
    const above = markerY - popup.offsetHeight - 20
    popup.style.left = `${left}px`
    popup.style.top = `${Math.max(8, Math.min(viewport.height - popup.offsetHeight - 8, above > 8 ? above : bounds.bottom - viewport.top + 18))}px`
  }, [selectedId, view])

  useEffect(() => {
    const svg = mapRef.current?.querySelector('svg')
    const land = svg?.querySelector<SVGGraphicsElement>('#polygons')
    if (svg && land && viewportRef.current) {
      const box = land.getBBox()
      const padding = 40
      svg.setAttribute('viewBox', `${box.x - padding} ${box.y - padding} ${box.width + padding * 2} ${box.height + padding * 2}`)
      viewportRef.current.style.aspectRatio = `${box.width + padding * 2} / ${box.height + padding * 2}`
    }
    return () => window.clearTimeout(closeTimer.current)
  }, [])
  useEffect(() => {
    mapRef.current?.querySelectorAll('[data-marker-size]').forEach(marker => marker.setAttribute('aria-pressed', String(marker.id === selectedId)))
  }, [selectedId])

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const wheel = (event: WheelEvent) => {
      event.preventDefault()
      const rect = viewport.getBoundingClientRect()
      zoomAt(Math.exp(-Math.max(-100, Math.min(100, event.deltaY)) * .002), event.clientX - rect.left, event.clientY - rect.top)
    }
    viewport.addEventListener('wheel', wheel, { passive: false })
    const observer = new ResizeObserver(() => updateView(viewRef.current))
    observer.observe(viewport)
    return () => { viewport.removeEventListener('wheel', wheel); observer.disconnect() }
  }, [])

  const beginGesture = () => {
    gesture.current = { points: [...pointers.current.values()], view: { ...viewRef.current } }
  }

  return <section className="world-map" aria-labelledby="world-map-title">
    <h2 id="world-map-title" className="world-map-title">Odkryj świat przygody</h2>
    <div className="world-map-layout" onKeyDown={event => { if (event.key === 'Escape') close() }}>
      <div className="world-map-main">
        <div className="world-map-toolbar" role="group" aria-label="Sterowanie mapą">
          <button type="button" onClick={() => zoomAt(1.3)} disabled={view.scale >= 6} aria-label="Przybliż mapę">＋</button>
          <button type="button" onClick={() => zoomAt(1 / 1.3)} disabled={view.scale <= 1} aria-label="Oddal mapę">−</button>
          <output aria-label="Powiększenie mapy">{Math.round(view.scale * 100)}%</output>
          <button type="button" onClick={() => updateView(initialView)}>Cała mapa</button>
        </div>
        <div className="world-map-stage">
        <div className="world-map-viewport" ref={viewportRef} tabIndex={0} aria-label="Interaktywna mapa. Przeciągnij, aby przesunąć. Plus i minus przybliżają, strzałki przesuwają, zero resetuje widok."
          onPointerOver={event => {
            if (event.pointerType !== 'mouse' || pinned || pointers.current.size) return
            const marker = (event.target as Element).closest('[data-marker-size]')
            if (marker) choose(marker.id, false)
          }}
          onPointerOut={event => {
            const marker = (event.target as Element).closest('[data-marker-size]')
            if (marker && !(event.relatedTarget instanceof Node && marker.contains(event.relatedTarget))) leave()
          }}
          onFocus={event => {
            const marker = (event.target as Element).closest('[data-marker-size]')
            if (marker && !pinned) choose(marker.id, false)
          }}
          onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) leave() }}
          onPointerDown={event => {
            if (event.pointerType === 'mouse' && event.button !== 0) return
            if (!pointers.current.size) dragged.current = false
            pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
            beginGesture()
            event.currentTarget.setPointerCapture(event.pointerId)
          }}
          onPointerMove={event => {
            if (!pointers.current.has(event.pointerId) || !gesture.current) return
            pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
            const points = [...pointers.current.values()]
            const start = gesture.current
            const a = start.points[0], b = points[0]
            if (points.length >= 2 && start.points.length >= 2) {
              const rect = event.currentTarget.getBoundingClientRect()
              const distance = (p: { x: number; y: number }, q: { x: number; y: number }) => Math.hypot(p.x - q.x, p.y - q.y)
              const ratio = distance(points[0], points[1]) / Math.max(1, distance(start.points[0], start.points[1]))
              const scale = Math.max(1, Math.min(6, start.view.scale * ratio))
              const fromX = (start.points[0].x + start.points[1].x) / 2 - rect.left
              const fromY = (start.points[0].y + start.points[1].y) / 2 - rect.top
              const toX = (points[0].x + points[1].x) / 2 - rect.left
              const toY = (points[0].y + points[1].y) / 2 - rect.top
              updateView({ scale, x: toX - (fromX - start.view.x) * scale / start.view.scale, y: toY - (fromY - start.view.y) * scale / start.view.scale })
              dragged.current = true
            } else if (Math.hypot(b.x - a.x, b.y - a.y) > 5) {
              dragged.current = true
              updateView({ ...start.view, x: start.view.x + b.x - a.x, y: start.view.y + b.y - a.y })
            }
          }}
          onPointerUp={event => {
            if (!dragged.current) {
              const target = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-marker-size]')
              if (target && mapRef.current?.contains(target)) choose(target.id)
              else close()
            }
            pointers.current.delete(event.pointerId)
            beginGesture()
          }}
          onPointerCancel={event => { pointers.current.delete(event.pointerId); beginGesture() }}
          onLostPointerCapture={event => { pointers.current.delete(event.pointerId); beginGesture() }}
          onKeyDown={event => {
            const marker = (event.target as Element).closest('[data-marker-size]')
            if (marker && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); choose(marker.id); return }
            const current = viewRef.current
            if (event.key === '+' || event.key === '=') zoomAt(1.3)
            else if (event.key === '-') zoomAt(1 / 1.3)
            else if (event.key === '0') updateView(initialView)
            else if (event.key.startsWith('Arrow')) updateView({ ...current, x: current.x + (event.key === 'ArrowLeft' ? 60 : event.key === 'ArrowRight' ? -60 : 0), y: current.y + (event.key === 'ArrowUp' ? 60 : event.key === 'ArrowDown' ? -60 : 0) })
            else return
            event.preventDefault()
          }}>
          <div className="world-map-art" ref={mapRef} style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }} dangerouslySetInnerHTML={{ __html: mapMarkup }} />
        </div>
        {selected && <div ref={popupRef} className="world-map-popup" role="region" aria-label={`Informacje o miejscu: ${selected.name}`} onPointerEnter={() => window.clearTimeout(closeTimer.current)} onPointerLeave={leave} onFocus={() => window.clearTimeout(closeTimer.current)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) leave() }}>
          <button className="world-map-popup-close" type="button" aria-label="Zamknij informacje o miejscu" onClick={close}>×</button>
          <span className="world-map-popup-type">{selected.type}</span>
          <h3>{selected.name}</h3>
          <p>{mapLocations[selected.id]?.description.trim() || 'Historia tego miejsca nie została jeszcze spisana.'}</p>
          {!mapLocations[selected.id]?.description.trim() && <span className="world-map-popup-pending">Szczegóły wkrótce</span>}
        </div>}
        </div>
        <p className="world-map-help">Przeciągnij mapę · przybliż kółkiem myszy lub dwoma palcami · kliknij znacznik</p>
      </div>

    </div>
  </section>
}

