import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { TouchEvent } from 'react'
import type { Confidence, FlashcardOption } from '../flashcards/types'
import { ESSENTIAL_ACTS, ESSENTIAL_SCENES, essentialScene } from './data'
import { EssentialVisual } from './EssentialVisual'
import {
  completeEssentialDeck,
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

const CONFIDENCE_OPTIONS: readonly { id: Confidence; label: string; helper: string }[] = [
  { id: 'sure', label: 'Lo tenía claro', helper: 'Puedo explicarlo.' },
  { id: 'doubt', label: 'Dudé', helper: 'Necesito practicarlo.' },
  { id: 'unknown', label: 'Era nuevo', helper: 'Quiero revisarlo.' },
]

function slideFromHash(hash: string): number {
  const match = hash.match(/^#\/ia\/esenciales\/(\d+)(?:[/?#]|$)/)
  const number = match ? Number(match[1]) : 1
  return Number.isFinite(number) ? Math.max(1, Math.min(20, number)) : 1
}

function navigateTo(number: number): void {
  location.hash = `/ia/esenciales/${Math.max(1, Math.min(20, number))}`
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
  current: number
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
          {ESSENTIAL_ACTS.map((act) => {
            const scenes = ESSENTIAL_SCENES.filter((scene) => scene.act === act.number)
            return (
              <section key={act.id} aria-labelledby={`act-${act.number}-title`}>
                <div className="e20-index-act-heading">
                  <span>Acto {act.number}</span>
                  <div>
                    <h3 id={`act-${act.number}-title`}>{act.title}</h3>
                    <p>{act.promise}</p>
                  </div>
                </div>
                <ol>
                  {scenes.map((scene) => {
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
                          <small>{scene.checkpoint ? 'Checkpoint' : progress?.revealed ? 'Revisado' : 'Pendiente'}</small>
                        </button>
                      </li>
                    )
                  })}
                </ol>
              </section>
            )
          })}
        </div>
      </aside>
    </div>
  )
}

