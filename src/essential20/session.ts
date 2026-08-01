import type { Confidence, FlashcardOption } from '../flashcards/types'
import { ESSENTIAL_SCENES } from './data'
import type {
  EssentialMode,
  EssentialProgress,
  EssentialState,
  PilotAEC,
  PilotStatus,
} from './types'

export const ESSENTIAL_STORAGE_KEY = 'aecode.ia.essentials.v1'

const EMPTY_PILOT: PilotAEC = {
  proceso: '',
  entrada: '',
  salida: '',
  evidencia: '',
  limiteHumano: '',
  responsable: '',
  metrica: '',
}

const EMPTY_STATE: EssentialState = {
  version: 3,
  mode: 'individual',
  scenes: {},
  lastScene: 1,
  pilot: EMPTY_PILOT,
}

const PILOT_MINIMUM_FIELDS: readonly (keyof PilotAEC)[] = [
  'proceso',
  'evidencia',
  'limiteHumano',
  'responsable',
  'metrica',
]

export function getEssentialPilotStatus(pilot: PilotAEC): PilotStatus {
  const completedFields = Object.values(pilot).filter((value) => value.trim()).length
  if (completedFields === 0) return 'empty'
  return PILOT_MINIMUM_FIELDS.every((field) => pilot[field].trim()) ? 'ready' : 'in-progress'
}

export function isEssentialJourneyComplete(state: EssentialState): boolean {
  const everySceneRevealed = ESSENTIAL_SCENES.every((scene) => state.scenes[scene.id]?.revealed)
  const everyCheckpointComplete = ESSENTIAL_SCENES
    .filter((scene) => scene.checkpoint)
    .every((scene) => state.scenes[scene.id]?.checkpointComplete)
  return everySceneRevealed &&
    everyCheckpointComplete &&
    getEssentialPilotStatus(state.pilot) === 'ready'
}

function withDerivedCompletion(state: EssentialState, previousCompletedAt?: string): EssentialState {
  return {
    ...state,
    completedAt: isEssentialJourneyComplete(state)
      ? previousCompletedAt ?? state.completedAt ?? new Date().toISOString()
      : undefined,
  }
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
    (progress.confidence === undefined || validConfidence(progress.confidence)) &&
    (progress.checkpointComplete === undefined || typeof progress.checkpointComplete === 'boolean') &&
    (progress.reflection === undefined || typeof progress.reflection === 'string') &&
    (
      progress.checkpointChecks === undefined ||
      (
        Array.isArray(progress.checkpointChecks) &&
        progress.checkpointChecks.length === 3 &&
        progress.checkpointChecks.every((checked) => typeof checked === 'boolean')
      )
    )
  )
}

export function loadEssentialState(): EssentialState {
  try {
    const raw = localStorage.getItem(ESSENTIAL_STORAGE_KEY)
    if (!raw) return { ...EMPTY_STATE }
    const parsed = JSON.parse(raw) as Partial<Omit<EssentialState, 'version'>> & { version?: number }
    if (
      (parsed.version !== 1 && parsed.version !== 2 && parsed.version !== 3) ||
      !parsed.scenes ||
      typeof parsed.scenes !== 'object'
    ) {
      return { ...EMPTY_STATE }
    }
    const validIds = new Set(ESSENTIAL_SCENES.map((scene) => scene.id))
    const scenes = Object.fromEntries(
      Object.entries(parsed.scenes)
        .filter(([id, progress]) => validIds.has(id) && validProgress(progress))
        .map(([id, progress]) => {
          const safeProgress = progress as EssentialProgress
          return [
            id,
            {
              ...safeProgress,
              reflection: safeProgress.reflection?.slice(0, 280),
              checkpointChecks: safeProgress.checkpointChecks
                ? [...safeProgress.checkpointChecks]
                : undefined,
            },
          ]
        }),
    )
    const rawPilot = parsed.pilot && typeof parsed.pilot === 'object' ? parsed.pilot : {}
    const pilot = Object.fromEntries(
      Object.keys(EMPTY_PILOT).map((key) => {
        const value = (rawPilot as Record<string, unknown>)[key]
        return [key, typeof value === 'string' ? value.slice(0, 1200) : '']
      }),
    ) as unknown as PilotAEC
    const migrated = {
      version: 3,
      mode: parsed.mode === 'classroom' ? 'classroom' : 'individual',
      scenes,
      lastScene: Math.max(1, Math.min(20, Number(parsed.lastScene) || 1)),
      pilot,
    } satisfies EssentialState
    const normalized = withDerivedCompletion(
      migrated,
      typeof parsed.completedAt === 'string' ? parsed.completedAt : undefined,
    )
    const serialized = JSON.stringify(normalized)
    if (serialized !== raw) localStorage.setItem(ESSENTIAL_STORAGE_KEY, serialized)
    return normalized
  } catch {
    return { ...EMPTY_STATE }
  }
}

export function saveEssentialState(state: EssentialState): EssentialState {
  const next = withDerivedCompletion(state)
  try {
    localStorage.setItem(ESSENTIAL_STORAGE_KEY, JSON.stringify(next))
  } catch {
    // El deck conserva el estado en memoria si el navegador bloquea almacenamiento.
  }
  return next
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

export function resetEssentialScene(state: EssentialState, sceneId: string): EssentialState {
  if (!state.scenes[sceneId]) return state
  const scenes = { ...state.scenes }
  delete scenes[sceneId]
  return saveEssentialState({ ...state, scenes })
}

export function completeEssentialCheckpoint(state: EssentialState, sceneId: string): EssentialState {
  const current = state.scenes[sceneId]
  if (
    !current?.revealed ||
    !current.checkpointChecks?.every(Boolean) ||
    !current.reflection?.trim()
  ) return state
  const scenes = {
    ...state.scenes,
    [sceneId]: { ...current, checkpointComplete: true },
  }
  return saveEssentialState({ ...state, scenes })
}

export function setEssentialCheckpointCheck(
  state: EssentialState,
  sceneId: string,
  index: number,
): EssentialState {
  const current = state.scenes[sceneId]
  if (!current?.revealed || index < 0 || index > 2) return state
  const checkpointChecks = [...(current.checkpointChecks ?? [false, false, false])]
  checkpointChecks[index] = !checkpointChecks[index]
  return saveEssentialState({
    ...state,
    scenes: {
      ...state.scenes,
      [sceneId]: { ...current, checkpointChecks },
    },
  })
}

export function saveEssentialReflection(
  state: EssentialState,
  sceneId: string,
  reflection: string,
): EssentialState {
  const current = state.scenes[sceneId]
  if (!current?.revealed) return state
  return saveEssentialState({
    ...state,
    scenes: {
      ...state.scenes,
      [sceneId]: { ...current, reflection: reflection.slice(0, 280) },
    },
  })
}

export function saveEssentialPilot(state: EssentialState, pilot: PilotAEC): EssentialState {
  const safePilot = Object.fromEntries(
    Object.entries(pilot).map(([key, value]) => [key, value.slice(0, 1200)]),
  ) as unknown as PilotAEC
  return saveEssentialState({ ...state, pilot: safePilot })
}

export function resetEssentialState(): EssentialState {
  try {
    localStorage.removeItem(ESSENTIAL_STORAGE_KEY)
  } catch {
    // El estado en memoria igualmente se reinicia.
  }
  return { ...EMPTY_STATE, pilot: { ...EMPTY_PILOT } }
}
