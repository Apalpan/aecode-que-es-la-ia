import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import AecodeLogo from '../deck/AecodeLogo'
import { useTheme } from '../deck/theme'
import { ConceptVisual } from './ConceptVisual'
import { FLASHCARDS, LEVEL_META, cardById } from './data'
import {
  completeSession,
  createSession,
  loadPersistentState,
  masteryLabel,
  moveCursor,
  recordAnswer,
  recordConfidence,
  resetProgress,
  savePersistentState,
  scoreSession,
  scoresByLevel,
  validateFlashcards,
  weakCardIds,
} from './session'
import { LEVELS } from './types'
import { ConceptAxis, LearningSystemMap, MasteryPath } from './SystemMap'
import type {
  Confidence,
  Flashcard,
  Level,
  LevelScore,
  PersistentState,
  SessionAnswer,
  StudyMode,
  StudyScope,
} from './types'
import './flashcards.css'

const CinematicPreview = lazy(() => import('./RemotionPreview'))

interface LabRoute {
  view: 'home' | 'study' | 'results'
  mode?: StudyMode
  scope?: StudyScope
}

const SCOPE_LABEL: Record<StudyScope, string> = {
  all: 'Ruta completa',
  review: 'Repaso inteligente',
  basico: 'Nivel básico',
  intermedio: 'Nivel intermedio',
  avanzado: 'Nivel avanzado',
  experto: 'Nivel experto',
}

function parseRoute(hash: string): LabRoute {
  const clean = hash.replace(/^#\/?/, '').split('?')[0]
  const parts = clean.split('/').filter(Boolean)
  if (parts[0] !== 'flashcards') return { view: 'home' }
  if (parts[1] === 'results') return { view: 'results' }
  if (parts[1] === 'practice' || parts[1] === 'classroom') {
    const mode: StudyMode = parts[1]
    const candidate = parts[2] as StudyScope | undefined
    const scope: StudyScope = candidate === 'all' || candidate === 'review' || LEVELS.includes(candidate as Level)
      ? candidate as StudyScope
      : 'all'
    return { view: 'study', mode, scope }
  }
  return { view: 'home' }
}

function navigate(path: string): void {
  location.hash = path
}

function LogoLockup() {
  return (
    <button className="lab-brand" type="button" onClick={() => navigate('/flashcards')} aria-label="Ir al inicio del laboratorio">
      <AecodeLogo className="lab-logo" />
      <span>Laboratorio IA</span>
    </button>
  )
}

function LabHeader({ onPrint }: { onPrint: () => void }) {
  const [theme, toggleTheme] = useTheme()
  return (
    <header className="lab-header">
      <LogoLockup />
      <nav className="lab-header-actions" aria-label="Navegación del laboratorio">
        <button className="lab-text-link" type="button" onClick={() => navigate('/ia/1')}>Ver sesión 0</button>
        <button className="lab-icon-button" type="button" onClick={onPrint} aria-label="Imprimir guía del facilitador" title="Imprimir guía">↗</button>
        <button className="lab-icon-button" type="button" onClick={toggleTheme} aria-label={`Cambiar a tema ${theme === 'dark' ? 'claro' : 'oscuro'}`} title="Cambiar tema">
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      </nav>
    </header>
  )
}

function MotionFallback({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`motion-fallback${compact ? ' is-compact' : ''}`} role="img" aria-label="20 conceptos de IA organizados en cuatro niveles">
      <span className="motion-fallback-kicker">{compact ? 'Diagnóstico AECODE' : 'Mapa de comprensión'}</span>
      <strong>{compact ? 'Tu criterio es el resultado.' : 'Del modelo aislado al sistema que decide.'}</strong>
      <div className="motion-fallback-system" aria-hidden="true">
        {['Modelo', 'Contexto', 'Evidencia', 'Acción', 'Control'].map((item) => <span key={item}>{item}</span>)}
      </div>
    </div>
  )
}

function PrintSheet() {
  return (
    <section className="print-sheet" aria-hidden="true">
      <header>
        <AecodeLogo className="print-logo" />
        <div>
          <p>Diplomado IA aplicada al sector AEC</p>
          <h1>Guía del facilitador · 20 conceptos clave</h1>
        </div>
      </header>
      <div className="print-grid">
        {FLASHCARDS.map((card) => {
          const correct = card.options.find((option) => option.id === card.correctId)!
          return (
            <article key={card.id} className="print-card">
              <span>{String(card.number).padStart(2, '0')} · {LEVEL_META[card.level].label}</span>
              <h2>{card.concept}</h2>
              <p>{card.question}</p>
              <strong>{correct.id.toUpperCase()} · {correct.label}</strong>
              <small>{card.memoryRule} · {card.aecExample}</small>
            </article>
          )
        })}
      </div>
      <footer>AECODE · {FLASHCARDS[0].source}</footer>
    </section>
  )
}

