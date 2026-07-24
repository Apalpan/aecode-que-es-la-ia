import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { KNOWLEDGE_LAYERS, MASTERCLASS_BLOCKS, MASTERCLASS_SLIDES, type KnowledgeLayer } from './data'
import { MasterclassScene } from './MasterclassScene'
import './masterclass.css'

const clampIndex = (value: number) => Math.max(0, Math.min(MASTERCLASS_SLIDES.length - 1, value))

function useSceneProgress(index: number, replayKey: number, motionPaused: boolean) {
  const [progress, setProgress] = useState(1)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || motionPaused) { setProgress(1); return }
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const next = Math.min(1, (now - start) / 1750)
      setProgress(next)
      if (next < 1) raf = requestAnimationFrame(tick)
    }
    setProgress(0)
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [index, replayKey, motionPaused])
  return progress
}

export default function MasterclassDeck({ initialSlide = 1 }: { initialSlide?: number }) {
  const [index, setIndex] = useState(() => clampIndex(initialSlide - 1))
  const [scale, setScale] = useState(1)
  const [overview, setOverview] = useState(false)
  const [notes, setNotes] = useState(false)
  const [replayKey, setReplayKey] = useState(0)
  const [motionPaused, setMotionPaused] = useState(false)
  const [query, setQuery] = useState('')
  const [layerFilter, setLayerFilter] = useState<KnowledgeLayer | 'all'>('all')
  const touch = useRef<{ x: number; y: number } | null>(null)
  const indexRef = useRef(index); indexRef.current = index
  const progress = useSceneProgress(index, replayKey, motionPaused)
  const logoSrc = `${import.meta.env.BASE_URL}aecode/logo-light.png`

  const go = useCallback((value: number) => setIndex(clampIndex(value)), [])
  const next = useCallback(() => go(indexRef.current + 1), [go])
  const previous = useCallback(() => go(indexRef.current - 1), [go])

  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080))
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  useEffect(() => {
    const hash = `#/ia/${index + 1}`
    if (location.hash !== hash) history.replaceState(null, '', hash)
  }, [index])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) {
        if (event.key === 'Escape') { setOverview(false); setNotes(false) }
        return
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') { event.preventDefault(); next() }
      if (event.key === 'ArrowLeft' || event.key === 'PageUp') { event.preventDefault(); previous() }
      if (event.key === 'Home') go(0)
      if (event.key === 'End') go(MASTERCLASS_SLIDES.length - 1)
      if (event.key.toLowerCase() === 'g') setOverview((value) => !value)
      if (event.key.toLowerCase() === 'n') setNotes((value) => !value)
      if (event.key.toLowerCase() === 'r') setReplayKey((value) => value + 1)
      if (event.key.toLowerCase() === 'p') setMotionPaused((value) => !value)
      if (event.key.toLowerCase() === 'f') {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {})
        else document.exitFullscreen?.().catch(() => {})
      }
      if (event.key === 'Escape') { setOverview(false); setNotes(false) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, next, previous])

  const modules = useMemo(() => MASTERCLASS_BLOCKS.map((block) => ({ name: block.title, index: block.startIndex, number: block.number })), [])

  const filtered = MASTERCLASS_SLIDES.map((slide, i) => ({ slide, i })).filter(({ slide }) => {
    const needle = query.trim().toLocaleLowerCase('es')
    const matchesQuery = !needle || `${slide.title} ${slide.eyebrow} ${slide.module} ${slide.definition ?? ''}`.toLocaleLowerCase('es').includes(needle)
    const matchesLayer = layerFilter === 'all' || slide.layer === layerFilter
    return matchesQuery && matchesLayer
  })

  const slide = MASTERCLASS_SLIDES[index]
  return (
    <div className="mc-deck" aria-label="Masterclass de Inteligencia Artificial">
      <a className="mc-skip" href="#mc-stage">Ir a la diapositiva</a>
      <main id="mc-stage" className="mc-viewport" aria-live="polite"
        onTouchStart={(event) => { const point = event.touches[0]; touch.current = { x: point.clientX, y: point.clientY } }}
        onTouchEnd={(event) => {
          const start = touch.current; if (!start) return
          touch.current = null
          const point = event.changedTouches[0]
          const dx = point.clientX - start.x, dy = point.clientY - start.y
          if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.35) {
            if (dx < 0) next()
            else previous()
          }
        }}>
        <div className="mc-canvas" style={{ transform: `translate(-50%, -50%) scale(${scale})` }} role="group" aria-roledescription="diapositiva" aria-label={`${index + 1} de ${MASTERCLASS_SLIDES.length}: ${slide.title}`}>
          <MasterclassScene slide={slide} progress={progress} index={index} total={MASTERCLASS_SLIDES.length} logoSrc={logoSrc} />
        </div>
        <button className="mc-hit mc-hit-prev" onClick={previous} disabled={index === 0} aria-label="Diapositiva anterior" />
        <button className="mc-hit mc-hit-next" onClick={next} disabled={index === MASTERCLASS_SLIDES.length - 1} aria-label="Diapositiva siguiente" />
      </main>

      <aside className="mc-rail" aria-label="Controles de presentación">
        <button onClick={previous} disabled={index === 0} aria-label="Anterior">↑</button>
        <button className="mc-count" onClick={() => setOverview(true)} aria-label="Abrir índice">{String(index + 1).padStart(3, '0')}<small>{MASTERCLASS_SLIDES.length}</small></button>
        <button onClick={next} disabled={index === MASTERCLASS_SLIDES.length - 1} aria-label="Siguiente">↓</button>
        <button onClick={() => setReplayKey((value) => value + 1)} aria-label="Repetir animación">R</button>
        <button onClick={() => setMotionPaused((value) => !value)} aria-label={motionPaused ? 'Activar animaciones' : 'Pausar animaciones'} aria-pressed={motionPaused}>{motionPaused ? '▶' : 'Ⅱ'}</button>
        <button onClick={() => setNotes((value) => !value)} aria-label="Mostrar notas" aria-pressed={notes}>N</button>
      </aside>

      {notes && <aside className="mc-notes" aria-label="Notas del presentador">
        <button onClick={() => setNotes(false)} aria-label="Cerrar notas">×</button>
        <span>{slide.module}</span><h2>{slide.title}</h2><p>{slide.note}</p>
      </aside>}

      {overview && <div className="mc-overview" role="dialog" aria-modal="true" aria-label="Índice de la presentación" onClick={() => setOverview(false)}>
        <div className="mc-overview-panel" onClick={(event) => event.stopPropagation()}>
          <div className="mc-overview-head"><div><span>MAPA MAESTRO IA</span><h2>160 conceptos · 16 bloques</h2></div><input autoFocus type="search" value={query} onChange={(event) => setQuery(event.currentTarget.value)} placeholder="Buscar concepto, definición o bloque…" aria-label="Buscar concepto"/><button onClick={() => setOverview(false)} aria-label="Cerrar índice">×</button></div>
          <nav className="mc-modules" aria-label="Bloques">{modules.map((module) => <button key={module.name} title={`Bloque ${module.number}`} onClick={() => { go(module.index); setOverview(false) }}><span>{String(module.number).padStart(2,'0')}</span>{module.name}</button>)}</nav>
          <nav className="mc-layer-filters" aria-label="Filtrar por capa">
            <button className={layerFilter === 'all' ? 'active' : ''} onClick={() => setLayerFilter('all')}>Todas</button>
            {(Object.keys(KNOWLEDGE_LAYERS) as KnowledgeLayer[]).map((layer) => <button key={layer} className={layerFilter === layer ? 'active' : ''} onClick={() => setLayerFilter(layer)}>{KNOWLEDGE_LAYERS[layer].short}</button>)}
            <span>{filtered.length} escenas</span>
          </nav>
          <ol className="mc-index-list">{filtered.map(({ slide: item, i }) => <li key={item.id}><button className={i === index ? 'active' : ''} onClick={() => { go(i); setOverview(false) }}><span>{item.conceptNumber ? String(item.conceptNumber).padStart(3, '0') : i === 0 ? 'IN' : 'OUT'}</span><b>{item.title}</b><small>{item.layer ? KNOWLEDGE_LAYERS[item.layer].short : item.module}</small></button></li>)}</ol>
        </div>
      </div>}
    </div>
  )
}
