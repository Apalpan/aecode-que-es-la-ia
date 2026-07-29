import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { TouchEvent } from 'react'
import type { Confidence, FlashcardOption } from '../flashcards/types'
import { CheckpointPanel } from './CheckpointPanel'
import { CoverView } from './CoverView'
import { ESSENTIAL_ACTS, ESSENTIAL_SCENES, essentialScene } from './data'
import { EssentialVisual } from './EssentialVisual'
import { ResultsView } from './ResultsView'
import {
  completeEssentialCheckpoint,
  loadEssentialState,
  rememberEssentialScene,
  resetEssentialState,
  revealEssentialAnswer,
  selectEssentialAnswer,
  setEssentialConfidence,
  setEssentialMode,
} from './session'
import type { EssentialMode, EssentialState } from './types'
import './essential20.css'

type DeckRoute =
  | { view: 'cover' }
  | { view: 'results' }
  | { view: 'scene'; sceneNumber: number }

type ClassroomBeat = 0 | 1 | 2 | 3

const CONFIDENCE_OPTIONS: readonly { id: Confidence; label: string; helper: string }[] = [
  { id: 'sure', label: 'Lo tenía claro', helper: 'Puedo explicarlo.' },
  { id: 'doubt', label: 'Dudé', helper: 'Necesito practicarlo.' },
  { id: 'unknown', label: 'Era nuevo', helper: 'Quiero revisarlo.' },
]

function parseRoute(hash: string): DeckRoute {
  const clean = hash.split('?')[0].replace(/\/+$/, '')
  if (clean === '#/ia/esenciales') return { view: 'cover' }
  if (clean === '#/ia/esenciales/resultados') return { view: 'results' }
  const match = clean.match(/^#\/ia\/esenciales\/(\d+)$/)
  const number = match ? Number(match[1]) : 1
  return { view: 'scene', sceneNumber: Number.isFinite(number) ? Math.max(1, Math.min(20, number)) : 1 }
}

function navigate(path: string): void {
  location.hash = path
}

function navigateTo(number: number): void {
  navigate(`/ia/esenciales/${Math.max(1, Math.min(20, number))}`)
}

function BrandMark() {
  return (
    <span className="e20-brand-mark" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  )
}

function Icon({ name }: { name: 'index' | 'fullscreen' | 'reset' | 'close' | 'previous' | 'next' }) {
  const paths = {
    index: <><path d="M4 6h16M4 12h16M4 18h16" /><circle cx="2" cy="6" r=".5" /><circle cx="2" cy="12" r=".5" /><circle cx="2" cy="18" r=".5" /></>,
    fullscreen: <><path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5" /></>,
    reset: <><path d="M4 7V3m0 0h4M4 3l3 3a8 8 0 1 1-2 8" /></>,
    close: <path d="M5 5l14 14M19 5L5 19" />,
    previous: <path d="M15 5l-7 7 7 7" />,
    next: <path d="M9 5l7 7-7 7" />,
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>
}

function ActIndex({
  current,
  state,
  onClose,
}: {
  current?: number
  state: EssentialState
  onClose: () => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const dialog = dialogRef.current
    if (!dialog) return
    const keepFocusInside = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return
      const focusable = [...dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      )].filter((element) => element.getClientRects().length > 0)
      if (!focusable.length) {
        event.preventDefault()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      if (event.shiftKey && (active === first || !dialog.contains(active))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
        event.preventDefault()
        first.focus()
      }
    }
    dialog.addEventListener('keydown', keepFocusInside)
    return () => dialog.removeEventListener('keydown', keepFocusInside)
  }, [])

  return (
    <div className="e20-index-scrim" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <aside ref={dialogRef} id="e20-index-dialog" className="e20-index" role="dialog" aria-modal="true" aria-labelledby="e20-index-title">
        <header>
          <div>
            <span>Mapa del recorrido</span>
            <h2 id="e20-index-title">4 actos · 20 conceptos</h2>
          </div>
          <button ref={closeRef} className="e20-icon-button" type="button" onClick={onClose} aria-label="Cerrar índice">
            <Icon name="close" />
          </button>
        </header>
        <div className="e20-index-acts">
          {ESSENTIAL_ACTS.map((act) => (
            <section key={act.id} aria-labelledby={`act-${act.number}-title`}>
              <div className="e20-index-act-heading">
                <span>Acto {act.number}</span>
                <div>
                  <h3 id={`act-${act.number}-title`}>{act.title}</h3>
                  <p>{act.promise}</p>
                </div>
              </div>
              <ol>
                {ESSENTIAL_SCENES.filter((scene) => scene.act === act.number).map((scene) => {
                  const progress = state.scenes[scene.id]
                  return (
                    <li key={scene.id}>
                      <button
                        type="button"
                        data-current={scene.number === current || undefined}
                        data-complete={progress?.revealed || undefined}
                        aria-current={scene.number === current ? 'step' : undefined}
                        onClick={() => {
                          onClose()
                          navigateTo(scene.number)
                        }}
                      >
                        <span>{String(scene.number).padStart(2, '0')}</span>
                        <strong>{scene.card.concept}</strong>
                        <small>{scene.checkpoint ? progress?.checkpointComplete ? 'Checkpoint listo' : 'Checkpoint' : progress?.revealed ? 'Revisado' : 'Pendiente'}</small>
                      </button>
                    </li>
                  )
                })}
              </ol>
            </section>
          ))}
        </div>
      </aside>
    </div>
  )
}