function ScopeCard({
  scope,
  selected,
  onSelect,
}: {
  scope: Level
  selected: boolean
  onSelect: () => void
}) {
  const meta = LEVEL_META[scope]
  return (
    <button className="level-card" data-selected={selected || undefined} data-level={scope} type="button" onClick={onSelect} aria-pressed={selected}>
      <span className="level-number" aria-hidden="true">{String(LEVELS.indexOf(scope) + 1).padStart(2, '0')}</span>
      <span className="level-copy">
        <small>{meta.eyebrow}</small>
        <strong>{meta.label}</strong>
        <span>{meta.description}</span>
        <span className="level-depth" aria-hidden="true">{Array.from({ length: 5 }, (_, index) => <i key={index} />)}</span>
      </span>
      <span className="level-count">5</span>
    </button>
  )
}

function HomeView({ state, setState }: { state: PersistentState; setState: (state: PersistentState) => void }) {
  const [scope, setScope] = useState<StudyScope>('all')
  const [mode, setMode] = useState<StudyMode>('practice')
  const [shuffle, setShuffle] = useState(false)
  const weakCount = weakCardIds(state.history).length
  const resumable = state.session && !state.session.completedAt && Object.keys(state.session.answers).length > 0

  const start = useCallback((nextScope = scope, nextMode = mode) => {
    const session = createSession(nextScope, nextMode, shuffle, state.history)
    const next = { ...state, session }
    setState(next)
    savePersistentState(next)
    navigate(`/flashcards/${nextMode}/${nextScope}`)
  }, [mode, scope, setState, shuffle, state])

  const clear = () => {
    if (!window.confirm('¿Borrar todo el progreso guardado en este navegador?')) return
    setState(resetProgress())
  }

  return (
    <main id="lab-main" className="lab-home">
      <section className="lab-hero">
        <div className="lab-hero-copy">
          <span className="lab-eyebrow">AECODE · Laboratorio de criterio</span>
          <h1>No memorices siglas.<br /><em>Entiende el sistema.</em></h1>
          <p>20 decisiones guiadas para conectar modelos, contexto, evidencia, herramientas y control humano con casos de ingeniería y construcción.</p>
          <div className="hero-metrics" aria-label="Resumen del laboratorio">
            <span><strong>20</strong> conceptos</span>
            <span><strong>4</strong> niveles</span>
            <span><strong>20</strong> mapas mentales</span>
          </div>
        </div>
        <div className="cinematic-console">
          <div className="cinematic-console-head" aria-hidden="true"><span>AECODE / IA SYSTEM LAB</span><b>Remotion · 24s</b></div>
          <Suspense fallback={<MotionFallback />}>
            <CinematicPreview variant="intro" />
          </Suspense>
          <p><span aria-hidden="true">↳</span> Una apertura que explica relaciones antes de evaluar conceptos.</p>
        </div>
      </section>

      {resumable && (
        <aside className="resume-banner">
          <div>
            <span>Sesión en curso</span>
            <strong>{SCOPE_LABEL[state.session!.scope]} · {Object.keys(state.session!.answers).length}/{state.session!.order.length} respondidas</strong>
          </div>
          <button className="lab-button secondary" type="button" onClick={() => navigate(`/flashcards/${state.session!.mode}/${state.session!.scope}`)}>Continuar</button>
        </aside>
      )}

      <LearningSystemMap />

      <section className="lab-config" aria-labelledby="config-title">
        <div className="config-heading">
          <span className="lab-eyebrow">Activa el laboratorio</span>
          <h2 id="config-title">Elige cómo quieres tomar decisiones.</h2>
          <p>Cada respuesta abre una explicación visual, analiza los distractores y traduce el concepto a una aplicación AEC.</p>
        </div>

        <div className="mode-switch" role="group" aria-label="Modo de práctica">
          <button type="button" data-selected={mode === 'practice' || undefined} aria-pressed={mode === 'practice'} onClick={() => setMode('practice')}>
            <strong>Individual</strong><span>Autocorrección, confianza y diagnóstico.</span>
          </button>
          <button type="button" data-selected={mode === 'classroom' || undefined} aria-pressed={mode === 'classroom'} onClick={() => setMode('classroom')}>
            <strong>Modo aula</strong><span>Votación visible y revelado por el facilitador.</span>
          </button>
        </div>

        <div className="scope-head">
          <div>
            <h3>Selecciona el recorrido</h3>
            <p>La ruta completa mantiene la progresión pedagógica.</p>
          </div>
          <button className="scope-all" data-selected={scope === 'all' || undefined} type="button" onClick={() => setScope('all')} aria-pressed={scope === 'all'}>
            Ruta completa · 20
          </button>
        </div>

        <div className="level-grid">
          {LEVELS.map((level) => <ScopeCard key={level} scope={level} selected={scope === level} onSelect={() => setScope(level)} />)}
        </div>

        <div className="config-actions">
          <label className="shuffle-toggle">
            <input type="checkbox" checked={shuffle} onChange={(event) => setShuffle(event.currentTarget.checked)} />
            <span aria-hidden="true" />
            Mezclar tarjetas
          </label>
          <div className="primary-actions">
            {weakCount > 0 && <button className="lab-button ghost" type="button" onClick={() => start('review', mode)}>Repasar débiles · {weakCount}</button>}
            <button className="lab-button primary" type="button" onClick={() => start()}>Comenzar · {scope === 'all' ? 20 : 5} tarjetas</button>
          </div>
        </div>
      </section>

      <section className="learning-contract" aria-label="Qué entrega cada tarjeta">
        <span>01 · Decide</span><span>02 · Visualiza</span><span>03 · Explica</span><span>04 · Transfiere a AEC</span>
      </section>

      <div className="home-utility">
        <button type="button" onClick={() => window.print()}>Imprimir guía del facilitador</button>
        {(Object.keys(state.history).length > 0 || state.session) && <button type="button" onClick={clear}>Borrar progreso local</button>}
      </div>
    </main>
  )
}

