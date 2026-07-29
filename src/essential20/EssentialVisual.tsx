import type { EssentialScene, EssentialVisualGrammar } from './types'

const LABELS: Record<EssentialScene['visualKind'], readonly string[]> = {
  system: ['Entrada', 'Patrón', 'Objetivo', 'Salida'],
  learning: ['Datos', 'Entrenar', 'Modelo', 'Predecir'],
  layers: ['Píxeles', 'Rasgos', 'Formas', 'Objetos'],
  contrast: ['Estimar', 'Crear'],
  lifecycle: ['Entrenamiento', 'Modelo listo', 'Inferencia'],
  tokens: ['Texto', 'Tokens', 'Relaciones', 'Siguiente token'],
  context: ['Instrucción', 'Evidencia', 'Formato', 'Límites'],
  multimodal: ['Imagen', 'Texto', 'Audio', 'Evidencia'],
  semantic: ['casco', 'protección', 'seguridad', 'cronograma'],
  grounding: ['Afirmación', 'Fuente', 'Fragmento', 'Verificar'],
  attention: ['Contexto', 'Peso', 'Relación', 'Representación'],
  retrieval: ['Pregunta', 'Buscar', 'Contexto', 'Responder'],
  strategy: ['Conducta estable', 'Conocimiento vivo'],
  tool: ['Intención', 'Esquema', 'Permiso', 'Resultado'],
  agent: ['Observar', 'Planificar', 'Actuar', 'Comprobar'],
  evaluation: ['Recuperación', 'Respuesta', 'Evidencia', 'Tarea'],
  handoff: ['Incertidumbre', 'Umbral', 'Responsable', 'Registro'],
  guardrails: ['Dato externo', 'Aislar', 'Validar', 'Acción mínima'],
  monitoring: ['Medir', 'Detectar drift', 'Versionar', 'Rollback'],
  value: ['Proceso', 'Datos', 'Dueño', 'Métrica'],
}

const GRAMMAR: Record<EssentialScene['visualKind'], EssentialVisualGrammar> = {
  system: 'causal',
  learning: 'causal',
  layers: 'layers-cycle',
  contrast: 'comparison',
  lifecycle: 'causal',
  tokens: 'causal',
  context: 'evidence-threshold',
  multimodal: 'layers-cycle',
  semantic: 'comparison',
  grounding: 'evidence-threshold',
  attention: 'layers-cycle',
  retrieval: 'causal',
  strategy: 'comparison',
  tool: 'causal',
  agent: 'layers-cycle',
  evaluation: 'evidence-threshold',
  handoff: 'evidence-threshold',
  guardrails: 'evidence-threshold',
  monitoring: 'layers-cycle',
  value: 'checkpoint-decision',
}

function Arrow() {
  return (
    <svg viewBox="0 0 28 12" aria-hidden="true">
      <path d="M1 6h23M19 1l5 5-5 5" />
    </svg>
  )
}

function Steps({ labels }: { labels: readonly string[] }) {
  return (
    <>
      {labels.map((label, index) => (
        <div className="e20-visual-step" key={label}>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <b>{label}</b>
          {index < labels.length - 1 && <Arrow />}
        </div>
      ))}
    </>
  )
}

export function EssentialVisual({ scene, compact = false }: { scene: EssentialScene; compact?: boolean }) {
  const labels = LABELS[scene.visualKind]
  const grammar: EssentialVisualGrammar = scene.checkpoint ? 'checkpoint-decision' : GRAMMAR[scene.visualKind]

  return (
    <figure
      className="e20-visual"
      data-grammar={grammar}
      data-compact={compact || undefined}
      aria-label={`Diagrama editorial: ${scene.mechanism}`}
    >
      <figcaption>
        <span>Mecanismo</span>
        <strong>{scene.mechanism}</strong>
      </figcaption>

      {grammar === 'causal' && (
        <div className="e20-visual-stage e20-grammar-causal" aria-hidden="true"><Steps labels={labels} /></div>
      )}

      {grammar === 'comparison' && (
        <div className="e20-visual-stage e20-grammar-comparison" aria-hidden="true">
          {labels.map((label, index) => (
            <div key={label}>
              <span>{index === 0 ? 'A' : index === 1 ? 'B' : '·'}</span>
              <strong>{label}</strong>
            </div>
          ))}
          <i>≠</i>
        </div>
      )}

      {grammar === 'layers-cycle' && (
        <div className="e20-visual-stage e20-grammar-layers" aria-hidden="true">
          {labels.map((label, index) => (
            <div key={label}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{label}</strong>
            </div>
          ))}
          <svg viewBox="0 0 120 120"><path d="M27 28A45 45 0 0 1 98 54M93 43l5 11-12 2M93 92A45 45 0 0 1 22 66M27 77l-5-11 12-2" /></svg>
        </div>
      )}

      {grammar === 'evidence-threshold' && (
        <div className="e20-visual-stage e20-grammar-evidence" aria-hidden="true">
          <div className="e20-evidence-chain"><Steps labels={labels} /></div>
          <div className="e20-threshold">
            <span>Umbral</span>
            <strong>{scene.visualKind === 'handoff' ? 'Escalar' : scene.visualKind === 'guardrails' ? 'Permitir' : 'Confiar'}</strong>
          </div>
        </div>
      )}

      {grammar === 'checkpoint-decision' && (
        <div className="e20-visual-stage e20-grammar-decision" aria-hidden="true">
          <div>
            <span>Señales</span>
            <strong>{labels.slice(0, 2).join(' + ')}</strong>
          </div>
          <i>→</i>
          <div>
            <span>Decisión</span>
            <strong>{labels.slice(2).join(' + ')}</strong>
          </div>
          <small>Verificar antes de escalar</small>
        </div>
      )}

      <p><span>Contraste</span>{scene.contrast}</p>
    </figure>
  )
}
