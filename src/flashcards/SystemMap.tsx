import type { Level, LevelScore } from './types'

const SYSTEM_STAGES = [
  { number: '01', name: 'Modelo', action: 'Aprende patrones', concepts: 'IA · ML · Deep Learning' },
  { number: '02', name: 'Contexto', action: 'Interpreta la intención', concepts: 'Tokens · prompts · multimodalidad' },
  { number: '03', name: 'Conocimiento', action: 'Recupera evidencia', concepts: 'Embeddings · atención · RAG' },
  { number: '04', name: 'Acción', action: 'Usa herramientas', concepts: 'Functions · agentes · memoria' },
  { number: '05', name: 'Control', action: 'Verifica y gobierna', concepts: 'Evals · HITL · MLOps · ROI' },
] as const

const LEVEL_ACTION: Record<Level, string> = {
  basico: 'Distinguir',
  intermedio: 'Comprender',
  avanzado: 'Conectar',
  experto: 'Gobernar',
}

export function LearningSystemMap() {
  return (
    <section className="system-map" aria-labelledby="system-map-title">
      <div className="system-map-heading">
        <div>
          <span className="lab-eyebrow">Mapa del sistema</span>
          <h2 id="system-map-title">La IA útil no es un modelo aislado.</h2>
        </div>
        <p>Es una cadena de decisiones: comprender, encontrar evidencia, actuar con herramientas y verificar antes de escalar.</p>
      </div>
      <div className="system-path" role="img" aria-label="Mapa de cinco capas: modelo, contexto, conocimiento, acción y control">
        {SYSTEM_STAGES.map((stage, index) => (
          <div className="system-stage" key={stage.name} aria-hidden="true">
            <span className="system-stage-number">{stage.number}</span>
            <span className="system-stage-node"><i /></span>
            <strong>{stage.name}</strong>
            <b>{stage.action}</b>
            <small>{stage.concepts}</small>
            {index < SYSTEM_STAGES.length - 1 && <span className="system-stage-arrow">→</span>}
          </div>
        ))}
      </div>
      <p className="system-map-note"><span>20</span> conceptos conectados para pasar de reconocer términos a diseñar sistemas confiables.</p>
    </section>
  )
}

export function MasteryPath({ scores }: { scores: LevelScore[] }) {
  return (
    <section className="mastery-path" aria-labelledby="mastery-path-title">
      <div className="mastery-path-heading">
        <div>
          <span className="lab-eyebrow">Mapa de criterio</span>
          <h2 id="mastery-path-title">Tu siguiente salto está visible.</h2>
        </div>
        <p>La progresión no mide memoria: mide la capacidad de distinguir, comprender, conectar y gobernar decisiones de IA.</p>
      </div>
      <div className="mastery-rail">
        {scores.map((score, index) => (
          <article className="mastery-stop" key={score.level} style={{ '--mastery': `${score.percentage}%` } as React.CSSProperties}>
            <div className="mastery-stop-top">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <b>{score.percentage}%</b>
            </div>
            <div className="mastery-meter" aria-hidden="true"><span /></div>
            <strong>{LEVEL_ACTION[score.level]}</strong>
            <small>{score.correct}/{score.total} respuestas correctas</small>
          </article>
        ))}
      </div>
    </section>
  )
}

export function ConceptAxis({ cardNumber }: { cardNumber: number }) {
  const stageIndex = cardNumber <= 5 ? 0 : cardNumber <= 10 ? 1 : cardNumber <= 13 ? 2 : cardNumber <= 15 ? 3 : 4
  const stage = SYSTEM_STAGES[stageIndex]
  return (
    <span className="concept-axis" aria-label={`Capa del sistema: ${stage.name}`}>
      <i aria-hidden="true" /> {stage.name} · {stage.action}
    </span>
  )
}
