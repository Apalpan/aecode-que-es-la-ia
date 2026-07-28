import { BRIDGE_STORAGE_KEY, MASTERCLASS_BRIDGES } from './data'
import type {
  BridgeConfidence,
  BridgeResponse,
  BridgeSelection,
  BridgeSession,
} from './types'

const now = () => new Date().toISOString()

export const createBridgeSession = (): BridgeSession => ({
  version: 1,
  responses: {},
  updatedAt: now(),
})

const isResponse = (value: unknown): value is BridgeResponse => {
  if (!value || typeof value !== 'object') return false
  const item = value as Partial<BridgeResponse>
  return typeof item.selectedId === 'string'
    && typeof item.revealed === 'boolean'
    && typeof item.correct === 'boolean'
    && typeof item.answeredAt === 'string'
    && (item.confidence === undefined || ['sure', 'unsure', 'guess'].includes(item.confidence))
}

export const loadBridgeSession = (): BridgeSession => {
  try {
    const raw = localStorage.getItem(BRIDGE_STORAGE_KEY)
    if (!raw) return createBridgeSession()
    const parsed = JSON.parse(raw) as Partial<BridgeSession>
    if (parsed.version !== 1 || !parsed.responses || typeof parsed.responses !== 'object') {
      return createBridgeSession()
    }
    const validIds = new Set(MASTERCLASS_BRIDGES.flatMap((bridge) => bridge.questions.map((item) => item.id)))
    const responses = Object.fromEntries(
      Object.entries(parsed.responses).filter(([id, value]) => validIds.has(id) && isResponse(value)),
    )
    return { version: 1, responses, updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : now() }
  } catch {
    return createBridgeSession()
  }
}

export const persistBridgeSession = (session: BridgeSession) => {
  try {
    localStorage.setItem(BRIDGE_STORAGE_KEY, JSON.stringify(session))
  } catch {
    // La experiencia sigue funcionando sin persistencia.
  }
}

const withResponse = (
  session: BridgeSession,
  questionId: string,
  response: BridgeResponse,
): BridgeSession => ({
  version: 1,
  responses: { ...session.responses, [questionId]: response },
  updatedAt: now(),
})

export const selectBridgeAnswer = (
  session: BridgeSession,
  questionId: string,
  selectedId: BridgeSelection,
  correctId: string,
): BridgeSession => withResponse(session, questionId, {
  selectedId,
  correct: selectedId === correctId,
  revealed: false,
  answeredAt: now(),
})

export const revealBridgeAnswer = (session: BridgeSession, questionId: string): BridgeSession => {
  const response = session.responses[questionId]
  if (!response) return session
  return withResponse(session, questionId, { ...response, revealed: true, revealedAt: now() })
}

export const setBridgeConfidence = (
  session: BridgeSession,
  questionId: string,
  confidence: BridgeConfidence,
): BridgeSession => {
  const response = session.responses[questionId]
  if (!response?.revealed) return session
  return withResponse(session, questionId, { ...response, confidence })
}

export const resetBridgeAnswer = (session: BridgeSession, questionId: string): BridgeSession => {
  const responses = { ...session.responses }
  delete responses[questionId]
  return { version: 1, responses, updatedAt: now() }
}

export const bridgeSessionMetrics = (session: BridgeSession) => {
  const questions = MASTERCLASS_BRIDGES.flatMap((bridge) => bridge.questions)
  const completed = questions.filter((item) => session.responses[item.id]?.confidence).length
  const correct = questions.filter((item) => session.responses[item.id]?.confidence && session.responses[item.id]?.correct).length
  const sureWrong = questions.filter((item) => {
    const response = session.responses[item.id]
    return response?.confidence === 'sure' && !response.correct
  }).length
  const weakQuestionIds = questions.filter((item) => {
    const response = session.responses[item.id]
    return response?.confidence && (!response.correct || response.confidence !== 'sure')
  }).map((item) => item.id)
  return {
    total: questions.length,
    completed,
    correct,
    sureWrong,
    weakQuestionIds,
    score: completed ? Math.round((correct / completed) * 100) : 0,
  }
}

export const isBridgeComplete = (session: BridgeSession, bridgeId: string) => {
  const bridge = MASTERCLASS_BRIDGES.find((item) => item.id === bridgeId)
  return Boolean(bridge?.questions.every((item) => session.responses[item.id]?.confidence))
}
