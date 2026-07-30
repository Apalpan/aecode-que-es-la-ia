import type { FlashcardOption } from '../flashcards/types'

export type ClassroomVoteCounts = Record<FlashcardOption['id'], number>

export const EMPTY_CLASSROOM_VOTES: ClassroomVoteCounts = {
  a: 0,
  b: 0,
  c: 0,
  d: 0,
}

export function ClassroomVoteControls({
  votes,
  show,
  onToggle,
  onReset,
}: {
  votes: ClassroomVoteCounts
  show: boolean
  onToggle: () => void
  onReset: () => void
}) {
  const total = Object.values(votes).reduce((sum, value) => sum + value, 0)

  return (
    <div className="e20-vote-controls" aria-label="Controles de votación del aula">
      <div>
        <span>Interacción 03 · Votación de sala</span>
        <strong>{total} {total === 1 ? 'voto' : 'votos'}</strong>
      </div>
      <button type="button" className="e20-tool-pill" aria-pressed={show} onClick={onToggle}>
        {show ? 'Ocultar conteo' : 'Mostrar conteo'}
      </button>
      <button type="button" className="e20-tool-pill" disabled={!total} onClick={onReset}>
        Reiniciar votos
      </button>
    </div>
  )
}

export function ClassroomVoteResults({
  votes,
  labels,
  correctId,
}: {
  votes: ClassroomVoteCounts
  labels: readonly FlashcardOption[]
  correctId: FlashcardOption['id']
}) {
  const total = Object.values(votes).reduce((sum, value) => sum + value, 0)

  return (
    <div className="e20-vote-results" aria-label="Resultado de la votación">
      {labels.map((option) => {
        const count = votes[option.id]
        const percent = total ? Math.round((count / total) * 100) : 0
        return (
          <div key={option.id} data-correct={option.id === correctId || undefined}>
            <span>{option.id.toUpperCase()}</span>
            <i aria-hidden="true"><b style={{ width: `${percent}%` }} /></i>
            <strong>{count} · {percent}%</strong>
          </div>
        )
      })}
    </div>
  )
}
