import { ESSENTIAL_ACTS, ESSENTIAL_SCENES } from './data'
import type { EssentialMode, EssentialState } from './types'

export function CoverView({
  state,
  onStart,
  onResults,
}: {
  state: EssentialState
  onStart: (mode: EssentialMode) => void
  onResults: () => void
}) {
  const revealed = ESSENTIAL_SCENES.filter((scene) => state.scenes[scene.id]?.revealed).length
  const checkpoints = ESSENTIAL_SCENES.filter((scene) => scene.checkpoint && state.scenes[scene.id]?.checkpointComplete).length

  return (
    <main className="e20-cover" id="essential20-main">
      <section className="e20-cover-hero">
        <div className="e20-cover-copy">
          <span className="e20-cover-kicker">AECODE · IA aplicada al sector AEC</span>
          <h1>Una respuesta convincente<br /><em>puede estar equivocada.</em></h1>
          <p className="e20-cover-promise">En 30 minutos podrás distinguir 20 conceptos y diseñar un primer caso de IA confiable.</p>
          <div className="e20-cover-tension">
            <span>Tensión</span>
            <p>El riesgo no es no usar IA. Es confiar en una salida sin comprender el modelo, la evidencia, los límites y el responsable.</p>
          </div>
          <div className="e20-cover-actions">
            <button className="e20-primary-button" type="button" onClick={() => onStart('individual')}>
              Empezar individual
            </button>
            <button className="e20-secondary-button" type="button" onClick={() => onStart('classroom')}>
              Abrir modo aula
            </button>
            {(revealed > 0 || state.completedAt) && (
              <button className="e20-text-button" type="button" onClick={onResults}>Ver resultados</button>
            )}
          </div>
        </div>

        <aside className="e20-cover-outcome" aria-label="Resultado observable">
          <span>Resultado observable</span>
          <strong>Una ficha de piloto AEC</strong>
          <p>Proceso, entrada, salida, evidencia, límite humano, responsable y métrica.</p>
          <dl>
            <div><dt>Conceptos</dt><dd>{revealed}/20</dd></div>
            <div><dt>Checkpoints</dt><dd>{checkpoints}/4</dd></div>
            <div><dt>Producto</dt><dd>1 piloto</dd></div>
          </dl>
        </aside>
      </section>

      <section className="e20-cover-acts" aria-labelledby="e20-cover-map-title">
        <header>
          <span>Modelo mental</span>
          <h2 id="e20-cover-map-title">Cuatro actos. Una decisión confiable.</h2>
        </header>
        <ol>
          {ESSENTIAL_ACTS.map((act) => {
            const completed = ESSENTIAL_SCENES.filter((scene) => scene.act === act.number && state.scenes[scene.id]?.revealed).length
            return (
              <li key={act.id}>
                <span>{String(act.number).padStart(2, '0')}</span>
                <strong>{act.shortTitle}</strong>
                <p>{act.promise}</p>
                <small>{completed}/5 revisados</small>
              </li>
            )
          })}
        </ol>
      </section>
    </main>
  )
}
