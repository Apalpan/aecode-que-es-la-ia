export const LEVELS = ['basico', 'intermedio', 'avanzado', 'experto'] as const

export type Level = (typeof LEVELS)[number]
export type StudyScope = Level | 'all' | 'review'
export type StudyMode = 'practice' | 'classroom'
export type Confidence = 'sure' | 'doubt' | 'unknown'

export interface FlashcardOption {
  id: 'a' | 'b' | 'c' | 'd'
  label: string
}

export interface FlashcardAnalysis {
  definition: string
  whyCorrect: string
  distractors: Record<string, string>
}

export interface Flashcard {
  id: string
  number: number
  level: Level
  concept: string
  question: string
  options: FlashcardOption[]
  correctId: FlashcardOption['id']
  analysis: FlashcardAnalysis
  aecExample: string
  memoryRule: string
  source: string
}

export interface SessionAnswer {
  selectedId: FlashcardOption['id'] | 'unknown'
  correct: boolean
  confidence?: Confidence
  answeredAt: string
}

export interface StudySession {
  version: 1
  id: string
  mode: StudyMode
  scope: StudyScope
  order: string[]
  cursor: number
  seed: number
  shuffle: boolean
  answers: Record<string, SessionAnswer>
  startedAt: string
  completedAt?: string
}

export interface PersistentState {
  version: 1
  session?: StudySession
  history: Record<string, SessionAnswer>
}

export interface LevelScore {
  level: Level
  correct: number
  total: number
  percentage: number
}
