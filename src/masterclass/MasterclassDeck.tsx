import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { KNOWLEDGE_LAYERS, MASTERCLASS_BLOCKS, MASTERCLASS_SLIDES, type KnowledgeLayer } from './data'
import { MasterclassScene } from './MasterclassScene'
import { BridgeScene } from './bridges/BridgeScene'
import { MASTERCLASS_BRIDGES } from './bridges/data'
import {
  bridgeSessionMetrics,
  createBridgeSession,
  loadBridgeSession,
  persistBridgeSession,
  resetBridgeAnswer,
  revealBridgeAnswer,
  selectBridgeAnswer,
  setBridgeConfidence,
} from './bridges/session'
import type { BridgeConfidence, BridgeSelection } from './bridges/types'
import './masterclass.css'
import '../styles/deck.css'
import '../styles/hud.css'
import '../styles/flash.css'
import '../styles/ia.css'

type DeckStop =
  | { kind: 'slide'; slideIndex: number }
  | { kind: 'bridge'; bridgeIndex: number }

const DECK_STOPS: DeckStop[] = MASTERCLASS_SLIDES.flatMap((slide, slideIndex) => {
  const bridgeIndex = slide.conceptNumber
    ? MASTERCLASS_BRIDGES.findIndex((bridge) => bridge.afterConcept === slide.conceptNumber)
    : -1
  return bridgeIndex >= 0
    ? [{ kind: 'slide' as const, slideIndex }, { kind: 'bridge' as const, bridgeIndex }]
    : [{ kind: 'slide' as const, slideIndex }]
})

const clampIndex = (value: number) => Math.max(0, Math.min(DECK_STOPS.length - 1, value))

const stopIndexForSlide = (slideIndex: number) => Math.max(
  0,
  DECK_STOPS.findIndex((stop) => stop.kind === 'slide' && stop.slideIndex === slideIndex),
)

const stopIndexForBridge = (bridgeId: string) => Math.max(
  0,
  DECK_STOPS.findIndex((stop) => stop.kind === 'bridge' && MASTERCLASS_BRIDGES[stop.bridgeIndex]?.id === bridgeId),
)

