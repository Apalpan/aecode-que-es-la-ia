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
}

export interface EssentialState {
  version: 1
  mode: EssentialMode
  scenes: Record<string, EssentialProgress>
  lastScene: number
  completedAt?: string
}
