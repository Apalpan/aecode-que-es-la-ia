import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { TouchEvent } from 'react'
import type { Confidence, FlashcardOption } from '../flashcards/types'
import { AecodeBrand } from './AecodeBrand'
import { CheckpointPanel } from './CheckpointPanel'
import {
  ClassroomVoteControls,
  ClassroomVoteResults,
  EMPTY_CLASSROOM_VOTES,
} from './ClassroomVotes'
import { ClassroomTimer } from './ClassroomTimer'
import { CoverView } from './CoverView'
import { ESSENTIAL_ACTS, ESSENTIAL_SCENES, essentialScene } from './data'
import { EssentialVisual } from './EssentialVisual'
import { DecisionTools, EvidencePrompt } from './LearningTools'
import { ResultsView } from './ResultsView'
import {
  completeEssentialCheckpoint,
  loadEssentialState,
  rememberEssentialScene,
  resetEssentialState,
  revealEssentialAnswer,
  saveEssentialReflection,
  selectEssentialAnswer,
  setEssentialCheckpointCheck,
  setEssentialConfidence,
  setEssentialMode,
} from './session'
import type { ClassroomSession, EssentialMode, EssentialState } from './types'
import './essential20.css'

type DeckRoute =
  | { view: 'cover' }
  | { view: 'results' }
  | { view: 'scene'; sceneNumber: number }

const CONFIDENCE_OPTIONS: readonly { id: Confidence; label: string; helper: string }[] = [
  { id: 'sure', label: 'Lo tenía claro', helper: 'Puedo explicarlo.' },
  { id: 'doubt', label: 'Dudé', helper: 'Necesito practicarlo.' },
  { id: 'unknown', label: 'Era nuevo', helper: 'Quiero revisarlo.' },
]

const THEME_STORAGE_KEY = 'aecode.ia.essentials.theme'

function createClassroomSession(sceneId: string): ClassroomSession {
  return {
    sceneId,
    beat: 0,
    votes: { ...EMPTY_CLASSROOM_VOTES },
    majorityId: undefined,
    revealed: false,
    showVotes: false,
    checkpointComplete: false,
    checkpointChecks: [false, false, false],
    groupReflection: '',
  }
}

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