const initialStopFromRoute = (route: string | undefined, initialSlide: number) => {
  const bridgeMatch = route?.match(/#\/ia\/bridge\/([^/?#]+)/)
  if (bridgeMatch) return stopIndexForBridge(decodeURIComponent(bridgeMatch[1]))
  const slideMatch = route?.match(/#\/ia\/(\d+)/)
  const requested = slideMatch ? Number(slideMatch[1]) : initialSlide
  const slideIndex = Math.max(0, Math.min(MASTERCLASS_SLIDES.length - 1, requested - 1))
  return stopIndexForSlide(slideIndex)
}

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

export default function MasterclassDeck({
  initialSlide = 1,
  initialRoute,
}: {
  initialSlide?: number
  initialRoute?: string
}) {
  const [index, setIndex] = useState(() => initialStopFromRoute(initialRoute, initialSlide))
  const [scale, setScale] = useState(1)
  const [overview, setOverview] = useState(false)
  const [notes, setNotes] = useState(false)
  const [replayKey, setReplayKey] = useState(0)
  const [motionPaused, setMotionPaused] = useState(false)
  const [query, setQuery] = useState('')
  const [layerFilter, setLayerFilter] = useState<KnowledgeLayer | 'all'>('all')
  const [bridgeQuestionIndex, setBridgeQuestionIndex] = useState(0)
  const [bridgeSession, setBridgeSession] = useState(loadBridgeSession)
  const [timerSeconds, setTimerSeconds] = useState<number | undefined>()
  const touch = useRef<{ x: number; y: number } | null>(null)
  const bridgeResponsesRef = useRef(bridgeSession.responses)
  bridgeResponsesRef.current = bridgeSession.responses
  const indexRef = useRef(index)
  indexRef.current = index
  const progress = useSceneProgress(index, replayKey, motionPaused)
  const logoSrc = `${import.meta.env.BASE_URL}aecode/logo-light.png`
  const stop = DECK_STOPS[index]
  const slideIndex = stop.kind === 'slide' ? stop.slideIndex : undefined
  const slide = slideIndex === undefined ? undefined : MASTERCLASS_SLIDES[slideIndex]
  const bridge = stop.kind === 'bridge' ? MASTERCLASS_BRIDGES[stop.bridgeIndex] : undefined
  const bridgeId = bridge?.id
  const bridgeQuestion = bridge?.questions[bridgeQuestionIndex]
  const bridgeResponse = bridgeQuestion ? bridgeSession.responses[bridgeQuestion.id] : undefined
  const metrics = bridgeSessionMetrics(bridgeSession)

  const go = useCallback((value: number) => setIndex(clampIndex(value)), [])

  const completeBridgeStep = useCallback(() => {
    if (!bridge || !bridgeResponse?.confidence) return
    if (bridgeQuestionIndex < bridge.questions.length - 1) setBridgeQuestionIndex((value) => value + 1)
    else go(indexRef.current + 1)
  }, [bridge, bridgeQuestionIndex, bridgeResponse?.confidence, go])

  const next = useCallback(() => {
    const activeStop = DECK_STOPS[indexRef.current]
    if (activeStop.kind === 'bridge') {
      completeBridgeStep()
      return
    }
    go(indexRef.current + 1)
  }, [completeBridgeStep, go])

  const previous = useCallback(() => {
    const activeStop = DECK_STOPS[indexRef.current]
    if (activeStop.kind === 'bridge' && bridgeQuestionIndex > 0) {
      setBridgeQuestionIndex((value) => value - 1)
      return
    }
    go(indexRef.current - 1)
  }, [bridgeQuestionIndex, go])

  const updateSession = useCallback((updater: (current: typeof bridgeSession) => typeof bridgeSession) => {
    setBridgeSession((current) => updater(current))
  }, [])

  const selectBridge = useCallback((selection: BridgeSelection) => {
    if (!bridgeQuestion || bridgeResponse?.revealed) return
    updateSession((current) => selectBridgeAnswer(current, bridgeQuestion.id, selection, bridgeQuestion.correctId))
  }, [bridgeQuestion, bridgeResponse?.revealed, updateSession])

  const revealBridge = useCallback(() => {
    if (!bridgeQuestion || !bridgeResponse || bridgeResponse.revealed) return
    updateSession((current) => revealBridgeAnswer(current, bridgeQuestion.id))
  }, [bridgeQuestion, bridgeResponse, updateSession])

  const confidenceBridge = useCallback((confidence: BridgeConfidence) => {
    if (!bridgeQuestion || !bridgeResponse?.revealed) return
    updateSession((current) => setBridgeConfidence(current, bridgeQuestion.id, confidence))
  }, [bridgeQuestion, bridgeResponse?.revealed, updateSession])

  const resetBridge = useCallback(() => {
    if (!bridgeQuestion) return
    updateSession((current) => resetBridgeAnswer(current, bridgeQuestion.id))
    setTimerSeconds(undefined)
    setReplayKey((value) => value + 1)
  }, [bridgeQuestion, updateSession])

  useEffect(() => persistBridgeSession(bridgeSession), [bridgeSession])

  useEffect(() => {
    setTimerSeconds(undefined)
    const activeBridge = MASTERCLASS_BRIDGES.find((item) => item.id === bridgeId)
    if (!activeBridge) return
    const firstIncomplete = activeBridge.questions.findIndex((item) => !bridgeResponsesRef.current[item.id]?.confidence)
    setBridgeQuestionIndex(firstIncomplete >= 0 ? firstIncomplete : 0)
  }, [bridgeId])

  useEffect(() => {
    if (timerSeconds === undefined || timerSeconds <= 0) return
    const timer = window.setTimeout(() => setTimerSeconds((value) => value === undefined ? undefined : Math.max(0, value - 1)), 1000)
    return () => window.clearTimeout(timer)
  }, [timerSeconds])

  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080))
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  useEffect(() => {
    const hash = stop.kind === 'bridge'
      ? `#/ia/bridge/${MASTERCLASS_BRIDGES[stop.bridgeIndex].id}`
      : `#/ia/${stop.slideIndex + 1}`
    if (location.hash !== hash) history.replaceState(null, '', hash)
  }, [stop])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target instanceof HTMLElement ? event.target : null
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) {
        if (event.key === 'Escape') { setOverview(false); setNotes(false) }
        return
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const activeStop = DECK_STOPS[indexRef.current]
      if (activeStop.kind === 'bridge') {
        if (['1', '2', '3', '4'].includes(event.key)) {
          event.preventDefault()
          const activeBridge = MASTERCLASS_BRIDGES[activeStop.bridgeIndex]
          const activeQuestion = activeBridge.questions[bridgeQuestionIndex]
          const option = activeQuestion.options[Number(event.key) - 1]
          if (option && !bridgeSession.responses[activeQuestion.id]?.revealed) selectBridge(option.id)
          return
        }
        if (event.key === '0') { event.preventDefault(); selectBridge('unknown'); return }
        if (event.key === 'Enter') { event.preventDefault(); revealBridge(); return }
        if (event.key.toLowerCase() === 's') { event.preventDefault(); confidenceBridge('sure'); return }
        if (event.key.toLowerCase() === 'd') { event.preventDefault(); confidenceBridge('unsure'); return }
        if (event.key.toLowerCase() === 'a') { event.preventDefault(); confidenceBridge('guess'); return }
        if (event.key.toLowerCase() === 't') { event.preventDefault(); setTimerSeconds(30); return }
        if (event.key.toLowerCase() === 'r') { event.preventDefault(); resetBridge(); return }
        if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') { event.preventDefault(); next(); return }
        if (event.key === 'ArrowLeft' || event.key === 'PageUp') { event.preventDefault(); previous(); return }
      }
      if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') { event.preventDefault(); next() }
      if (event.key === 'ArrowLeft' || event.key === 'PageUp') { event.preventDefault(); previous() }
      if (event.key === 'Home') go(0)
      if (event.key === 'End') go(DECK_STOPS.length - 1)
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
  }, [
    bridgeQuestionIndex,
    bridgeSession.responses,
    confidenceBridge,
    go,
    next,
    previous,
    resetBridge,
    revealBridge,
    selectBridge,
  ])

  const modules = useMemo(() => MASTERCLASS_BLOCKS.map((block) => ({
    name: block.title,
    index: stopIndexForSlide(block.startIndex),
    number: block.number,
  })), [])

  const filtered = DECK_STOPS.map((item, stopIndex) => {
    if (item.kind === 'slide') {
      const itemSlide = MASTERCLASS_SLIDES[item.slideIndex]
      return {
        stop: item,
        stopIndex,
        id: itemSlide.id,
        number: itemSlide.conceptNumber ? String(itemSlide.conceptNumber).padStart(3, '0') : item.slideIndex === 0 ? 'IN' : 'OUT',
        title: itemSlide.title,
        subtitle: itemSlide.layer ? KNOWLEDGE_LAYERS[itemSlide.layer].short : itemSlide.module,
        search: `${itemSlide.title} ${itemSlide.eyebrow} ${itemSlide.module} ${itemSlide.definition ?? ''}`,
        layer: itemSlide.layer,
      }
    }
    const itemBridge = MASTERCLASS_BRIDGES[item.bridgeIndex]
    return {
      stop: item,
      stopIndex,
      id: `bridge-${itemBridge.id}`,
      number: `P${String(itemBridge.number).padStart(2, '0')}`,
      title: itemBridge.title,
      subtitle: 'Puente interactivo',
      search: `${itemBridge.title} ${itemBridge.objective} ${itemBridge.questions.map((itemQuestion) => itemQuestion.prompt).join(' ')}`,
      layer: undefined,
    }
  }).filter((item) => {
    const needle = query.trim().toLocaleLowerCase('es')
    const matchesQuery = !needle || item.search.toLocaleLowerCase('es').includes(needle)
    const matchesLayer = layerFilter === 'all' || item.layer === layerFilter
    return matchesQuery && matchesLayer
  })

  const goToWeak = () => {
    const weakId = metrics.weakQuestionIds[0]
    if (!weakId) return
    const weakBridgeIndex = MASTERCLASS_BRIDGES.findIndex((item) => item.questions.some((question) => question.id === weakId))
    const weakQuestionIndex = MASTERCLASS_BRIDGES[weakBridgeIndex]?.questions.findIndex((question) => question.id === weakId) ?? 0
    setBridgeQuestionIndex(weakQuestionIndex)
    go(stopIndexForBridge(MASTERCLASS_BRIDGES[weakBridgeIndex].id))
    setOverview(false)
  }

  const resetAllBridges = () => {
    if (!window.confirm('¿Reiniciar las 32 respuestas y la confianza de los ocho puentes?')) return
    setBridgeSession(createBridgeSession())
    setBridgeQuestionIndex(0)
    setTimerSeconds(undefined)
  }

  const canvasLabel = slide
    ? `${slideIndex! + 1} de ${MASTERCLASS_SLIDES.length}: ${slide.title}`
    : `Puente ${bridge!.number} de ${MASTERCLASS_BRIDGES.length}: ${bridge!.title}`

  return (
    <div className="mc-deck" aria-label="Masterclass de Inteligencia Artificial">
      <a className="mc-skip" href="#mc-stage">Ir a la diapositiva</a>
      <main
        id="mc-stage"
        className="mc-viewport"
        aria-live="polite"
        onTouchStart={(event) => { const point = event.touches[0]; touch.current = { x: point.clientX, y: point.clientY } }}
        onTouchEnd={(event) => {
          const start = touch.current
          if (!start) return
          touch.current = null
          const point = event.changedTouches[0]
          const dx = point.clientX - start.x
          const dy = point.clientY - start.y
          if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.35) {
            if (dx < 0) next()
            else previous()
          }
        }}
      >
        <div className="mc-canvas" style={{ transform: `scale(${scale})` }} role="group" aria-roledescription={bridge ? 'puente interactivo' : 'diapositiva'} aria-label={canvasLabel}>
          {slide ? (
            <MasterclassScene slide={slide} progress={progress} index={slideIndex!} total={MASTERCLASS_SLIDES.length} logoSrc={logoSrc} />
          ) : bridge ? (
            <BridgeScene
              bridge={bridge}
              questionIndex={bridgeQuestionIndex}
              response={bridgeResponse}
              progress={progress}
              logoSrc={logoSrc}
              timerSeconds={timerSeconds}
              score={metrics.score}
              completed={metrics.completed}
              onSelect={selectBridge}
              onReveal={revealBridge}
              onConfidence={confidenceBridge}
              onNext={completeBridgeStep}
              onPrevious={previous}
              onReset={resetBridge}
              onStartTimer={() => setTimerSeconds(30)}
            />
          ) : null}
        </div>
        {!bridge && <button className="mc-hit mc-hit-prev" onClick={previous} disabled={index === 0} aria-label="Diapositiva anterior" />}
        {!bridge && <button className="mc-hit mc-hit-next" onClick={next} disabled={index === DECK_STOPS.length - 1} aria-label="Diapositiva siguiente" />}
      </main>

      <aside className="mc-rail" aria-label="Controles de presentación">
        <button onClick={previous} disabled={index === 0} aria-label="Anterior">↑</button>
        <button className="mc-count" onClick={() => setOverview(true)} aria-label="Abrir índice">{String(index + 1).padStart(3, '0')}<small>{DECK_STOPS.length}</small></button>
        <button onClick={next} disabled={index === DECK_STOPS.length - 1 || Boolean(bridge && !bridgeResponse?.confidence)} aria-label="Siguiente">↓</button>
        <button onClick={bridge ? resetBridge : () => setReplayKey((value) => value + 1)} aria-label={bridge ? 'Reiniciar pregunta' : 'Repetir animación'}>R</button>
        <button onClick={() => setMotionPaused((value) => !value)} aria-label={motionPaused ? 'Activar animaciones' : 'Pausar animaciones'} aria-pressed={motionPaused}>{motionPaused ? '▶' : 'Ⅱ'}</button>
        <button onClick={() => setNotes((value) => !value)} aria-label="Mostrar notas" aria-pressed={notes}>N</button>
      </aside>

      {notes && (
        <aside className="mc-notes" aria-label="Notas del presentador">
          <button onClick={() => setNotes(false)} aria-label="Cerrar notas">×</button>
          {slide ? (
            <><span>{slide.module}</span><h2>{slide.title}</h2><p>{slide.note}</p></>
          ) : bridge && bridgeQuestion ? (
            <>
              <span>Puente {bridge.number} · pregunta {bridgeQuestionIndex + 1}</span>
              <h2>{bridgeQuestion.prompt}</h2>
              <p>{`Respuesta: ${bridgeQuestion.options.find((option) => option.id === bridgeQuestion.correctId)?.label}\n\n${bridgeQuestion.whyCorrect}\n\nTransferencia AEC: ${bridgeQuestion.aecTransfer}\n\nRegla mental: ${bridgeQuestion.memoryRule}`}</p>
            </>
          ) : null}
        </aside>
      )}

      {overview && (
        <div className="mc-overview" role="dialog" aria-modal="true" aria-label="Índice de la presentación" onClick={() => setOverview(false)}>
          <div className="mc-overview-panel" onClick={(event) => event.stopPropagation()}>
            <div className="mc-overview-head">
              <div>
                <span>MAPA MAESTRO IA</span>
                <h2>160 conceptos · 8 puentes · 32 preguntas</h2>
                <small className="mc-bridge-summary">{metrics.completed}/32 respondidas · {metrics.score}% · {metrics.sureWrong} errores seguros</small>
              </div>
              <input autoFocus type="search" value={query} onChange={(event) => setQuery(event.currentTarget.value)} placeholder="Buscar concepto, puente o bloque…" aria-label="Buscar concepto" />
              <button onClick={() => setOverview(false)} aria-label="Cerrar índice">×</button>
            </div>
            <nav className="mc-modules" aria-label="Bloques">
              {modules.map((module) => <button key={module.name} title={`Bloque ${module.number}`} onClick={() => { go(module.index); setOverview(false) }}><span>{String(module.number).padStart(2, '0')}</span>{module.name}</button>)}
            </nav>
            <nav className="mc-layer-filters" aria-label="Filtrar por capa">
              <button className={layerFilter === 'all' ? 'active' : ''} onClick={() => setLayerFilter('all')}>Todas</button>
              {(Object.keys(KNOWLEDGE_LAYERS) as KnowledgeLayer[]).map((layer) => <button key={layer} className={layerFilter === layer ? 'active' : ''} onClick={() => setLayerFilter(layer)}>{KNOWLEDGE_LAYERS[layer].short}</button>)}
              {metrics.weakQuestionIds.length > 0 && <button className="mc-review-weak" onClick={goToWeak}>Repasar débiles · {metrics.weakQuestionIds.length}</button>}
              {metrics.completed > 0 && <button className="mc-reset-bridges" onClick={resetAllBridges}>Reiniciar puentes</button>}
              <span>{filtered.length} paradas</span>
            </nav>
            <ol className="mc-index-list">
              {filtered.map((item) => (
                <li key={item.id}>
                  <button
                    className={`${item.stopIndex === index ? 'active' : ''} ${item.stop.kind === 'bridge' ? 'bridge' : ''}`}
                    onClick={() => {
                      if (item.stop.kind === 'bridge') setBridgeQuestionIndex(0)
                      go(item.stopIndex)
                      setOverview(false)
                    }}
                  >
                    <span>{item.number}</span><b>{item.title}</b><small>{item.subtitle}</small>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  )
}
