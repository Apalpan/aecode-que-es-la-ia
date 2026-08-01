import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { TouchEvent } from 'react'
import type { ReactNode } from 'react'
import type { Confidence, FlashcardOption, Level } from '../flashcards/types'
import { AecodeBrand } from './AecodeBrand'
import { ESSENTIAL_ACTS, ESSENTIAL_SCENES, essentialScene } from './data'
import { EssentialVisual } from './EssentialVisual'
import {
  loadEssentialState,
  rememberEssentialScene,
  resetEssentialScene,
  revealEssentialAnswer,
  selectEssentialAnswer,
  setEssentialConfidence,
} from './session'
import type { EssentialState } from './types'
import './essential20.css'
import './presentation.css'

const MotionPreview = lazy(() => import('./Essential20MotionPreview').then((module) => ({
  default: module.Essential20MotionPreview,
})))

const THEME_STORAGE_KEY = 'aecode.ia.essentials.theme'
const LEVEL_LABEL: Record<Level, string> = {
  basico: 'Básico',
  intermedio: 'Intermedio',
  avanzado: 'Avanzado',
  experto: 'Experto',
}

const CONFIDENCE_OPTIONS: readonly { id: Confidence; label: string; helper: string }[] = [
  { id: 'sure', label: 'Lo explicaría', helper: 'Puedo enseñarlo.' },
  { id: 'doubt', label: 'Aún dudo', helper: 'Necesito otro caso.' },
  { id: 'unknown', label: 'Era nuevo', helper: 'Quiero repasarlo.' },
]

const PHOTO_BY_SCENE: Readonly<Record<string, { src: string; alt: string; caption: string }>> = {
  'esencial-08': {
    src: 'computer-vision-site.webp',
    alt: 'Profesional AEC registrando evidencia visual de una obra con una tableta.',
    caption: 'Computer Vision · evidencia visual de obra',
  },
  'esencial-12': {
    src: 'rag-evidence-desk.webp',
    alt: 'Coordinador BIM contrastando una consulta con planos, especificaciones y evidencia documental.',
    caption: 'RAG · recuperar antes de responder',
  },
  'esencial-17': {
    src: 'human-review-decision.webp',
    alt: 'Profesional revisando una recomendación técnica antes de tomar una decisión de proyecto.',
    caption: 'Human-in-the-Loop · la decisión crítica escala',
  },
}

type IconName = 'play' | 'index' | 'theme' | 'fullscreen' | 'reset' | 'close' | 'previous' | 'next' | 'hint' | 'discard'

function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    play: <><circle cx="12" cy="12" r="9" /><path d="m10 8 6 4-6 4Z" /></>,
    index: <><path d="M7 6h14M7 12h14M7 18h14" /><circle cx="3" cy="6" r="1" /><circle cx="3" cy="12" r="1" /><circle cx="3" cy="18" r="1" /></>,
    theme: <><circle cx="12" cy="12" r="8" /><path d="M12 4a8 8 0 0 0 0 16V4Z" /></>,
    fullscreen: <><path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5" /></>,
    reset: <><path d="M4 7V3m0 0h4M4 3l3 3a8 8 0 1 1-2 8" /></>,
    close: <path d="M5 5l14 14M19 5L5 19" />,
    previous: <path d="m15 5-7 7 7 7" />,
    next: <path d="m9 5 7 7-7 7" />,
    hint: <><path d="M9 18h6M10 22h4" /><path d="M8.2 14.8A7 7 0 1 1 15.8 14.8C14.5 15.7 14 16.4 14 18h-4c0-1.6-.5-2.3-1.8-3.2Z" /></>,
    discard: <><path d="M5 12h14" /><path d="m8 9-3 3 3 3" /></>,
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>
}