export default function Essential20Deck({ hash }: { hash: string }) {
  const route = parseRoute(hash)
  const sceneNumber = route.view === 'scene' ? route.sceneNumber : 1
  const scene = essentialScene(sceneNumber)
  const [state, setState] = useState<EssentialState>(() => loadEssentialState())
  const [classroomBeat, setClassroomBeat] = useState<ClassroomBeat>(0)
  const [indexOpen, setIndexOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(Boolean(document.fullscreenElement))
  const [liveMessage, setLiveMessage] = useState('IA · 20 conceptos esenciales')
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const indexTriggerRef = useRef<HTMLButtonElement>(null)
  const selectedRef = useRef<FlashcardOption['id'] | undefined>(undefined)
  const progress = state.scenes[scene.id]
  const selectedId = progress?.selectedId
  const revealed = Boolean(progress?.revealed)
  const selectedOption = scene.card.options.find((option) => option.id === selectedId)
  const correctOption = scene.card.options.find((option) => option.id === scene.card.correctId)!
  const isCorrect = selectedId === scene.card.correctId
  const answeredCount = useMemo(
    () => ESSENTIAL_SCENES.filter((item) => state.scenes[item.id]?.revealed).length,
    [state.scenes],
  )
  const distractorAnalysis = selectedId && selectedId !== scene.card.correctId
    ? scene.card.analysis.distractors[selectedId]
    : scene.card.analysis.whyCorrect

  const closeIndex = useCallback(() => {
    setIndexOpen(false)
    requestAnimationFrame(() => indexTriggerRef.current?.focus())
  }, [])

  const choose = useCallback((id: FlashcardOption['id']) => {
    if (state.mode === 'individual' && revealed) return
    if (state.mode === 'classroom' && classroomBeat > 0) return
    selectedRef.current = id
    setState((current) => selectEssentialAnswer(current, scene.id, id))
    const option = scene.card.options.find((item) => item.id === id)
    setLiveMessage(`Alternativa ${id.toUpperCase()} seleccionada: ${option?.label ?? ''}.`)
  }, [classroomBeat, revealed, scene.card.options, scene.id, state.mode])

  const reveal = useCallback(() => {
    const currentSelection = selectedRef.current ?? selectedId
    if (!currentSelection) return
    if (!revealed) setState((current) => revealEssentialAnswer(current, scene.id))
    setLiveMessage(currentSelection === scene.card.correctId ? 'Respuesta correcta revelada.' : `La correcta es ${scene.card.correctId.toUpperCase()}.`)
  }, [revealed, scene.card.correctId, scene.id, selectedId])

  const completeCheckpoint = useCallback(() => {
    setState((current) => completeEssentialCheckpoint(current, scene.id))
    setLiveMessage(`Checkpoint del acto ${scene.act} completado.`)
  }, [scene.act, scene.id])

  const goNextScene = useCallback(() => {
    if (scene.number === 20) navigate('/ia/esenciales/resultados')
    else navigateTo(scene.number + 1)
  }, [scene.number])

  const advanceFlow = useCallback(() => {
    if (state.mode === 'individual') {
      if (!revealed || !progress?.confidence) return
      if (scene.checkpoint && !progress.checkpointComplete) return
      goNextScene()
      return
    }

    if (classroomBeat === 0) {
      if (!(selectedRef.current ?? selectedId)) return
      reveal()
      setClassroomBeat(1)
      setLiveMessage('Beat 1: respuesta y criterio.')
    } else if (classroomBeat === 1) {
      setClassroomBeat(2)
      setLiveMessage('Beat 2: transferencia AEC, regla mental y fuente.')
    } else if (classroomBeat === 2 && scene.checkpoint) {
      setClassroomBeat(3)
      setLiveMessage(`Beat 3: checkpoint del acto ${scene.act}.`)
    } else if (classroomBeat === 3) {
      if (!progress?.checkpointComplete) completeCheckpoint()
      goNextScene()
    } else {
      goNextScene()
    }
  }, [classroomBeat, completeCheckpoint, goNextScene, progress, reveal, revealed, scene.act, scene.checkpoint, selectedId, state.mode])

  const chooseConfidence = useCallback((confidence: Confidence) => {
    setState((current) => setEssentialConfidence(current, scene.id, confidence))
    setLiveMessage('Confianza registrada. Puedes continuar.')
  }, [scene.id])

  const setMode = useCallback((mode: EssentialMode) => {
    setState((current) => setEssentialMode(current, mode))
    setClassroomBeat(0)
    setLiveMessage(`Modo ${mode === 'classroom' ? 'aula' : 'individual'} activado.`)
  }, [])

  useEffect(() => {
    if (route.view === 'cover') {
      document.title = 'IA · 20 conceptos esenciales — AECODE'
      setLiveMessage('Apertura del recorrido.')
      return
    }
    if (route.view === 'results') {
      document.title = 'Resultados — IA · 20 conceptos esenciales'
      setLiveMessage('Diagnóstico y ficha de piloto AEC.')
      return
    }
    document.title = `${String(scene.number).padStart(2, '0')} · ${scene.card.concept} — IA Esencial · AECODE`
    setState((current) => rememberEssentialScene(current, scene.number))
    setClassroomBeat(0)
    setLiveMessage(`Concepto ${scene.number} de 20: ${scene.card.concept}`)
  }, [hash, route.view, scene.card.concept, scene.number])

  useEffect(() => {
    selectedRef.current = selectedId
  }, [scene.id, selectedId])

  useEffect(() => {
    const onFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFullscreen)
    return () => document.removeEventListener('fullscreenchange', onFullscreen)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
      const target = event.target
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement) return
      if (event.key === 'Escape') {
        if (indexOpen) {
          closeIndex()
          event.preventDefault()
        }
        return
      }
      if (indexOpen || route.view !== 'scene') return
      if (event.key >= '1' && event.key <= '4') {
        choose(scene.card.options[Number(event.key) - 1].id)
        event.preventDefault()
      } else if (event.key === 'Enter') {
        if (state.mode === 'individual' && !revealed) reveal()
        else advanceFlow()
        event.preventDefault()
      } else if (event.key === 'ArrowRight') {
        advanceFlow()
        event.preventDefault()
      } else if (event.key === 'ArrowLeft') {
        navigateTo(scene.number - 1)
        event.preventDefault()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [advanceFlow, choose, closeIndex, indexOpen, reveal, revealed, route.view, scene.card.options, scene.number, state.mode])

  const reset = () => {
    if (!window.confirm('¿Reiniciar respuestas, checkpoints y ficha del piloto?')) return
    setState(resetEssentialState())
    setClassroomBeat(0)
    setLiveMessage('Progreso reiniciado.')
    navigate('/ia/esenciales')
  }

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      setLiveMessage('El navegador no permitió activar pantalla completa.')
    }
  }

  const onTouchStart = (event: TouchEvent<HTMLElement>) => {
    if (route.view !== 'scene') return
    const touch = event.changedTouches[0]
    touchStart.current = { x: touch.clientX, y: touch.clientY }
  }

  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (route.view !== 'scene') return
    const start = touchStart.current
    touchStart.current = null
    if (!start) return
    const touch = event.changedTouches[0]
    const deltaX = touch.clientX - start.x
    const deltaY = touch.clientY - start.y
    if (Math.abs(deltaX) < 56 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.25) return
    if (deltaX > 0) navigateTo(scene.number - 1)
    else advanceFlow()
  }

  const individualReady = revealed && Boolean(progress?.confidence) && (!scene.checkpoint || Boolean(progress?.checkpointComplete))
  const classroomReady = classroomBeat === 0 ? Boolean(selectedId) : true
  const nextLabel = state.mode === 'classroom'
    ? classroomBeat === 0 ? 'Revelar respuesta' : classroomBeat === 1 ? 'Mostrar transferencia' : classroomBeat === 2 && scene.checkpoint ? 'Abrir checkpoint' : scene.number === 20 ? 'Ver resultados' : 'Siguiente concepto'
    : scene.number === 20 ? 'Ver resultados' : 'Siguiente'

  return (
    <div
      className="essential20-app"
      data-mode={route.view === 'scene' ? state.mode : 'individual'}
      data-view={route.view}
      data-beat={route.view === 'scene' && state.mode === 'classroom' ? classroomBeat : undefined}
      data-checkpoint={route.view === 'scene' && scene.checkpoint || undefined}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <a className="e20-skip-link" href="#essential20-main">Saltar al contenido</a>
      <header className="e20-header">
        <button className="e20-brand" type="button" onClick={() => navigate('/ia/esenciales')} aria-label="Ir a la apertura">
          <BrandMark />
          <span><strong>AECODE</strong><small>IA · 20 esenciales</small></span>
        </button>

        <div className="e20-act-indicator" aria-label={route.view === 'scene' ? `Acto ${scene.act} de 4` : 'Recorrido de cuatro actos'}>
          <span>{route.view === 'results' ? 'Diagnóstico' : route.view === 'cover' ? '30 minutos' : `Acto ${scene.act}`}</span>
          <strong>{route.view === 'results' ? 'Evidencia' : route.view === 'cover' ? '20 conceptos' : scene.actMeta.shortTitle}</strong>
        </div>

        <nav className="e20-tools" aria-label="Controles del deck">
          {route.view === 'scene' && (
            <div className="e20-mode-switch" role="group" aria-label="Modo de uso">
              <button type="button" aria-pressed={state.mode === 'individual'} data-active={state.mode === 'individual' || undefined} onClick={() => setMode('individual')}>Individual</button>
              <button type="button" aria-pressed={state.mode === 'classroom'} data-active={state.mode === 'classroom' || undefined} onClick={() => setMode('classroom')}>Aula</button>
            </div>
          )}
          <button
            ref={indexTriggerRef}
            className="e20-icon-button"
            type="button"
            onClick={() => setIndexOpen(true)}
            aria-label="Abrir índice"
            aria-expanded={indexOpen}
            aria-controls="e20-index-dialog"
          >
            <Icon name="index" />
          </button>
          <button className="e20-icon-button" type="button" onClick={toggleFullscreen} aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Activar pantalla completa'}>
            <Icon name="fullscreen" />
          </button>
          <button className="e20-icon-button" type="button" onClick={reset} aria-label="Reiniciar progreso">
            <Icon name="reset" />
          </button>
        </nav>
      </header>

      <div className="e20-progress" aria-label={`${answeredCount} de 20 conceptos revelados`}>
        <span style={{ width: `${(answeredCount / 20) * 100}%` }} />
      </div>

      {route.view === 'cover' && (
        <CoverView
          state={state}
          onStart={(mode) => {
            setMode(mode)
            navigateTo(state.lastScene > 1 ? state.lastScene : 1)
          }}
          onResults={() => navigate('/ia/esenciales/resultados')}
        />
      )}

      {route.view === 'results' && (
        <ResultsView
          state={state}
          setState={setState}
          onReviewWeak={navigateTo}
          onMap={() => navigate('/ia/esenciales')}
        />
      )}

      {route.view === 'scene' && state.mode === 'individual' && (
        <main id="essential20-main" className="e20-main e20-individual-main">
          <section className="e20-editorial" aria-labelledby="e20-concept-title">
            <div className="e20-scene-meta">
              <span>{String(scene.number).padStart(2, '0')} / 20</span>
              <span>{scene.card.level}</span>
              {scene.checkpoint && <strong>Checkpoint · Acto {scene.act}</strong>}
            </div>
            <p className="e20-kicker">{scene.actMeta.title}</p>
            <h1 id="e20-concept-title">{scene.card.concept}</h1>
            <p className="e20-thesis">{scene.thesis}</p>
            <EssentialVisual scene={scene} compact={revealed} />
          </section>

          <section className="e20-question-panel" aria-labelledby="e20-question-title" data-revealed={revealed || undefined}>
            {!revealed ? (
              <>
                <header>
                  <span>Comprueba tu criterio</span>
                  <h2 id="e20-question-title">{scene.card.question}</h2>
                  <p>Selecciona con 1–4. ArrowRight y swipe respetan el revelado.</p>
                </header>
                <div className="e20-options" role="group" aria-label="Alternativas">
                  {scene.card.options.map((option, index) => (
                    <button
                      type="button"
                      className="e20-option"
                      key={option.id}
                      aria-pressed={selectedId === option.id}
                      data-selected={selectedId === option.id || undefined}
                      onClick={() => choose(option.id)}
                    >
                      <span>{index + 1}</span>
                      <strong>{option.label}</strong>
                      <small>{option.id.toUpperCase()}</small>
                    </button>
                  ))}
                </div>
                <div className="e20-reveal-row">
                  <span>{selectedOption ? `Elegiste ${selectedOption.id.toUpperCase()}` : 'Elige una alternativa para continuar'}</span>
                  <button className="e20-primary-button e20-reveal-button" type="button" disabled={!selectedId} onClick={reveal}>
                    Revelar respuesta <kbd>Enter</kbd>
                  </button>
                </div>
              </>
            ) : (
              <div className="e20-analysis e20-analysis-compact" aria-label="Análisis de la respuesta">
                <div className="e20-result" data-correct={isCorrect || undefined}>
                  <span>{isCorrect ? 'Correcto' : 'Ajusta el criterio'}</span>
                  <strong>{correctOption.id.toUpperCase()} · {correctOption.label}</strong>
                  <p>{scene.card.analysis.definition}</p>
                </div>
                <div className="e20-analysis-grid">
                  <article data-tone={isCorrect ? 'success' : 'error'}>
                    <span>{isCorrect ? 'Por qué funciona' : `Por qué ${selectedId?.toUpperCase()} distrae`}</span>
                    <p>{distractorAnalysis}</p>
                  </article>
                  <article><span>Transferencia AEC</span><p>{scene.card.aecExample}</p></article>
                  <article className="e20-memory-rule"><span>Regla mental</span><p>{scene.card.memoryRule}</p></article>
                  <article className="e20-source"><span>Fuente</span><p>{scene.card.source}</p></article>
                </div>
                <div className="e20-confidence">
                  <div><span>Declara tu confianza</span><p>Mejora el siguiente repaso.</p></div>
                  <div role="group" aria-label="Nivel de confianza">
                    {CONFIDENCE_OPTIONS.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={progress?.confidence === option.id}
                        data-active={progress?.confidence === option.id || undefined}
                        onClick={() => chooseConfidence(option.id)}
                      >
                        <strong>{option.label}</strong><small>{option.helper}</small>
                      </button>
                    ))}
                  </div>
                </div>
                {scene.checkpoint && (
                  <CheckpointPanel
                    scene={scene}
                    complete={Boolean(progress?.checkpointComplete)}
                    onComplete={completeCheckpoint}
                  />
                )}
              </div>
            )}
          </section>
        </main>
      )}

      {route.view === 'scene' && state.mode === 'classroom' && (
        <main id="essential20-main" className="e20-classroom-stage">
          {classroomBeat === 0 && (
            <section className="e20-classroom-question" aria-labelledby="e20-classroom-question-title">
              <div className="e20-scene-meta">
                <span>{String(scene.number).padStart(2, '0')} / 20</span>
                <span>Pregunta para el aula</span>
                {scene.checkpoint && <strong>Checkpoint · Acto {scene.act}</strong>}
              </div>
              <h1 id="e20-classroom-question-title">{scene.card.question}</h1>
              <div className="e20-classroom-options" role="group" aria-label="Votación del aula">
                {scene.card.options.map((option, index) => (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={selectedId === option.id}
                    data-selected={selectedId === option.id || undefined}
                    onClick={() => choose(option.id)}
                  >
                    <span>{index + 1}</span><strong>{option.label}</strong>
                  </button>
                ))}
              </div>
              <p>1–4 vota · Enter revela · ArrowRight no salta pasos</p>
            </section>
          )}

          {classroomBeat === 1 && (
            <section className="e20-classroom-answer" aria-labelledby="e20-classroom-answer-title">
              <div className="e20-classroom-verdict" data-correct={isCorrect || undefined}>
                <span>{isCorrect ? 'Respuesta correcta' : 'La decisión necesita ajuste'}</span>
                <h1 id="e20-classroom-answer-title">{scene.card.concept}</h1>
                <strong>{correctOption.id.toUpperCase()} · {correctOption.label}</strong>
                <p>{scene.card.analysis.definition}</p>
              </div>
              <div>
                <p className="e20-thesis">{scene.thesis}</p>
                <EssentialVisual scene={scene} compact />
              </div>
            </section>
          )}

          {classroomBeat === 2 && (
            <section className="e20-classroom-transfer" aria-labelledby="e20-classroom-transfer-title">
              <header>
                <span>Transferencia AEC</span>
                <h1 id="e20-classroom-transfer-title">{scene.card.aecExample}</h1>
              </header>
              <div>
                <article><span>Regla mental</span><strong>{scene.card.memoryRule}</strong></article>
                <article><span>Fuente / evidencia</span><strong>{scene.card.source}</strong></article>
                <article><span>Contraste</span><strong>{scene.contrast}</strong></article>
              </div>
            </section>
          )}

          {classroomBeat === 3 && scene.checkpoint && (
            <CheckpointPanel
              scene={scene}
              classroom
              complete={Boolean(progress?.checkpointComplete)}
              onComplete={completeCheckpoint}
            />
          )}
        </main>
      )}

      {route.view === 'scene' && (
        <footer className="e20-footer">
          <button className="e20-nav-button" type="button" disabled={scene.number === 1} onClick={() => navigateTo(scene.number - 1)}>
            <Icon name="previous" /> <span>Anterior</span>
          </button>
          <button className="e20-count" type="button" onClick={() => setIndexOpen(true)} aria-label="Abrir índice del recorrido">
            <span>{state.mode === 'classroom' ? `Beat ${classroomBeat + 1}` : 'Progreso'}</span><strong>{answeredCount} / 20</strong>
          </button>
          <button
            className="e20-primary-button e20-next-button"
            type="button"
            disabled={state.mode === 'individual' ? !individualReady : !classroomReady}
            onClick={advanceFlow}
          >
            <span>{nextLabel}</span> <Icon name="next" />
          </button>
        </footer>
      )}

      <p className="e20-live" aria-live="polite" aria-atomic="true">{liveMessage}</p>
      {indexOpen && <ActIndex current={route.view === 'scene' ? scene.number : undefined} state={state} onClose={closeIndex} />}
    </div>
  )
}
