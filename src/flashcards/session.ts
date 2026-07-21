import { FLASHCARDS, cardById } from './data'
import { LEVELS } from './types'
import type {
  Confidence,
  Level,
  LevelScore,
  PersistentState,
  SessionAnswer,
  StudyMode,
  StudyScope,
  StudySession,
} from './types'

export const STORAGE_KEY = 'aecode.flashcards.v1'

const EMPTY_STATE: PersistentState = { version: 1, history: {} }

function isAnswer(value: unknown): value is SessionAnswer {
  if (!value || typeof value !== 'object') return false
  const item = value as Partial<SessionAnswer>
  return (
    (item.selectedId === 'a' || item.selectedId === 'b' || item.selectedId === 'c' || item.selectedId === 'd' || item.selectedId === 'unknown') &&
    typeof item.correct === 'boolean' &&
    typeof item.answeredAt === 'string'
  )
}

export function loadPersistentState(): PersistentState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...EMPTY_STATE }
    const parsed = JSON.parse(raw) as Partial<PersistentState>
    if (parsed.version !== 1 || !parsed.history || typeof parsed.history !== 'object') return { ...EMPTY_STATE }

    const history = Object.fromEntries(
      Object.entries(parsed.history).filter(([id, answer]) => Boolean(cardById(id)) && isAnswer(answer)),
    )

    const session = parsed.session
    if (!session || session.version !== 1 || !Array.isArray(session.order)) {
      return { version: 1, history }
    }

    const validOrder = session.order.filter((id) => Boolean(cardById(id)))
    if (validOrder.length === 0) return { version: 1, history }

    return {
      version: 1,
      history,
      session: {
        ...session,
        order: validOrder,
        cursor: Math.max(0, Math.min(validOrder.length - 1, Number(session.cursor) || 0)),
        answers: Object.fromEntries(
          Object.entries(session.answers ?? {}).filter(([id, answer]) => validOrder.includes(id) && isAnswer(answer)),
        ),
      },
    }
  } catch {
    return { ...EMPTY_STATE }
  }
}

export function savePersistentState(state: PersistentState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // La práctica sigue funcionando aunque el navegador bloquee almacenamiento.
  }
}