function sceneNumberFromHash(hash: string): number {
  const match = hash.split('?')[0].match(/^#\/ia\/esenciales\/(\d+)$/)
  const value = match ? Number(match[1]) : 1
  return Number.isFinite(value) ? Math.max(1, Math.min(20, value)) : 1
}

function navigateTo(number: number): void {
  location.hash = `/ia/esenciales/${Math.max(1, Math.min(20, number))}`
}

function PresentationIndex({
  current,
  state,
  onClose,
}: {
  current: number
  state: EssentialState
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const dialog = dialogRef.current
    if (!dialog) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const focusable = [...dialog.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')]
        .filter((element) => element.getClientRects().length > 0)
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    dialog.addEventListener('keydown', onKeyDown)
    return () => dialog.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <div className="fp-scrim" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <div ref={dialogRef} className="fp-index" role="dialog" aria-modal="true" aria-labelledby="fp-index-title">
        <header>
          <div>
            <span>Índice de la presentación</span>
            <h2 id="fp-index-title">20 conceptos esenciales</h2>
          </div>
          <button ref={closeRef} className="fp-icon-button" type="button" onClick={onClose} aria-label="Cerrar índice">
            <Icon name="close" />
          </button>
        </header>
        <div className="fp-index-grid">
          {ESSENTIAL_ACTS.map((act) => (
            <section key={act.id}>
              <div className="fp-index-heading">
                <span>{String(act.number).padStart(2, '0')}</span>
                <div><h3>{act.shortTitle}</h3><p>{act.promise}</p></div>
              </div>
              <ol>
                {ESSENTIAL_SCENES.filter((item) => item.act === act.number).map((item) => {
                  const complete = Boolean(state.scenes[item.id]?.revealed)
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        data-current={item.number === current || undefined}
                        data-complete={complete || undefined}
                        aria-current={item.number === current ? 'step' : undefined}
                        onClick={() => {
                          onClose()
                          navigateTo(item.number)
                        }}
                      >
                        <span>{String(item.number).padStart(2, '0')}</span>
                        <strong>{item.card.concept}</strong>
                        <small>{complete ? 'Visto' : LEVEL_LABEL[item.card.level]}</small>
                      </button>
                    </li>
                  )
                })}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function FlashcardPresentation({ hash }: { hash: string }) {
  const sceneNumber = sceneNumberFromHash(hash)
  const scene = essentialScene(sceneNumber)
  const [state, setState] = useState<EssentialState>(() => loadEssentialState())
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light'
    } catch {
      return 'light'
    }
  })
  const [hintOpen, setHintOpen] = useState(false)
  const [eliminatedId, setEliminatedId] = useState<FlashcardOption['id']>()
  const [indexOpen, setIndexOpen] = useState(false)
  const [motionOpen, setMotionOpen] = useState(false)
  const [liveMessage, setLiveMessage] = useState('Flashcard 1 de 20')
  const [isFullscreen, setIsFullscreen] = useState(Boolean(document.fullscreenElement))
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const indexTriggerRef = useRef<HTMLButtonElement>(null)
  const motionTriggerRef = useRef<HTMLButtonElement>(null)

  const progress = state.scenes[scene.id]
  const selectedId = progress?.selectedId
  const revealed = Boolean(progress?.revealed)
  const correctOption = scene.card.options.find((option) => option.id === scene.card.correctId)!
  const selectedOption = scene.card.options.find((option) => option.id === selectedId)
  const isCorrect = selectedId === scene.card.correctId
  const image = PHOTO_BY_SCENE[scene.id]
  const completedCount = useMemo(
    () => ESSENTIAL_SCENES.filter((item) => state.scenes[item.id]?.revealed).length,
    [state.scenes],
  )

  const closeIndex = useCallback(() => {
    setIndexOpen(false)
    requestAnimationFrame(() => indexTriggerRef.current?.focus())
  }, [])

  const closeMotion = useCallback(() => {
    setMotionOpen(false)
    window.setTimeout(() => motionTriggerRef.current?.focus(), 0)
  }, [])

  const choose = useCallback((id: FlashcardOption['id']) => {
    if (revealed || eliminatedId === id) return
    setState((current) => selectEssentialAnswer(current, scene.id, id))
    const option = scene.card.options.find((item) => item.id === id)
    setLiveMessage(`Alternativa ${id.toUpperCase()} seleccionada: ${option?.label ?? ''}`)
  }, [eliminatedId, revealed, scene.card.options, scene.id])

  const reveal = useCallback(() => {
    if (!selectedId || revealed) return
    setState((current) => revealEssentialAnswer(current, scene.id))
    setHintOpen(false)
    setLiveMessage(selectedId === scene.card.correctId
      ? 'Respuesta correcta. Se muestra el análisis.'
      : `Respuesta incorrecta. La alternativa correcta es ${scene.card.correctId.toUpperCase()}.`)
  }, [revealed, scene.card.correctId, scene.id, selectedId])

  const next = useCallback(() => {
    if (!revealed) {
      reveal()
      return
    }
    if (scene.number < 20) navigateTo(scene.number + 1)
    else setIndexOpen(true)
  }, [reveal, revealed, scene.number])

  const previous = useCallback(() => {
    if (scene.number > 1) navigateTo(scene.number - 1)
  }, [scene.number])

  const discard = useCallback(() => {
    if (revealed || eliminatedId) return
    const distractor = scene.card.options.find((option) => option.id !== scene.card.correctId && option.id !== selectedId)
    if (!distractor) return
    setEliminatedId(distractor.id)
    setLiveMessage(`Alternativa ${distractor.id.toUpperCase()} descartada. La respuesta no fue revelada.`)
  }, [eliminatedId, revealed, scene.card.correctId, scene.card.options, selectedId])

  const resetCurrent = useCallback(() => {
    if (!progress) return
    setState((current) => resetEssentialScene(current, scene.id))
    setHintOpen(false)
    setEliminatedId(undefined)
    setLiveMessage(`Flashcard ${scene.number} reiniciada.`)
  }, [progress, scene.id, scene.number])

  const toggleTheme = useCallback(() => {
    setTheme((current) => current === 'light' ? 'dark' : 'light')
  }, [])

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      setLiveMessage('El navegador no permitió activar pantalla completa.')
    }
  }, [])

  useEffect(() => {
    document.title = `${String(scene.number).padStart(2, '0')} · ${scene.card.concept} — AECODE`
    setState((current) => rememberEssentialScene(current, scene.number))
    setHintOpen(false)
    setEliminatedId(undefined)
    setLiveMessage(`Flashcard ${scene.number} de 20: ${scene.card.concept}`)
  }, [scene.card.concept, scene.id, scene.number])

  useEffect(() => {
    document.documentElement.dataset.e20Theme = theme
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0E1121' : '#F7F4EE')
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // El modo elegido sigue disponible en memoria.
    }
    return () => {
      delete document.documentElement.dataset.e20Theme
    }
  }, [theme])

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
        if (indexOpen) closeIndex()
        if (motionOpen) closeMotion()
        return
      }
      if (indexOpen || motionOpen) return
      if (event.key >= '1' && event.key <= '4') {
        choose(scene.card.options[Number(event.key) - 1].id)
        event.preventDefault()
      } else if (event.key === 'Enter' || event.key === ' ') {
        next()
        event.preventDefault()
      } else if (event.key === 'ArrowLeft') {
        previous()
        event.preventDefault()
      } else if (event.key === 'ArrowRight') {
        next()
        event.preventDefault()
      } else if (event.key.toLowerCase() === 'h') {
        setHintOpen((current) => !current)
        event.preventDefault()
      } else if (event.key.toLowerCase() === 'x') {
        discard()
        event.preventDefault()
      } else if (event.key.toLowerCase() === 'i') {
        setIndexOpen(true)
        event.preventDefault()
      } else if (event.key.toLowerCase() === 't') {
        toggleTheme()
        event.preventDefault()
      } else if (event.key.toLowerCase() === 'f') {
        void toggleFullscreen()
        event.preventDefault()
      } else if (event.key.toLowerCase() === 'r') {
        resetCurrent()
        event.preventDefault()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [choose, closeIndex, closeMotion, discard, indexOpen, motionOpen, next, previous, resetCurrent, scene.card.options, toggleFullscreen, toggleTheme])

  const onTouchStart = (event: TouchEvent<HTMLElement>) => {
    const touch = event.touches[0]
    touchStart.current = { x: touch.clientX, y: touch.clientY }
  }

  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (!touchStart.current) return
    const touch = event.changedTouches[0]
    const dx = touch.clientX - touchStart.current.x
    const dy = touch.clientY - touchStart.current.y
    touchStart.current = null
    if (Math.abs(dx) < 72 || Math.abs(dx) < Math.abs(dy) * 1.4) return
    if (dx < 0) next()
    else previous()
  }

  return (
    <div className="essential20-app flash-presentation" data-theme={theme}>
      <a className="e20-skip-link" href="#flashcard-stage">Ir a la flashcard</a>
      <div className="fp-live" aria-live="polite" aria-atomic="true">{liveMessage}</div>

      <header className="fp-header">
        <AecodeBrand theme={theme} className="fp-logo" />
        <nav className="fp-toolbar" aria-label="Controles de presentación">
          <button ref={motionTriggerRef} className="fp-icon-button" type="button" onClick={() => setMotionOpen(true)} aria-label="Ver apertura animada" title="Apertura Remotion">
            <Icon name="play" />
          </button>
          <button ref={indexTriggerRef} className="fp-icon-button" type="button" onClick={() => setIndexOpen(true)} aria-label="Abrir índice" title="Índice · I">
            <Icon name="index" />
          </button>
          <button className="fp-icon-button" type="button" onClick={toggleTheme} aria-label={`Cambiar a modo ${theme === 'light' ? 'oscuro' : 'claro'}`} title="Cambiar tema · T">
            <Icon name="theme" />
          </button>
          <button className="fp-icon-button" type="button" onClick={() => void toggleFullscreen()} aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Activar pantalla completa'} title="Pantalla completa · F">
            <Icon name="fullscreen" />
          </button>
          <button className="fp-icon-button" type="button" onClick={resetCurrent} disabled={!progress} aria-label="Reiniciar flashcard actual" title="Reiniciar tarjeta · R">
            <Icon name="reset" />
          </button>
        </nav>
      </header>

      <main id="flashcard-stage" className="fp-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <article className="fp-card" data-revealed={revealed || undefined} aria-labelledby="fp-concept-title">
          <div className="fp-card-rotator">
            <section className="fp-face fp-front" aria-hidden={revealed}>
              <div className="fp-question-panel">
                <div className="fp-eyebrow">
                  <span>{String(scene.number).padStart(2, '0')}</span>
                  <span>{LEVEL_LABEL[scene.card.level]}</span>
                  <span>{scene.actMeta.shortTitle}</span>
                </div>
                <h1 id="fp-concept-title">{scene.card.concept}</h1>
                <p className="fp-question">{scene.card.question}</p>

                <div className="fp-options" role="group" aria-label="Alternativas">
                  {scene.card.options.map((option, index) => {
                    const selected = selectedId === option.id
                    const eliminated = eliminatedId === option.id
                    return (
                      <button
                        key={option.id}
                        type="button"
                        className="fp-option"
                        data-selected={selected || undefined}
                        data-eliminated={eliminated || undefined}
                        aria-pressed={selected}
                        disabled={revealed || eliminated}
                        tabIndex={revealed ? -1 : 0}
                        onClick={() => choose(option.id)}
                      >
                        <span>{index + 1}</span>
                        <strong>{option.label}</strong>
                      </button>
                    )
                  })}
                </div>

                <div className="fp-learning-tools">
                  <button type="button" onClick={() => setHintOpen((current) => !current)} disabled={revealed} tabIndex={revealed ? -1 : 0} aria-expanded={hintOpen}>
                    <Icon name="hint" />{hintOpen ? 'Ocultar pista' : 'Pista técnica'}<kbd>H</kbd>
                  </button>
                  <button type="button" onClick={discard} disabled={revealed || Boolean(eliminatedId)} tabIndex={revealed ? -1 : 0}>
                    <Icon name="discard" />Descartar una<kbd>X</kbd>
                  </button>
                </div>
                {hintOpen && <p className="fp-hint"><span>Pista</span>{scene.mechanism}</p>}
              </div>

              <div className="fp-visual-panel">
                {image ? (
                  <figure className="fp-photo">
                    <img
                      src={`${import.meta.env.BASE_URL}aecode/learning/${image.src}`}
                      alt={image.alt}
                      width={1600}
                      height={900}
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption>{image.caption}</figcaption>
                  </figure>
                ) : (
                  <EssentialVisual scene={scene} compact />
                )}
                <blockquote>{scene.thesis}</blockquote>
                <p className="fp-visual-note"><span>Piensa antes de girar</span>¿Qué criterio separa la respuesta correcta de una opción solo plausible?</p>
              </div>
            </section>

            <section className="fp-face fp-back" aria-hidden={!revealed}>
              <div className="fp-answer-column">
                <div className="fp-verdict" data-correct={isCorrect || undefined}>
                  <span>{isCorrect ? 'Respuesta correcta' : 'Revisa tu criterio'}</span>
                  <strong>{scene.card.correctId.toUpperCase()} · {correctOption.label}</strong>
                  {!isCorrect && selectedOption && <p>Elegiste {selectedId?.toUpperCase()}: {selectedOption.label}</p>}
                </div>

                <article className="fp-explanation fp-definition">
                  <span>En simple</span>
                  <h2>{scene.card.analysis.definition}</h2>
                </article>

                <article className="fp-explanation">
                  <span>Por qué es correcta</span>
                  <p>{scene.card.analysis.whyCorrect}</p>
                </article>

                <article className="fp-example">
                  <span>Aplicación AEC</span>
                  <p>{scene.card.aecExample}</p>
                </article>
              </div>

              <div className="fp-analysis-column">
                <section className="fp-distractors" aria-labelledby="fp-distractors-title">
                  <header>
                    <span>Análisis de alternativas</span>
                    <h2 id="fp-distractors-title">Por qué las otras respuestas fallan</h2>
                  </header>
                  <ol>
                    {scene.card.options.filter((option) => option.id !== scene.card.correctId).map((option) => (
                      <li key={option.id} data-selected={option.id === selectedId || undefined}>
                        <span>{option.id.toUpperCase()}</span>
                        <div><strong>{option.label}</strong><p>{scene.card.analysis.distractors[option.id]}</p></div>
                      </li>
                    ))}
                  </ol>
                </section>

                <div className="fp-memory-row">
                  <article>
                    <span>Regla para recordar</span>
                    <strong>{scene.card.memoryRule}</strong>
                  </article>
                  <article>
                    <span>Fuente</span>
                    <p>{scene.card.source}</p>
                  </article>
                </div>

                <fieldset className="fp-confidence">
                  <legend>Después del análisis, ¿qué tan claro quedó?</legend>
                  {CONFIDENCE_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      data-selected={progress?.confidence === option.id || undefined}
                      aria-pressed={progress?.confidence === option.id}
                      tabIndex={revealed ? 0 : -1}
                      onClick={() => {
                        setState((current) => setEssentialConfidence(current, scene.id, option.id))
                        setLiveMessage(`Confianza registrada: ${option.label}.`)
                      }}
                    >
                      <strong>{option.label}</strong><small>{option.helper}</small>
                    </button>
                  ))}
                </fieldset>
              </div>
            </section>
          </div>
        </article>
      </main>

      <footer className="fp-footer">
        <button className="fp-nav-button" type="button" onClick={previous} disabled={scene.number === 1} aria-label="Flashcard anterior">
          <Icon name="previous" /><span>Anterior</span>
        </button>
        <div className="fp-progress" aria-label={`${scene.number} de 20; ${completedCount} revisadas`}>
          <span>{String(scene.number).padStart(2, '0')}</span>
          <div><i style={{ width: `${scene.number / 20 * 100}%` }} /></div>
          <span>20</span>
          <small>{completedCount} revisadas</small>
        </div>
        <button className="fp-primary-button" type="button" onClick={next} disabled={!revealed && !selectedId}>
          <span>{revealed ? scene.number === 20 ? 'Ver índice' : 'Siguiente' : 'Girar y analizar'}</span><Icon name="next" />
        </button>
      </footer>

      {indexOpen && <PresentationIndex current={scene.number} state={state} onClose={closeIndex} />}
      {motionOpen && (
        <Suspense fallback={<div className="fp-loading" role="status">Preparando apertura…</div>}>
          <MotionPreview onClose={closeMotion} />
        </Suspense>
      )}
    </div>
  )
}
