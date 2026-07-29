import type { Confidence, FlashcardOption } from '../flashcards/types'
import { ESSENTIAL_SCENES } from './data'
import type { EssentialMode, EssentialProgress, EssentialState } from './types'

export const ESSENTIAL_STORAGE_KEY = 'aecode.ia.essentials.v1'

const EMPTY_STATE: EssentialState = {
  version: 1,
  mode: 'individual',
  scenes: {},
  lastScene: 1,
}

function validOption(value: unknown): value is FlashcardOption['id'] {
  return value === 'a' || value === 'b' || value === 'c' || value === 'd'
}

function validConfidence(value: unknown): value is Confidence {
  return value === 'sure' || value === 'doubt' || value === 'unknown'
}

function validProgress(value: unknown): value is EssentialProgress {
  if (!value || typeof value !== 'object') return false
  const progress = value as Partial<EssentialProgress>
  return (
    validOption(progress.selectedId) &&
    typeof progress.revealed === 'boolean' &&
    typeof progress.answeredAt === 'string' &&
    (progress.confidence === undefined || validConfidence(progress.confidence))
  )
}

export function loadEssentialState(): EssentialState {
  try {
    const raw = localStorage.getItem(ESSENTIAL_STORAGE_KEY)
    if (!raw) return { ...EMPTY_STATE }
    const parsed = JSON.parse(raw) as Partial<EssentialState>
    if (parsed.version !== 1 || !parsed.scenes || typeof parsed.scenes !== 'object') {
      return { ...EMPTY_STATE }
    }
    const validIds = new Set(ESSENTIAL_SCENES.map((scene) => scene.id))
    const scenes = Object.fromEntries(
      Object.entries(parsed.scenes).filter(([id, progress]) => validIds.has(id) && validProgress(progress)),
    )
    return {
      version: 1,
      mode: parsed.mode === 'classroom' ? 'classroom' : 'individual',
      scenes,
      lastScene: Math.max(1, Math.min(20, Number(parsed.lastScene) || 1)),
      completedAt: typeof parsed.completedAt === 'string' ? parsed.completedAt : undefined,
    }
  } catch {
    return { ...EMPTY_STATE }
  }
}

export function saveEssentialState(state: EssentialState): EssentialState {
  try {
    localStorage.setItem(ESSENTIAL_STORAGE_KEY, JSON.stringify(state))
  } catch {
    // El deck conserva el estado en memoria si el navegador bloquea almacenamiento.
  }
  return state
}

export function selectEssentialAnswer(
  state: EssentialState,
  sceneId: string,
  selectedId: FlashcardOption['id'],
): EssentialState {
  const current = state.scenes[sceneId]
  if (current?.revealed) return state
  return saveEssentialState({
    ...state,
    scenes: {
      ...state.scenes,
      [sceneId]: {
        selectedId,
        revealed: false,
        answeredAt: current?.answeredAt ?? new Date().toISOString(),
      },
    },
  })
}

export function revealEssentialAnswer(state: EssentialState, sceneId: string): EssentialState {
  const current = state.scenes[sceneId]
  if (!current || current.revealed) return state
  return saveEssentialState({
    ...state,
    scenes: {
      ...state.scenes,
      [sceneId]: { ...current, revealed: true },
    },
  })
}

export function setEssentialConfidence(
  state: EssentialState,
  sceneId: string,
  confidence: Confidence,
): EssentialState {
  const current = state.scenes[sceneId]
  if (!current?.revealed) return state
  return saveEssentialState({
    ...state,
    scenes: {
      ...state.scenes,
      [sceneId]: { ...current, confidence },
    },
  })
}

export function setEssentialMode(state: EssentialState, mode: EssentialMode): EssentialState {
  return saveEssentialState({ ...state, mode })
}

export function rememberEssentialScene(state: EssentialState, lastScene: number): EssentialState {
  if (state.lastScene === lastScene) return state
  return saveEssentialState({ ...state, lastScene })
}

export function completeEssentialDeck(state: EssentialState): EssentialState {
  return saveEssentialState({ ...state, completedAt: new Date().toISOString() })
}

export function resetEssentialState(): EssentialState {
  try {
    localStorage.removeItem(ESSENTIAL_STORAGE_KEY)
  } catch {
    // El estado en memoria igualmente se reinicia.
  }
  return { ...EMPTY_STATE }
}