function mulberry32(seed: number): () => number {
  let value = seed >>> 0
  return () => {
    value += 0x6d2b79f5
    let t = value
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffled(ids: string[], seed: number): string[] {
  const random = mulberry32(seed)
  const result = [...ids]
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function weakCardIds(history: Record<string, SessionAnswer>): string[] {
  return FLASHCARDS.filter((card) => {
    const answer = history[card.id]
    return answer && (!answer.correct || answer.confidence !== 'sure')
  }).map((card) => card.id)
}

export function createSession(
  scope: StudyScope,
  mode: StudyMode,
  shuffle: boolean,
  history: Record<string, SessionAnswer>,
): StudySession {
  const seed = Date.now() % 2147483647
  let ids = scope === 'all'
    ? FLASHCARDS.map((card) => card.id)
    : scope === 'review'
      ? weakCardIds(history)
      : FLASHCARDS.filter((card) => card.level === scope).map((card) => card.id)

  if (ids.length === 0) ids = FLASHCARDS.map((card) => card.id)
  if (shuffle) ids = shuffled(ids, seed)

  return {
    version: 1,
    id: `${Date.now()}-${mode}-${scope}`,
    mode,
    scope,
    order: ids,
    cursor: 0,
    seed,
    shuffle,
    answers: {},
    startedAt: new Date().toISOString(),
  }
}

export function recordAnswer(
  state: PersistentState,
  cardId: string,
  selectedId: SessionAnswer['selectedId'],
): PersistentState {
  if (!state.session) return state
  const card = cardById(cardId)
  if (!card || state.session.answers[cardId]) return state
  const answer: SessionAnswer = {
    selectedId,
    correct: selectedId === card.correctId,
    answeredAt: new Date().toISOString(),
  }
  const next = {
    ...state,
    history: { ...state.history, [cardId]: answer },
    session: {
      ...state.session,
      answers: { ...state.session.answers, [cardId]: answer },
    },
  }
  savePersistentState(next)
  return next
}

export function recordConfidence(
  state: PersistentState,
  cardId: string,
  confidence: Confidence,
): PersistentState {
  if (!state.session) return state
  const answer = state.session.answers[cardId]
  if (!answer) return state
  const nextAnswer = { ...answer, confidence }
  const next = {
    ...state,
    history: { ...state.history, [cardId]: nextAnswer },
    session: {
      ...state.session,
      answers: { ...state.session.answers, [cardId]: nextAnswer },
    },
  }
  savePersistentState(next)
  return next
}

export function moveCursor(state: PersistentState, nextCursor: number): PersistentState {
  if (!state.session) return state
  const cursor = Math.max(0, Math.min(state.session.order.length - 1, nextCursor))
  const next = { ...state, session: { ...state.session, cursor } }
  savePersistentState(next)
  return next
}

export function completeSession(state: PersistentState): PersistentState {
  if (!state.session) return state
  const next = {
    ...state,
    session: { ...state.session, completedAt: new Date().toISOString() },
  }
  savePersistentState(next)
  return next
}

export function resetProgress(): PersistentState {
  try { localStorage.removeItem(STORAGE_KEY) } catch { /* ignore */ }
  return { version: 1, history: {} }
}

export function scoreSession(session: StudySession): { correct: number; total: number; percentage: number } {
  const answers = session.order.map((id) => session.answers[id]).filter(Boolean)
  const correct = answers.filter((answer) => answer.correct).length
  const total = session.order.length
  return { correct, total, percentage: total ? Math.round((correct / total) * 100) : 0 }
}

export function scoresByLevel(session: StudySession): LevelScore[] {
  return LEVELS.map((level) => {
    const ids = session.order.filter((id) => cardById(id)?.level === level)
    const answered = ids.map((id) => session.answers[id]).filter(Boolean)
    const correct = answered.filter((answer) => answer.correct).length
    const total = ids.length
    return { level, correct, total, percentage: total ? Math.round((correct / total) * 100) : 0 }
  }).filter((score) => score.total > 0)
}

export function masteryLabel(percentage: number): 'Dominado' | 'En progreso' | 'Reforzar' {
  if (percentage >= 80) return 'Dominado'
  if (percentage >= 60) return 'En progreso'
  return 'Reforzar'
}

export function validateFlashcards(): string[] {
  const errors: string[] = []
  if (FLASHCARDS.length !== 20) errors.push(`Se esperaban 20 tarjetas y existen ${FLASHCARDS.length}.`)
  const ids = new Set<string>()

  for (const level of LEVELS) {
    const count = FLASHCARDS.filter((card) => card.level === level).length
    if (count !== 5) errors.push(`${level} debe contener 5 tarjetas y contiene ${count}.`)
  }

  for (const card of FLASHCARDS) {
    if (ids.has(card.id)) errors.push(`ID duplicado: ${card.id}.`)
    ids.add(card.id)
    if (card.question.length > 140) errors.push(`${card.id}: pregunta mayor a 140 caracteres.`)
    if (card.options.length !== 4) errors.push(`${card.id}: debe tener 4 alternativas.`)
    if (!card.options.some((option) => option.id === card.correctId)) errors.push(`${card.id}: respuesta correcta inexistente.`)
    for (const option of card.options) {
      if (option.label.length > 90) errors.push(`${card.id}/${option.id}: alternativa mayor a 90 caracteres.`)
      if (option.id !== card.correctId && !card.analysis.distractors[option.id]) {
        errors.push(`${card.id}/${option.id}: falta análisis del distractor.`)
      }
    }
  }
  return errors
}
