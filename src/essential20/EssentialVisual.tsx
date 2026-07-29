import type { EssentialScene } from './types'

const LABELS: Record<EssentialScene['visualKind'], readonly string[]> = {
  system: ['Entrada', 'Patrón', 'Objetivo', 'Salida'],
  learning: ['Datos', 'Entrenar', 'Modelo', 'Predecir'],
  layers: ['Píxeles', 'Rasgos', 'Formas', 'Objetos'],
  contrast: ['Estimar', 'Crear'],
  lifecycle: ['Entrenamiento', 'Modelo listo', 'Inferencia'],
  tokens: ['Un', 'modelo', 'lee', 'tokens', 'en', 'secuencia'],
  context: ['Instrucción', 'Evidencia', 'Formato', 'Límites'],
  multimodal: ['Imagen', 'Texto', 'Audio', 'Evidencia'],
  semantic: ['casco', 'protección', 'seguridad', 'cronograma'],
  grounding: ['Afirmación', 'Fuente', 'Fragmento', 'Verificar'],
  attention: ['La', 'excepción', 'no', 'procede', 'aquí'],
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

function Arrow() {
  return (
    <svg viewBox="0 0 28 12" aria-hidden="true">
      <path d="M1 6h23M19 1l5 5-5 5" />
    </svg>
  )
}

export function EssentialVisual({ scene }: { scene: EssentialScene }) {
  const labels = LABELS[scene.visualKind]
  const isContrast = scene.visualKind === 'contrast' || scene.visualKind === 'strategy'
  const isSemantic = scene.visualKind === 'semantic'
  const isLayers = scene.visualKind === 'layers' || scene.visualKind === 'guardrails'
  const isLoop = scene.visualKind === 'agent' || scene.visualKind === 'monitoring'

  return (
    <figure
      className="e20-visual"
      data-visual={scene.visualKind}
      aria-label={`Diagrama editorial: ${scene.mechanism}`}
    >
      <figcaption>
        <span>Mecanismo</span>
        <strong>{scene.mechanism}</strong>
      </figcaption>

      <div
        className={[
          'e20-visual-stage',
          isContrast ? 'is-contrast' : '',
          isSemantic ? 'is-semantic' : '',
          isLayers ? 'is-layers' : '',
          isLoop ? 'is-loop' : '',
        ].filter(Boolean).join(' ')}
        aria-hidden="true"
      >
        {labels.map((label, index) => (
          <div className="e20-visual-step" key={label} style={{ '--step-index': index } as React.CSSProperties}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <b>{label}</b>
            {index < labels.length - 1 && <Arrow />}
          </div>
        ))}
      </div>

      <p><span>Contraste</span>{scene.contrast}</p>
    </figure>
  )
}