function Icon({ name }: { name: 'index' | 'fullscreen' | 'reset' | 'theme' | 'close' | 'previous' | 'next' }) {
  const paths = {
    index: <><path d="M4 6h16M4 12h16M4 18h16" /><circle cx="2" cy="6" r=".5" /><circle cx="2" cy="12" r=".5" /><circle cx="2" cy="18" r=".5" /></>,
    fullscreen: <><path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5" /></>,
    reset: <><path d="M4 7V3m0 0h4M4 3l3 3a8 8 0 1 1-2 8" /></>,
    theme: <><circle cx="12" cy="12" r="8" /><path d="M12 4a8 8 0 0 0 0 16V4Z" /></>,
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
  const [classroomSession, setClassroomSession] = useState<ClassroomSession>(
    () => createClassroomSession(scene.id),
  )
  const [hintOpen, setHintOpen] = useState(false)
  const [eliminatedId, setEliminatedId] = useState<FlashcardOption['id']>()
  const [lensOpen, setLensOpen] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light'
    } catch {
      return 'light'
    }
  })
  const [indexOpen, setIndexOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(Boolean(document.fullscreenElement))
  const [liveMessage, setLiveMessage] = useState('IA · 20 conceptos esenciales')
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const indexTriggerRef = useRef<HTMLButtonElement>(null)
  const selectedRef = useRef<FlashcardOption['id'] | undefined>(undefined)
  const progress = state.scenes[scene.id]
  const selectedId = progress?.selectedId
  const revealed = Boolean(progress?.revealed)
  const classroomBeat = classroomSession.beat
  const classroomVotes = classroomSession.votes
  const classroomSelectedId = classroomSession.majorityId
  const selectedOption = scene.card.options.find((option) => option.id === selectedId)
  const correctOption = scene.card.options.find((option) => option.id === scene.card.correctId)!
  const isCorrect = selectedId === scene.card.correctId
  const classroomIsCorrect = classroomSelectedId === scene.card.correctId
  const answeredCount = useMemo(
    () => ESSENTIAL_SCENES.filter((item) => state.scenes[item.id]?.revealed).length,
    [state.scenes],
  )
  const distractorAnalysis = selectedId && selectedId !== scene.card.correctId
    ? scene.card.analysis.distractors[selectedId]
    : scene.card.analysis.whyCorrect
  const checkpointChecks = progress?.checkpointChecks ?? [false, false, false]
  const reflection = progress?.reflection ?? ''
  const classroomVoteTotal = Object.values(classroomVotes).reduce((sum, value) => sum + value, 0)

  const closeIndex = useCallback(() => {
    setIndexOpen(false)
    requestAnimationFrame(() => indexTriggerRef.current?.focus())
  }, [])

  const choose = useCallback((id: FlashcardOption['id']) => {
    if (state.mode !== 'individual' || revealed) return
    selectedRef.current = id
    setState((current) => selectEssentialAnswer(current, scene.id, id))
    const option = scene.card.options.find((item) => item.id === id)
    setLiveMessage(`Alternativa ${id.toUpperCase()} seleccionada: ${option?.label ?? ''}.`)
  }, [revealed, scene.card.options, scene.id, state.mode])

  const castClassroomVote = useCallback((id: FlashcardOption['id']) => {
    if (classroomBeat > 0) return
    setClassroomSession((current) => {
      const votes = { ...current.votes, [id]: current.votes[id] + 1 }
      const leader = scene.card.options.reduce((best, option) => (
        votes[option.id] > votes[best] ? option.id : best
      ), scene.card.options[0].id)
      setLiveMessage(`Voto registrado en ${id.toUpperCase()}. La opción líder es ${leader.toUpperCase()}.`)
      return { ...current, votes, majorityId: leader }
    })
  }, [classroomBeat, scene.card.options])

  const revealHint = useCallback(() => {
    if (revealed) return
    setHintOpen((current) => !current)
    setLiveMessage(hintOpen ? 'Pista cerrada.' : 'Pista de mecanismo disponible.')
  }, [hintOpen, revealed])

  const eliminateDistractor = useCallback(() => {
    if (revealed || eliminatedId) return
    const distractor = scene.card.options.find((option) => (
      option.id !== scene.card.correctId && option.id !== selectedId
    ))
    if (!distractor) return
    setEliminatedId(distractor.id)
    setLiveMessage(`Alternativa ${distractor.id.toUpperCase()} descartada sin revelar la respuesta.`)
  }, [eliminatedId, revealed, scene.card.correctId, scene.card.options, selectedId])

  const updateReflection = useCallback((value: string) => {
    setState((current) => saveEssentialReflection(current, scene.id, value))
  }, [scene.id])

  const toggleCheckpointCriterion = useCallback((index: number) => {
    setState((current) => setEssentialCheckpointCheck(current, scene.id, index))
    setLiveMessage(`Criterio ${index + 1} actualizado.`)
  }, [scene.id])

  const updateClassroomReflection = useCallback((value: string) => {
    setClassroomSession((current) => ({
      ...current,
      groupReflection: value.slice(0, 280),
    }))
  }, [])

  const toggleClassroomCriterion = useCallback((index: number) => {
    if (index < 0 || index > 2) return
    setClassroomSession((current) => {
      const checkpointChecks: [boolean, boolean, boolean] = [...current.checkpointChecks]
      checkpointChecks[index] = !checkpointChecks[index]
      return { ...current, checkpointChecks }
    })
    setLiveMessage(`Criterio grupal ${index + 1} actualizado.`)
  }, [])

  const completeClassroomCheckpoint = useCallback(() => {
    setClassroomSession((current) => {
      if (!current.checkpointChecks.every(Boolean) || !current.groupReflection.trim()) return current
      return { ...current, checkpointComplete: true }
    })
    setLiveMessage(`Checkpoint grupal del acto ${scene.act} listo. No modifica el diagnóstico individual.`)
  }, [scene.act])

  const toggleTheme = useCallback(() => {
    document.documentElement.classList.add('e20-theme-switching')
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.documentElement.classList.remove('e20-theme-switching')
    }))
    setTheme((current) => current === 'light' ? 'dark' : 'light')
  }, [])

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
      if (!classroomSelectedId) return
      setClassroomSession((current) => ({ ...current, revealed: true, beat: 1 }))
      setLiveMessage('Beat 1: respuesta y criterio.')
    } else if (classroomBeat === 1) {
      setClassroomSession((current) => ({ ...current, beat: 2 }))
      setLiveMessage('Beat 2: transferencia AEC, regla mental y fuente.')
    } else if (classroomBeat === 2 && scene.checkpoint) {
      setClassroomSession((current) => ({ ...current, beat: 3 }))
      setLiveMessage(`Beat 3: checkpoint del acto ${scene.act}.`)
    } else if (classroomBeat === 3) {
      if (!classroomSession.checkpointComplete) {
        completeClassroomCheckpoint()
        return
      }
      goNextScene()
    } else {
      goNextScene()
    }
  }, [
    classroomBeat,
    classroomSelectedId,
    classroomSession.checkpointComplete,
    completeClassroomCheckpoint,
    goNextScene,
    progress,
    revealed,
    scene.act,
    scene.checkpoint,
    state.mode,
  ])

  const chooseConfidence = useCallback((confidence: Confidence) => {
    setState((current) => setEssentialConfidence(current, scene.id, confidence))
    setLiveMessage('Confianza registrada. Puedes continuar.')
  }, [scene.id])

  const setMode = useCallback((mode: EssentialMode) => {
    setState((current) => setEssentialMode(current, mode))
    setClassroomSession(createClassroomSession(scene.id))
    setLiveMessage(`Modo ${mode === 'classroom' ? 'aula' : 'individual'} activado.`)
  }, [scene.id])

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
    if (state.mode === 'individual') {
      setState((current) => rememberEssentialScene(current, scene.number))
    }
    setClassroomSession(createClassroomSession(scene.id))
    setHintOpen(false)
    setEliminatedId(undefined)
    setLensOpen(false)
    setLiveMessage(`Concepto ${scene.number} de 20: ${scene.card.concept}`)
  }, [hash, route.view, scene.card.concept, scene.id, scene.number, state.mode])

  useEffect(() => {
    document.documentElement.dataset.e20Theme = theme
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#0E1121' : '#F5F5F6',
    )
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // El tema sigue funcionando en memoria.
    }
    return () => {
      delete document.documentElement.dataset.e20Theme
    }
  }, [theme])

  useEffect(() => {
    selectedRef.current = selectedId
  }, [scene.id, selectedId])

  useEffect(() => {
    const onFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFullscreen)
    return () => document.removeEventListener('fullscreenchange', onFullscreen)
  }, [])

  const reset = useCallback(() => {
    if (!window.confirm('¿Reiniciar respuestas, checkpoints y ficha del piloto?')) return
    setState(resetEssentialState())
    setClassroomSession(createClassroomSession(scene.id))
    setLiveMessage('Progreso reiniciado.')
    navigate('/ia/esenciales')
  }, [scene.id])

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      setLiveMessage('El navegador no permitió activar pantalla completa.')
    }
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
      if (event.key.toLowerCase() === 't') {
        toggleTheme()
        event.preventDefault()
        return
      }
      if (event.key.toLowerCase() === 'f') {
        void toggleFullscreen()
        event.preventDefault()
        return
      }
      if (event.key.toLowerCase() === 'r') {
        reset()
        event.preventDefault()
        return
      }
      if (indexOpen || route.view !== 'scene') return
      if (event.key >= '1' && event.key <= '4') {
        const option = scene.card.options[Number(event.key) - 1]
        if (option.id === eliminatedId) return
        if (state.mode === 'classroom') castClassroomVote(option.id)
        else choose(option.id)
        event.preventDefault()
      } else if (event.key.toLowerCase() === 'h' && state.mode === 'individual') {
        revealHint()
        event.preventDefault()
      } else if (event.key.toLowerCase() === 'x' && state.mode === 'individual') {
        eliminateDistractor()
        event.preventDefault()
      } else if (event.key.toLowerCase() === 'c' && state.mode === 'individual' && revealed) {
        setLensOpen((current) => !current)
        event.preventDefault()
      } else if (event.key.toLowerCase() === 'e' && state.mode === 'individual' && revealed) {
        document.getElementById(`e20-reflection-${scene.id}`)?.focus()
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
  }, [
    advanceFlow,
    castClassroomVote,
    choose,
    closeIndex,
    eliminateDistractor,
    eliminatedId,
    indexOpen,
    reset,
    reveal,
    revealHint,
    revealed,
    route.view,
    scene.card.options,
    scene.id,
    scene.number,
    state.mode,
    toggleFullscreen,
    toggleTheme,
  ])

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
  const classroomCheckpointReady = classroomSession.checkpointChecks.every(Boolean) &&
    Boolean(classroomSession.groupReflection.trim())
  const classroomReady = classroomBeat === 0
    ? classroomVoteTotal > 0
    : classroomBeat === 3
      ? classroomSession.checkpointComplete || classroomCheckpointReady
      : true
  const nextLabel = state.mode === 'classroom'
    ? classroomBeat === 0
      ? 'Revelar respuesta'
      : classroomBeat === 1
        ? 'Mostrar transferencia'
        : classroomBeat === 2 && scene.checkpoint
          ? 'Abrir checkpoint'
          : classroomBeat === 3 && scene.checkpoint && !classroomSession.checkpointComplete
            ? 'Completar checkpoint'
            : scene.number === 20
              ? 'Ver resultados'
              : 'Siguiente concepto'
    : scene.number === 20 ? 'Ver resultados' : 'Siguiente'

  return (
    <div
      className="essential20-app"
      data-mode={route.view === 'scene' ? state.mode : 'individual'}
      data-view={route.view}
      data-theme={theme}
      data-beat={route.view === 'scene' && state.mode === 'classroom' ? classroomBeat : undefined}
      data-checkpoint={route.view === 'scene' && scene.checkpoint || undefined}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <a className="e20-skip-link" href="#essential20-main">Saltar al contenido</a>
      <header className="e20-header">
        <button className="e20-brand" type="button" onClick={() => navigate('/ia/esenciales')} aria-label="Ir a la apertura">
          <AecodeBrand className="e20-brand-logo" theme={theme} />
          <span><small>IA · 20 esenciales</small></span>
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
            className="e20-icon-button"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Activar tema oscuro' : 'Activar tema claro'}
          >
            <Icon name="theme" />
          </button>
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

      <div
        className="e20-progress"
        role="progressbar"
        aria-label="Conceptos revelados"
        aria-valuemin={0}
        aria-valuemax={20}
        aria-valuenow={answeredCount}
        aria-valuetext={`${answeredCount} de 20 conceptos revelados`}
      >
        <span style={{ width: `${(answeredCount / 20) * 100}%` }} />
      </div>

      {route.view === 'cover' && (
        <CoverView
          state={state}
          onStart={(mode) => {
            setMode(mode)
            navigateTo(mode === 'individual' && state.lastScene > 1 ? state.lastScene : 1)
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
                  <span>Interacción 01 · Predice</span>
                  <h2 id="e20-question-title">{scene.card.question}</h2>
                  <p>Selecciona con 1–4. Usa H para pista o X para descartar.</p>
                </header>
                <DecisionTools
                  scene={scene}
                  hintOpen={hintOpen}
                  eliminatedId={eliminatedId}
                  disabled={revealed}
                  onHint={revealHint}
                  onEliminate={eliminateDistractor}
                />
                <div className="e20-options" role="group" aria-label="Alternativas">
                  {scene.card.options.map((option, index) => (
                    <button
                      type="button"
                      className="e20-option"
                      key={option.id}
                      aria-pressed={selectedId === option.id}
                      data-selected={selectedId === option.id || undefined}
                      data-eliminated={eliminatedId === option.id || undefined}
                      disabled={eliminatedId === option.id}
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
                <EvidencePrompt
                  scene={scene}
                  reflection={reflection}
                  lensOpen={lensOpen}
                  onToggleLens={() => setLensOpen((current) => !current)}
                  onReflection={updateReflection}
                />
                {scene.checkpoint && (
                  <CheckpointPanel
                    scene={scene}
                    complete={Boolean(progress?.checkpointComplete)}
                    checks={checkpointChecks}
                    reflection={reflection}
                    onToggleCriterion={toggleCheckpointCriterion}
                    onReflection={updateReflection}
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
              <div className="e20-classroom-live-tools">
                <ClassroomVoteControls
                  votes={classroomVotes}
                  show={classroomSession.showVotes}
                  onToggle={() => setClassroomSession((current) => ({
                    ...current,
                    showVotes: !current.showVotes,
                  }))}
                  onReset={() => {
                    setClassroomSession((current) => ({
                      ...current,
                      votes: { ...EMPTY_CLASSROOM_VOTES },
                      majorityId: undefined,
                      showVotes: false,
                    }))
                    setLiveMessage('Votación del aula reiniciada.')
                  }}
                />
                <ClassroomTimer />
              </div>
              <div className="e20-classroom-options" role="group" aria-label="Votación del aula">
                {scene.card.options.map((option, index) => (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={classroomSelectedId === option.id}
                    data-selected={classroomSelectedId === option.id || undefined}
                    data-voted={classroomVotes[option.id] > 0 || undefined}
                    onClick={() => castClassroomVote(option.id)}
                  >
                    <span>{index + 1}</span>
                    <strong>{option.label}</strong>
                    {classroomSession.showVotes && <small>{classroomVotes[option.id]} votos</small>}
                  </button>
                ))}
              </div>
              <p>1–4 suma votos · Enter revela · T tema · F pantalla completa</p>
            </section>
          )}

          {classroomBeat === 1 && (
            <section className="e20-classroom-answer" aria-labelledby="e20-classroom-answer-title">
              <div className="e20-classroom-verdict" data-correct={classroomIsCorrect || undefined}>
                <span>{classroomIsCorrect ? 'La mayoría acertó' : 'La mayoría necesita ajustar el criterio'}</span>
                <h1 id="e20-classroom-answer-title">{scene.card.concept}</h1>
                <strong>{correctOption.id.toUpperCase()} · {correctOption.label}</strong>
                <p>{scene.card.analysis.definition}</p>
              </div>
              <div>
                <p className="e20-thesis">{scene.thesis}</p>
                <EssentialVisual scene={scene} compact />
                <ClassroomVoteResults
                  votes={classroomVotes}
                  labels={scene.card.options}
                  correctId={scene.card.correctId}
                />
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
              complete={classroomSession.checkpointComplete}
              checks={classroomSession.checkpointChecks}
              reflection={classroomSession.groupReflection}
              onToggleCriterion={toggleClassroomCriterion}
              onReflection={updateClassroomReflection}
              onComplete={completeClassroomCheckpoint}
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
            <span>{state.mode === 'classroom' ? `Beat ${classroomBeat + 1}` : 'Progreso'}</span>
            <strong>{state.mode === 'classroom' ? 'Sesión local' : `${answeredCount} / 20`}</strong>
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
