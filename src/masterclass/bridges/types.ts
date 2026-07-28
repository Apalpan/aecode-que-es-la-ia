export type BridgeConfidence = 'sure' | 'unsure' | 'guess'
export type BridgeQuestionKind = 'recall' | 'contrast' | 'mechanism' | 'transfer'
export type BridgeSelection = string | 'unknown'

export type BridgeOption = {
  id: string
  label: string
  analysis: string
}

export type BridgeQuestion = {
  id: string
  kind: BridgeQuestionKind
  conceptRefs: number[]
  prompt: string
  options: BridgeOption[]
  correctId: string
  whyCorrect: string
  aecTransfer: string
  memoryRule: string
  source: string
}

export type BridgeCheckpoint = {
  id: string
  number: number
  afterConcept: number
  title: string
  objective: string
  recap: string
  questions: BridgeQuestion[]
}

export type BridgeResponse = {
  selectedId: BridgeSelection
  revealed: boolean
  correct: boolean
  confidence?: BridgeConfidence
  answeredAt: string
  revealedAt?: string
}

export type BridgeSession = {
  version: 1
  responses: Record<string, BridgeResponse>
  updatedAt: string
}
