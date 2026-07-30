import { ESSENTIAL_CHECKPOINTS, ESSENTIAL_SCENES } from './data'
import type { EssentialScene } from './types'
import { ClassroomTimer } from './ClassroomTimer'

export function CheckpointPanel({
  scene,
  classroom = false,
  complete,
  checks,
  reflection,
  onToggleCriterion,
  onReflection,
  onComplete,
}: {
  scene: EssentialScene
  classroom?: boolean
  complete: boolean
  checks: readonly boolean[]
  reflection: string
  onToggleCriterion: (index: number) => void
  onReflection: (value: string) => void
  onComplete: () => void
}) {
  const checkpoint = ESSENTIAL_CHECKPOINTS[scene.act]
  const ready = checks.every(Boolean) && Boolean(reflection.trim())
  const actConcepts = ESSENTIAL_SCENES
    .filter((item) => item.act === scene.act)
    .map((item) => item.card.concept)

  return (
    <section className="e20-checkpoint" aria-labelledby={`e20-checkpoint-${scene.act}`}>
      <header>
        <div>
          <span>Checkpoint · Acto {scene.act}</span>
          <h2 id={`e20-checkpoint-${scene.act}`}>{checkpoint.title}</h2>
          <p>{checkpoint.prompt}</p>
        </div>
        {classroom && <ClassroomTimer />}
      </header>

      <div className="e20-checkpoint-body">
        <div className="e20-checkpoint-concepts" aria-label="Cinco conceptos del acto">
          {actConcepts.map((concept, index) => (
            <span key={concept}><i>{index + 1}</i>{concept}</span>
          ))}
        </div>
        <article>
          <span>Caso AEC</span>
          <p>{checkpoint.aecCase}</p>
        </article>
        <article className="e20-checkpoint-rubric">
          <span>Interacción 05 · Rúbrica de decisión</span>
          <ol>
            {checkpoint.rubric.map((criterion, index) => (
              <li key={criterion}>
                <button
                  type="button"
                  aria-pressed={checks[index]}
                  data-checked={checks[index] || undefined}
                  onClick={() => onToggleCriterion(index)}
                >
                  <i>{checks[index] ? '✓' : index + 1}</i>
                  <span>{criterion}</span>
                </button>
              </li>
            ))}
          </ol>
        </article>
      </div>

      {classroom && (
        <label className="e20-checkpoint-evidence">
          <span>Evidencia de la sala</span>
          <input
            type="text"
            maxLength={280}
            value={reflection}
            placeholder="Resume la decisión del grupo en una frase."
            onChange={(event) => onReflection(event.target.value)}
          />
        </label>
      )}

      <button
        className="e20-primary-button e20-checkpoint-complete"
        type="button"
        data-complete={complete || undefined}
        onClick={onComplete}
        disabled={complete || !ready}
      >
        {complete ? 'Checkpoint completado' : ready ? 'Completar checkpoint' : 'Marca 3 criterios y registra evidencia'}
      </button>
    </section>
  )
}