export default function Essential20Deck({ hash }: { hash: string }) {
  const sceneNumber = slideFromHash(hash)
  const scene = essentialScene(sceneNumber)
  const [state, setState] = useState<EssentialState>(() => loadEssentialState())
  const [indexOpen, setIndexOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(Boolean(document.fullscreenElement))
  const [liveMessage, setLiveMessage] = useState(`Concepto ${scene.number}: ${scene.card.concept}`)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const indexTriggerRef = useRef<HTMLButtonElement>(null)
  const progress = state.scenes[scene.id]
  const selectedId = progress?.selectedId
  const revealed = Boolean(progress?.revealed)
  const answeredCount = useMemo(
    () => ESSENTIAL_SCENES.filter((item) => state.scenes[item.id]?.revealed).length,
    [state.scenes],
  )
  const correctOption = scene.card.options.find((option) => option.id === scene.card.correctId)!
  const selectedOption = scene.card.options.find((option) => option.id === selectedId)
  const isCorrect = selectedId === scene.card.correctId

  const go = useCallback((number: number) => {
    if (number < 1 || number > 20) return
    navigateTo(number)
  }, [])

  const closeIndex = useCallback(() => {
    setIndexOpen(false)
    requestAnimationFrame(() => indexTriggerRef.current?.focus())
  }, [])

  const choose = useCallback((id: FlashcardOption['id']) => {
    if (revealed) return
    setState((current) => selectEssentialAnswer(current, scene.id, id))
    const option = scene.card.options.find((item) => item.id === id)
    setLiveMessage(`Alternativa ${id.toUpperCase()} seleccionada: ${option?.label ?? ''}. Presiona Enter para revelar.`)
  }, [revealed, scene.card.options, scene.id])

  const reveal = useCallback(() => {
    if (!selectedId || revealed) return
    setState((current) => revealEssentialAnswer(current, scene.id))
    setLiveMessage(isCorrect ? 'Respuesta correcta revelada.' : `Respuesta incorrecta. La correcta es ${scene.card.correctId.toUpperCase()}.`)
  }, [isCorrect, revealed, scene.card.correctId, scene.id, selectedId])

  const chooseConfidence = useCallback((confidence: Confidence) => {
    setState((current) => setEssentialConfidence(current, scene.id, confidence))
    setLiveMessage('Confianza registrada. Puedes continuar.')
  }, [scene.id])

  const advance = useCallback(() => {
    if (!revealed || !progress?.confidence) return
    if (scene.number === 20) {
      setState((current) => completeEssentialDeck(current))
      setIndexOpen(true)
      setLiveMessage('Recorrido completado. El índice muestra tu progreso.')
      return
    }
    go(scene.number + 1)
  }, [go, progress?.confidence, revealed, scene.number])

  useEffect(() => {
    if (hash === '#/ia/esenciales' || hash === '#/ia/esenciales/') {
      location.hash = '/ia/esenciales/1'
      return
    }
    document.title = `${String(scene.number).padStart(2, '0')} · ${scene.card.concept} — IA Esencial · AECODE`
    setState((current) => rememberEssentialScene(current, scene.number))
    setLiveMessage(`Concepto ${scene.number} de 20: ${scene.card.concept}`)
  }, [hash, scene.card.concept, scene.number])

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
      if (indexOpen) return
      if (event.key >= '1' && event.key <= '4') {
        choose(scene.card.options[Number(event.key) - 1].id)
        event.preventDefault()
      } else if (event.key === 'Enter') {
        if (!revealed) reveal()
        else advance()
        event.preventDefault()
      } else if (event.key === 'ArrowLeft') {
        go(scene.number - 1)
        event.preventDefault()
      } else if (event.key === 'ArrowRight') {
        go(scene.number + 1)
        event.preventDefault()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [advance, choose, closeIndex, go, indexOpen, reveal, revealed, scene.card.options, scene.number])

  const setMode = (mode: EssentialMode) => {
    setState((current) => setEssentialMode(current, mode))
    setLiveMessage(`Modo ${mode === 'classroom' ? 'aula' : 'individual'} activado.`)
  }

  const reset = () => {
    if (!window.confirm('¿Reiniciar respuestas y confianza de los 20 conceptos?')) return
    setState(resetEssentialState())
    setLiveMessage('Progreso reiniciado.')
    navigateTo(1)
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
    const touch = event.changedTouches[0]
    touchStart.current = { x: touch.clientX, y: touch.clientY }
  }

  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const start = touchStart.current
    touchStart.current = null
    if (!start) return
    const touch = event.changedTouches[0]
    const deltaX = touch.clientX - start.x
    const deltaY = touch.clientY - start.y
    if (Math.abs(deltaX) < 56 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.25) return
    go(scene.number + (deltaX < 0 ? 1 : -1))
  }

  const distractorAnalysis = selectedId && selectedId !== scene.card.correctId
    ? scene.card.analysis.distractors[selectedId]
    : scene.card.analysis.whyCorrect

  return (
    <div
      className="essential20-app"
      data-mode={state.mode}
      data-checkpoint={scene.checkpoint || undefined}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <a className="e20-skip-link" href="#essential20-main">Saltar al concepto</a>
      <header className="e20-header">
        <button className="e20-brand" type="button" onClick={() => navigateTo(1)} aria-label="Ir al primer concepto">
          <BrandMark />
          <span><strong>AECODE</strong><small>IA · 20 esenciales</small></span>
        </button>

        <div className="e20-act-indicator" aria-label={`Acto ${scene.act} de 4`}>
          <span>Acto {scene.act}</span>
          <strong>{scene.actMeta.shortTitle}</strong>
        </div>

        <nav className="e20-tools" aria-label="Controles del deck">
          <div className="e20-mode-switch" role="group" aria-label="Modo de uso">
            <button type="button" aria-pressed={state.mode === 'individual'} data-active={state.mode === 'individual' || undefined} onClick={() => setMode('individual')}>Individual</button>
            <button type="button" aria-pressed={state.mode === 'classroom'} data-active={state.mode === 'classroom' || undefined} onClick={() => setMode('classroom')}>Aula</button>
          </div>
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

      <main id="essential20-main" className="e20-main">
        <section className="e20-editorial" aria-labelledby="e20-concept-title">
          <div className="e20-scene-meta">
            <span>{String(scene.number).padStart(2, '0')} / 20</span>
            <span>{scene.card.level}</span>
            {scene.checkpoint && <strong>Checkpoint · Acto {scene.act}</strong>}
          </div>
          <p className="e20-kicker">{scene.actMeta.title}</p>
          <h1 id="e20-concept-title">{scene.card.concept}</h1>
          <p className="e20-thesis">{scene.thesis}</p>
          <EssentialVisual scene={scene} />
        </section>

        <section className="e20-question-panel" aria-labelledby="e20-question-title" data-revealed={revealed || undefined}>
          <header>
            <span>{state.mode === 'classroom' ? 'Pregunta para el aula' : 'Comprueba tu criterio'}</span>
            <h2 id="e20-question-title">{scene.card.question}</h2>
            <p>Selecciona con 1–4. La respuesta se revela sólo cuando tú lo decides.</p>
          </header>

          <div className="e20-options" role="group" aria-label="Alternativas">
            {scene.card.options.map((option, index) => {
              const selected = selectedId === option.id
              const correct = revealed && option.id === scene.card.correctId
              const incorrect = revealed && selected && option.id !== scene.card.correctId
              return (
                <button
                  type="button"
                  className="e20-option"
                  key={option.id}
                  aria-pressed={selected}
                  data-selected={selected || undefined}
                  data-correct={correct || undefined}
                  data-incorrect={incorrect || undefined}
                  disabled={revealed}
                  onClick={() => choose(option.id)}
                >
                  <span>{index + 1}</span>
                  <strong>{option.label}</strong>
                  <small>{option.id.toUpperCase()}</small>
                </button>
              )
            })}
          </div>

          {!revealed ? (
            <div className="e20-reveal-row">
              <span>{selectedOption ? `Elegiste ${selectedOption.id.toUpperCase()}` : 'Elige una alternativa para continuar'}</span>
              <button className="e20-primary-button e20-reveal-button" type="button" disabled={!selectedId} onClick={reveal}>
                Revelar respuesta <kbd>Enter</kbd>
              </button>
            </div>
          ) : (
            <div className="e20-analysis" aria-label="Análisis de la respuesta">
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
                <article>
                  <span>Transferencia AEC</span>
                  <p>{scene.card.aecExample}</p>
                </article>
                <article className="e20-memory-rule">
                  <span>Regla mental</span>
                  <p>{scene.card.memoryRule}</p>
                </article>
              </div>

              <div className="e20-confidence">
                <div>
                  <span>Declara tu confianza</span>
                  <p>No evalúa ego; mejora el siguiente repaso.</p>
                </div>
                <div role="group" aria-label="Nivel de confianza">
                  {CONFIDENCE_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={progress?.confidence === option.id}
                      data-active={progress?.confidence === option.id || undefined}
                      onClick={() => chooseConfidence(option.id)}
                    >
                      <strong>{option.label}</strong>
                      <small>{option.helper}</small>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="e20-footer">
        <button className="e20-nav-button" type="button" disabled={scene.number === 1} onClick={() => go(scene.number - 1)}>
          <Icon name="previous" /> <span>Anterior</span>
        </button>
        <button className="e20-count" type="button" onClick={() => setIndexOpen(true)} aria-label="Abrir índice del recorrido">
          <span>Progreso</span><strong>{answeredCount} / 20</strong>
        </button>
        <button
          className="e20-primary-button e20-next-button"
          type="button"
          disabled={!revealed || !progress?.confidence}
          onClick={advance}
        >
          <span>{scene.number === 20 ? 'Cerrar recorrido' : 'Siguiente'}</span> <Icon name="next" />
        </button>
      </footer>

      <p className="e20-live" aria-live="polite" aria-atomic="true">{liveMessage}</p>
      {indexOpen && <ActIndex current={scene.number} state={state} onClose={closeIndex} />}
    </div>
  )
}
