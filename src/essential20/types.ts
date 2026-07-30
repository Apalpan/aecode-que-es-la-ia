import type { Confidence, Flashcard, FlashcardOption } from '../flashcards/types'

export type EssentialVisualKind =
  | 'system'
  | 'learning'
  | 'layers'
  | 'contrast'
  | 'lifecycle'
  | 'tokens'
  | 'context'
  | 'multimodal'
  | 'semantic'
  | 'grounding'
  | 'attention'
  | 'retrieval'
  | 'strategy'
  | 'tool'
  | 'agent'
  | 'evaluation'
  | 'handoff'
  | 'guardrails'
  | 'monitoring'
  | 'value'

export type EssentialMode = 'individual' | 'classroom'
export type ClassroomBeat = 0 | 1 | 2 | 3
export type PilotStatus = 'empty' | 'in-progress' | 'ready'
export type EssentialVisualGrammar = 'causal' | 'comparison' | 'layers-cycle' | 'evidence-threshold' | 'checkpoint-decision'

export interface EssentialAct {
  id: string
  number: 1 | 2 | 3 | 4
  title: string
  shortTitle: string
  promise: string
}

export interface EssentialMetadata {
  id: string
  number: number
  act: EssentialAct['number']
  flashcardId: string
  thesis: string
  mechanism: string
  contrast: string
  visualKind: EssentialVisualKind
  checkpoint: boolean
}

export interface EssentialScene extends EssentialMetadata {
  actMeta: EssentialAct
  card: Flashcard
}

export interface EssentialProgress {
  selectedId: FlashcardOption['id']
  revealed: boolean
  confidence?: Confidence
  answeredAt: string
  checkpointComplete?: boolean
  checkpointChecks?: readonly boolean[]
  reflection?: string
}

export interface ClassroomSession {
  sceneId: string
  beat: ClassroomBeat
  votes: Record<FlashcardOption['id'], number>
  majorityId?: FlashcardOption['id']
  revealed: boolean
  showVotes: boolean
  checkpointComplete: boolean
  checkpointChecks: readonly [boolean, boolean, boolean]
  groupReflection: string
}

export interface PilotAEC {
  proceso: string
  entrada: string
  salida: string
  evidencia: string
  limiteHumano: string
  responsable: string
  metrica: string
}

export interface EssentialCheckpoint {
  act: EssentialAct['number']
  title: string
  prompt: string
  aecCase: string
  rubric: readonly [string, string, string]
}

export interface EssentialState {
  version: 3
  mode: EssentialMode
  scenes: Record<string, EssentialProgress>
  lastScene: number
  pilot: PilotAEC
  completedAt?: string
}
