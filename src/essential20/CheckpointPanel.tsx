import { ESSENTIAL_CHECKPOINTS, ESSENTIAL_SCENES } from './data'
import type { EssentialScene } from './types'
import { ClassroomTimer } from './ClassroomTimer'

export function CheckpointPanel({
  scene,
  classroom = false,
  complete,
  onComplete,
}: {
  scene: EssentialScene
  classroom?: boolean
  complete: boolean
  onComplete: () => void
}) {
  const checkpoint = ESSENTIAL_CHECKPOINTS[scene.act]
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
          <span>Rúbrica de decisión</span>
          <ol>
            {checkpoint.rubric.map((criterion) => <li key={criterion}>{criterion}</li>)}
          </ol>
        </article>
      </div>

      <button
        className="e20-primary-button e20-checkpoint-complete"
        type="button"
        data-complete={complete || undefined}
        onClick={onComplete}
        disabled={complete}
      >
        {complete ? 'Checkpoint completado' : 'Completar checkpoint'}
      </button>
    </section>
  )
}