function AnswerOption({
  option,
  index,
  selected,
  disabled,
  onChoose,
}: {
  option: Flashcard['options'][number]
  index: number
  selected: boolean
  disabled: boolean
  onChoose: () => void
}) {
  return (
    <button className="answer-option" data-selected={selected || undefined} type="button" disabled={disabled} onClick={onChoose} aria-pressed={selected}>
      <kbd>{index + 1}</kbd>
      <span>{option.label}</span>
    </button>
  )
}

const CONFIDENCES: Array<{ id: Confidence; label: string; detail: string }> = [
  { id: 'sure', label: 'Lo tenía claro', detail: 'Puedo explicarlo.' },
  { id: 'doubt', label: 'Dudé', detail: 'Necesito otra vuelta.' },
  { id: 'unknown', label: 'Era nuevo', detail: 'Quiero reforzarlo.' },
]

function CardBack({
  card,
  answer,
  confidence,
  onConfidence,
  onNext,
  isLast,
}: {
  card: Flashcard
  answer: SessionAnswer
  confidence?: Confidence
  onConfidence: (value: Confidence) => void
  onNext: () => void
  isLast: boolean
}) {
  const correct = card.options.find((option) => option.id === card.correctId)!
  const selected = card.options.find((option) => option.id === answer.selectedId)
  const wrongOptions = card.options.filter((option) => option.id !== card.correctId)

  return (
    <div className="card-back" aria-hidden="false">
      <div className="analysis-lead">
        <div className="analysis-result" data-correct={answer.correct || undefined}>
          <span>{answer.correct ? 'Correcto' : 'Respuesta correcta'}</span>
          <strong>{correct.id.toUpperCase()} · {correct.label}</strong>
          {!answer.correct && <small>Elegiste: {selected ? `${selected.id.toUpperCase()} · ${selected.label}` : 'No lo sé todavía'}</small>}
        </div>
        <ConceptVisual cardId={card.id} />
      </div>

      <div className="analysis-grid">
        <section>
          <span className="analysis-label">Definición simple</span>
          <p>{card.analysis.definition}</p>
        </section>
        <section>
          <span className="analysis-label">Por qué funciona</span>
          <p>{card.analysis.whyCorrect}</p>
        </section>
      </div>

      <details className="distractor-analysis">
        <summary>Analizar las otras alternativas</summary>
        <div>
          {wrongOptions.map((option) => (
            <p key={option.id} data-selected={answer.selectedId === option.id || undefined}>
              <b>{option.id.toUpperCase()}</b><span>{card.analysis.distractors[option.id]}</span>
            </p>
          ))}
        </div>
      </details>

      <div className="aec-application">
        <span className="analysis-label">Aplicación AEC</span>
        <p>{card.aecExample}</p>
      </div>

      <blockquote>“{card.memoryRule}”</blockquote>
      <p className="card-source">Fuente: {card.source}</p>

      <fieldset className="confidence-group">
        <legend>¿Qué tan claro quedó?</legend>
        <div>
          {CONFIDENCES.map((item) => (
            <button key={item.id} type="button" data-selected={confidence === item.id || undefined} aria-pressed={confidence === item.id} onClick={() => onConfidence(item.id)}>
              <strong>{item.label}</strong><span>{item.detail}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <button className="lab-button primary next-card" type="button" onClick={onNext} disabled={!confidence}>
        {isLast ? 'Ver diagnóstico' : 'Siguiente concepto'} <span aria-hidden="true">→</span>
      </button>
    </div>
  )
}

function CardExperience({
  card,
  index,
  total,
  mode,
  answer,
  onAnswer,
  onConfidence,
  onNext,
  onPrevious,
}: {
  card: Flashcard
  index: number
  total: number
  mode: StudyMode
  answer?: SessionAnswer
  onAnswer: (selectedId: SessionAnswer['selectedId']) => void
  onConfidence: (confidence: Confidence) => void
  onNext: () => void
  onPrevious: () => void
}) {
  const [pending, setPending] = useState<SessionAnswer['selectedId'] | null>(answer?.selectedId ?? null)
  const [revealed, setRevealed] = useState(Boolean(answer))

  const choose = useCallback((selectedId: SessionAnswer['selectedId']) => {
    if (answer || revealed) return
    setPending(selectedId)
    if (mode === 'practice') {
      onAnswer(selectedId)
      setRevealed(true)
    }
  }, [answer, mode, onAnswer, revealed])

  const reveal = useCallback(() => {
    if (mode !== 'classroom' || !pending || answer) return
    onAnswer(pending)
    setRevealed(true)
  }, [answer, mode, onAnswer, pending])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return
      if (!revealed && ['1', '2', '3', '4'].includes(event.key)) {
        event.preventDefault()
        choose(card.options[Number(event.key) - 1].id)
      } else if (!revealed && event.key === '0') {
        event.preventDefault()
        choose('unknown')
      } else if (event.key === 'Enter' && mode === 'classroom' && pending && !revealed) {
        event.preventDefault()
        reveal()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onPrevious()
      } else if (event.key === 'ArrowRight' && revealed && answer?.confidence) {
        event.preventDefault()
        onNext()
      } else if (event.key === 'Escape') {
        navigate('/flashcards')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [answer?.confidence, card.options, choose, mode, onNext, onPrevious, pending, reveal, revealed])

  return (
    <article className="study-card-shell" data-mode={mode}>
      <div className="card-meta-row">
        <span>{LEVEL_META[card.level].eyebrow} · {LEVEL_META[card.level].label}</span>
        <span className="tabular">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
      </div>
      <div className="flip-card" data-flipped={revealed || undefined}>
        <div className="flip-card-inner">
          <div className="card-face card-front" aria-hidden={revealed}>
            <div className="concept-heading-row">
              <span className="concept-index">Concepto {String(card.number).padStart(2, '0')}</span>
              <ConceptAxis cardNumber={card.number} />
            </div>
            <h1>{card.concept}</h1>
            <p className="card-question">{card.question}</p>
            <div className="answer-list" role="group" aria-label="Alternativas">
              {card.options.map((option, optionIndex) => (
                <AnswerOption
                  key={option.id}
                  option={option}
                  index={optionIndex}
                  selected={pending === option.id}
                  disabled={revealed}
                  onChoose={() => choose(option.id)}
                />
              ))}
              <button className="unknown-option" type="button" data-selected={pending === 'unknown' || undefined} disabled={revealed} onClick={() => choose('unknown')}>
                <kbd>0</kbd><span>No lo sé todavía</span>
              </button>
            </div>
            {mode === 'classroom' ? (
              <button className="lab-button primary reveal-button" type="button" onClick={reveal} disabled={!pending || revealed}>Revelar análisis · Enter</button>
            ) : (
              <p className="card-hint">Elige una alternativa para girar y analizar.</p>
            )}
          </div>
          {answer && revealed && (
            <CardBack
              card={card}
              answer={answer}
              confidence={answer.confidence}
              onConfidence={onConfidence}
              onNext={onNext}
              isLast={index === total - 1}
            />
          )}
        </div>
      </div>
    </article>
  )
}

function StudyView({ state, setState }: { state: PersistentState; setState: (state: PersistentState) => void }) {
  const session = state.session!
  const card = cardById(session.order[session.cursor])!
  const answer = session.answers[card.id]
  const answeredCount = Object.keys(session.answers).length
  const progress = (answeredCount / session.order.length) * 100

  const answerCard = (selectedId: SessionAnswer['selectedId']) => setState(recordAnswer(state, card.id, selectedId))
  const setConfidence = (confidence: Confidence) => setState(recordConfidence(state, card.id, confidence))
  const previous = () => {
    if (session.cursor > 0) setState(moveCursor(state, session.cursor - 1))
  }
  const next = () => {
    const current = state.session?.answers[card.id]
    if (!current?.confidence) return
    if (session.cursor >= session.order.length - 1) {
      setState(completeSession(state))
      navigate('/flashcards/results')
      return
    }
    setState(moveCursor(state, session.cursor + 1))
  }

  return (
    <main id="lab-main" className="study-view">
      <div className="study-topbar">
        <button type="button" className="study-back" onClick={() => navigate('/flashcards')}>← Salir</button>
        <div className="study-session-name">
          <span>{session.mode === 'classroom' ? 'Modo aula' : 'Práctica individual'}</span>
          <strong>{SCOPE_LABEL[session.scope]}</strong>
        </div>
        <span className="study-counter tabular">{answeredCount}/{session.order.length}</span>
      </div>
      <div className="study-progress" aria-label={`${Math.round(progress)}% completado`}><span style={{ transform: `scaleX(${progress / 100})` }} /></div>
      <CardExperience
        key={card.id}
        card={card}
        index={session.cursor}
        total={session.order.length}
        mode={session.mode}
        answer={answer}
        onAnswer={answerCard}
        onConfidence={setConfidence}
        onNext={next}
        onPrevious={previous}
      />
      <div className="study-footer">
        <button type="button" onClick={previous} disabled={session.cursor === 0}>← Anterior</button>
        <span>{session.mode === 'classroom' ? '1–4 votar · Enter revelar · ← → navegar' : '1–4 responder · 0 no lo sé · ← → navegar'}</span>
      </div>
      <p className="sr-only" aria-live="polite">{answer ? `${answer.correct ? 'Respuesta correcta.' : 'Respuesta incorrecta.'} Análisis visible.` : 'Selecciona una alternativa.'}</p>
    </main>
  )
}

function LevelResult({ score }: { score: LevelScore }) {
  return (
    <article className="result-level">
      <span>{LEVEL_META[score.level].eyebrow}</span>
      <strong>{LEVEL_META[score.level].label}</strong>
      <div><b className="tabular">{score.percentage}%</b><em>{masteryLabel(score.percentage)}</em></div>
      <span className="result-level-meter" aria-hidden="true"><i style={{ transform: `scaleX(${score.percentage / 100})` }} /></span>
      <small>{score.correct}/{score.total} respuestas correctas</small>
    </article>
  )
}

function ResultsView({ state, setState }: { state: PersistentState; setState: (state: PersistentState) => void }) {
  const session = state.session!
  const totalScore = scoreSession(session)
  const levelScores = scoresByLevel(session)
  const weakIds = session.order.filter((id) => {
    const answer = session.answers[id]
    return !answer?.correct || answer.confidence !== 'sure'
  })
  const label = masteryLabel(totalScore.percentage)
  const recapScores = Object.fromEntries(levelScores.map((score) => [score.level, score.percentage])) as Partial<Record<Level, number>>

  const restart = (scope: StudyScope) => {
    const nextSession = createSession(scope, session.mode, false, state.history)
    const next = { ...state, session: nextSession }
    setState(next)
    savePersistentState(next)
    navigate(`/flashcards/${session.mode}/${scope}`)
  }

  const copyResult = async () => {
    const lines = [
      `AECODE · Laboratorio IA — ${totalScore.percentage}% (${totalScore.correct}/${totalScore.total}) · ${label}`,
      ...levelScores.map((score) => `${LEVEL_META[score.level].label}: ${score.percentage}% · ${masteryLabel(score.percentage)}`),
      `Conceptos a reforzar: ${weakIds.length ? weakIds.map((id) => cardById(id)?.concept).join(', ') : 'ninguno'}`,
    ]
    try { await navigator.clipboard.writeText(lines.join('\n')) } catch { /* unavailable offline or without permission */ }
  }

  return (
    <main id="lab-main" className="results-view">
      <section className="results-hero">
        <div className="score-orbit" data-mastery={label.toLowerCase().replace(' ', '-')}>
          <span className="tabular">{totalScore.percentage}%</span><small>{label}</small>
        </div>
        <div className="results-copy">
          <span className="lab-eyebrow">Diagnóstico completado</span>
          <h1>{weakIds.length === 0 ? 'Tu mapa conceptual está sólido.' : 'Ya sabes exactamente qué reforzar.'}</h1>
          <p>{totalScore.correct} de {totalScore.total} respuestas correctas. La confianza declarada permite separar acierto real de una buena intuición.</p>
        </div>
        <Suspense fallback={<MotionFallback compact />}>
          <CinematicPreview variant="recap" score={totalScore.percentage} levelScores={recapScores} />
        </Suspense>
      </section>

      <section className="results-levels" aria-label="Resultado por nivel">
        {levelScores.map((score) => <LevelResult key={score.level} score={score} />)}
      </section>

      <MasteryPath scores={levelScores} />

      <section className="weak-concepts">
        <div>
          <span className="lab-eyebrow">Siguiente decisión</span>
          <h2>{weakIds.length ? `${weakIds.length} conceptos necesitan otra vuelta` : 'Ruta completa dominada'}</h2>
        </div>
        {weakIds.length ? (
          <ol>{weakIds.map((id) => <li key={id}>{cardById(id)?.concept}</li>)}</ol>
        ) : (
          <p>Continúa aplicando estos conceptos a un problema medible de tu trabajo.</p>
        )}
      </section>

      <div className="results-actions">
        {weakIds.length > 0 && <button className="lab-button primary" type="button" onClick={() => restart('review')}>Repasar conceptos débiles</button>}
        <button className="lab-button secondary" type="button" onClick={() => restart(session.scope === 'review' ? 'all' : session.scope)}>Repetir recorrido</button>
        <button className="lab-button ghost" type="button" onClick={copyResult}>Copiar resultado</button>
        <button className="lab-button ghost" type="button" onClick={() => window.print()}>Imprimir guía</button>
        <button className="lab-button ghost" type="button" onClick={() => navigate('/flashcards')}>Volver al inicio</button>
      </div>
    </main>
  )
}

function InvalidContent({ errors }: { errors: string[] }) {
  return (
    <main className="lab-error" role="alert">
      <span>Validación de contenido</span>
      <h1>El laboratorio necesita una corrección antes de abrirse.</h1>
      <ul>{errors.map((error) => <li key={error}>{error}</li>)}</ul>
      <button className="lab-button secondary" type="button" onClick={() => location.reload()}>Reintentar</button>
    </main>
  )
}

export default function FlashcardLab({ hash }: { hash: string }) {
  const route = useMemo(() => parseRoute(hash), [hash])
  const [state, setState] = useState<PersistentState>(() => {
    const loaded = loadPersistentState()
    if (route.view === 'study') {
      const current = loaded.session
      const matches = current && !current.completedAt && current.mode === route.mode && current.scope === route.scope
      if (!matches) {
        const session = createSession(route.scope ?? 'all', route.mode ?? 'practice', false, loaded.history)
        const next = { ...loaded, session }
        savePersistentState(next)
        return next
      }
    }
    return loaded
  })
  const contentErrors = useMemo(validateFlashcards, [])

  useEffect(() => {
    document.documentElement.dataset.deck = 'flashcards'
    document.title = route.view === 'results'
      ? 'Diagnóstico · Laboratorio IA — AECODE'
      : route.view === 'study'
        ? 'Práctica · Laboratorio IA — AECODE'
        : '20 conceptos clave de IA · AECODE'
  }, [route.view])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [route.mode, route.scope, route.view])

  let content: ReactNode
  if (contentErrors.length) {
    content = <InvalidContent errors={contentErrors} />
  } else if (route.view === 'study' && state.session) {
    content = <StudyView state={state} setState={setState} />
  } else if (route.view === 'results' && state.session?.completedAt) {
    content = <ResultsView state={state} setState={setState} />
  } else {
    content = <HomeView state={state} setState={setState} />
  }

  return (
    <div className="flashcard-app">
      <a className="skip-link" href="#lab-main">Saltar al contenido</a>
      <LabHeader onPrint={() => window.print()} />
      {content}
      <PrintSheet />
    </div>
  )
}
