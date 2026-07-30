import type { FlashcardOption } from '../flashcards/types'
import type { EssentialScene } from './types'

export function DecisionTools({
  scene,
  hintOpen,
  eliminatedId,
  disabled,
  onHint,
  onEliminate,
}: {
  scene: EssentialScene
  hintOpen: boolean
  eliminatedId?: FlashcardOption['id']
  disabled: boolean
  onHint: () => void
  onEliminate: () => void
}) {
  const eliminated = scene.card.options.find((option) => option.id === eliminatedId)

  return (
    <aside className="e20-decision-tools" aria-label="Ayudas de aprendizaje">
      <div>
        <span>Interacción 02 · Reduce incertidumbre</span>
        <p>Activa una ayuda sin revelar la respuesta.</p>
      </div>
      <div className="e20-decision-tool-actions">
        <button
          type="button"
          className="e20-tool-pill"
          aria-pressed={hintOpen}
          disabled={disabled}
          onClick={onHint}
        >
          <span>H</span> {hintOpen ? 'Ocultar pista' : 'Pista'}
        </button>
        <button
          type="button"
          className="e20-tool-pill"
          disabled={disabled || Boolean(eliminatedId)}
          onClick={onEliminate}
        >
          <span>X</span> {eliminated ? `${eliminated.id.toUpperCase()} descartada` : 'Descartar una'}
        </button>
      </div>
      {hintOpen && (
        <p className="e20-hint" role="status">
          <strong>Pista de mecanismo:</strong> busca la alternativa que mejor represente “{scene.mechanism.replace(/\.$/, '')}”.
        </p>
      )}
    </aside>
  )
}

export function EvidencePrompt({
  scene,
  reflection,
  lensOpen,
  onToggleLens,
  onReflection,
}: {
  scene: EssentialScene
  reflection: string
  lensOpen: boolean
  onToggleLens: () => void
  onReflection: (value: string) => void
}) {
  const reflectionId = `e20-reflection-${scene.id}`

  return (
    <section className="e20-evidence-prompt" aria-labelledby={`${reflectionId}-title`}>
      <header>
        <div>
          <span>Interacciones 03–04 · Compara y explica</span>
          <h3 id={`${reflectionId}-title`}>Convierte la respuesta en criterio propio.</h3>
        </div>
        <button
          type="button"
          className="e20-tool-pill"
          aria-expanded={lensOpen}
          aria-controls={`${reflectionId}-lens`}
          onClick={onToggleLens}
        >
          <span>C</span> {lensOpen ? 'Cerrar comparación' : 'Comparar'}
        </button>
      </header>

      {lensOpen && (
        <div className="e20-decision-lens" id={`${reflectionId}-lens`}>
          <article>
            <span>Sí orienta la decisión</span>
            <p>{scene.thesis}</p>
          </article>
          <article>
            <span>No debe confundirse con</span>
            <p>{scene.contrast}</p>
          </article>
        </div>
      )}

      <label htmlFor={reflectionId}>
        <span>Explícalo en una frase · evidencia breve</span>
        <textarea
          id={reflectionId}
          rows={2}
          maxLength={280}
          value={reflection}
          placeholder="Ej. Lo usaría cuando… y lo validaría mediante…"
          onChange={(event) => onReflection(event.target.value)}
        />
        <small>{reflection.trim().length ? `${reflection.length}/280 caracteres` : 'Presiona E para escribir.'}</small>
      </label>
    </section>
  )
}
