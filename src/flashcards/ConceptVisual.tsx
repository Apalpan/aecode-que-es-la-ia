type VisualKind = 'nested' | 'pipeline' | 'split' | 'tokens' | 'cluster' | 'attention' | 'loop' | 'matrix' | 'barrier' | 'trend' | 'decision'

interface VisualSpec {
  kind: VisualKind
  title: string
  label: string
  nodes: string[]
}

const VISUALS: Record<string, VisualSpec> = {
  'inteligencia-artificial': { kind: 'nested', title: 'Familia de sistemas', label: 'IA contiene aprendizaje automático y otros enfoques', nodes: ['IA', 'ML', 'DL', 'GenAI'] },
  'machine-learning': { kind: 'pipeline', title: 'Aprender desde datos', label: 'Los datos históricos se convierten en patrones y luego en una predicción', nodes: ['Histórico', 'Patrón', 'Predicción'] },
  'deep-learning': { kind: 'nested', title: 'Capas de representación', label: 'Una red profunda transforma píxeles en rasgos y luego en una detección', nodes: ['Píxeles', 'Rasgos', 'Capas', 'Detección'] },
  'predictiva-generativa': { kind: 'split', title: 'Dos tipos de salida', label: 'La IA predictiva estima un valor; la generativa crea contenido', nodes: ['Datos', 'Estimar costo', 'Redactar informe'] },
  'entrenamiento-inferencia': { kind: 'pipeline', title: 'Dos momentos distintos', label: 'Primero se entrena un modelo y después se usa con un caso nuevo', nodes: ['Ejemplos', 'Entrenar', 'Modelo', 'Caso nuevo', 'Inferir'] },
  'llm-tokens': { kind: 'tokens', title: 'El texto se vuelve unidades', label: 'El modelo procesa tokens y no páginas completas', nodes: ['El', 'avance', 'de', 'obra', 'es', '42', '%'] },
  'prompt-contexto': { kind: 'pipeline', title: 'Anatomía de una instrucción', label: 'Objetivo, contexto, restricciones, formato y validación forman una instrucción robusta', nodes: ['Objetivo', 'Contexto', 'Límites', 'Formato', 'Validar'] },
  'multimodal-computer-vision': { kind: 'cluster', title: 'Varias señales, un análisis', label: 'Texto, imagen y datos convergen en un mismo sistema', nodes: ['Texto', 'Imagen', 'Datos', 'Modelo', 'Hallazgo'] },
  embeddings: { kind: 'cluster', title: 'Proximidad por significado', label: 'Conceptos similares quedan cerca aunque usen palabras diferentes', nodes: ['casco', 'EPP', 'seguridad', 'presupuesto', 'costo'] },
  'alucinacion-grounding': { kind: 'split', title: 'Plausible no significa verificable', label: 'Una respuesta con evidencia recuperada se separa de una afirmación sin respaldo', nodes: ['Pregunta', 'Sin fuente', 'Con evidencia'] },
  'transformers-atencion': { kind: 'attention', title: 'Relaciones a distancia', label: 'La atención conecta partes relevantes de un documento aunque estén separadas', nodes: ['plazo', 'cláusula', 'riesgo', 'entrega', 'penalidad'] },
  rag: { kind: 'pipeline', title: 'Buscar antes de redactar', label: 'RAG recupera fragmentos relevantes y los entrega al modelo para responder con citas', nodes: ['Pregunta', 'Buscar', 'Fragmentos', 'Generar', 'Citar'] },
  'finetuning-vs-rag': { kind: 'decision', title: 'Comportamiento o conocimiento', label: 'Fine-tuning ajusta un comportamiento estable; RAG aporta información cambiante', nodes: ['Necesidad', 'Estilo estable', 'Datos vigentes', 'Fine-tuning', 'RAG'] },
  'function-calling': { kind: 'pipeline', title: 'Del lenguaje a una acción segura', label: 'La intención se convierte en parámetros estructurados, permisos, ejecución y validación', nodes: ['Intención', 'Parámetros', 'Permiso', 'Herramienta', 'Validar'] },
  'agentes-memoria': { kind: 'loop', title: 'Ciclo agentivo', label: 'Un agente observa, planifica, actúa, verifica y conserva estado', nodes: ['Observar', 'Planificar', 'Actuar', 'Verificar', 'Memoria'] },
  'evaluacion-groundedness': { kind: 'matrix', title: 'Evaluar por dimensiones', label: 'La calidad se comprueba con recuperación, corrección, citas y desempeño de tarea', nodes: ['Recupera', 'Corrige', 'Cita', 'Resuelve'] },
  'incertidumbre-hitl': { kind: 'barrier', title: 'Escalar cuando falta evidencia', label: 'Las decisiones críticas cruzan un umbral de confianza y pasan a revisión humana', nodes: ['Evidencia', 'Confianza', 'Umbral', 'Humano'] },
  'prompt-injection-guardrails': { kind: 'barrier', title: 'Separar datos de instrucciones', label: 'El contenido externo se trata como no confiable antes de acceder a herramientas', nodes: ['Documento', 'Contenido hostil', 'Guardrail', 'Permisos', 'Herramienta'] },
  'drift-mlops': { kind: 'trend', title: 'El desempeño cambia', label: 'MLOps detecta degradación, versiona, reentrena y conserva una vía de retorno', nodes: ['Base', 'Drift', 'Alerta', 'Versión', 'Rollback'] },
  'sistema-gobernanza-roi': { kind: 'decision', title: 'Valor antes que novedad', label: 'Un caso viable conecta problema medible, datos, responsable, riesgo y retorno', nodes: ['Problema', 'Datos', 'Owner', 'Riesgo', 'ROI'] },
}

function NestedVisual({ nodes }: { nodes: string[] }) {
  return <div className="visual-nested">{nodes.map((node, index) => <span key={node} style={{ '--nest': index } as React.CSSProperties}>{node}</span>)}</div>
}

function PipelineVisual({ nodes }: { nodes: string[] }) {
  return <div className="visual-pipeline">{nodes.map((node, index) => <span key={`${node}-${index}`}><b>{node}</b>{index < nodes.length - 1 && <i>→</i>}</span>)}</div>
}

function SplitVisual({ nodes }: { nodes: string[] }) {
  return <div className="visual-split"><span>{nodes[0]}</span><i /><div><b>{nodes[1]}</b><b>{nodes[2]}</b></div></div>
}

function TokenVisual({ nodes }: { nodes: string[] }) {
  return <div className="visual-tokens">{nodes.map((node, index) => <span key={`${node}-${index}`}>{node}<small>{index + 1}</small></span>)}</div>
}

function ClusterVisual({ nodes }: { nodes: string[] }) {
  return <div className="visual-cluster">{nodes.map((node, index) => <span key={node} style={{ '--point': index } as React.CSSProperties}>{node}</span>)}<i /></div>
}

function AttentionVisual({ nodes }: { nodes: string[] }) {
  return (
    <div className="visual-attention">
      <svg viewBox="0 0 460 150" preserveAspectRatio="none"><path d="M38 118 C105 12 173 12 236 118 S350 214 422 38" /><path d="M38 118 C160 158 290 18 422 38" /><path d="M128 38 C210 110 286 118 332 76" /></svg>
      {nodes.map((node, index) => <span key={node} style={{ '--point': index } as React.CSSProperties}>{node}</span>)}
    </div>
  )
}

function LoopVisual({ nodes }: { nodes: string[] }) {
  return <div className="visual-loop"><i />{nodes.map((node, index) => <span key={node} style={{ '--point': index } as React.CSSProperties}>{node}</span>)}</div>
}

function MatrixVisual({ nodes }: { nodes: string[] }) {
  return <div className="visual-matrix">{nodes.map((node, index) => <span key={node}><b>{String(index + 1).padStart(2, '0')}</b>{node}<i style={{ '--fill': `${88 - index * 9}%` } as React.CSSProperties} /></span>)}</div>
}

function BarrierVisual({ nodes }: { nodes: string[] }) {
  return <div className="visual-barrier"><div>{nodes.slice(0, 2).map((node) => <span key={node}>{node}</span>)}</div><i><b>CONTROL</b></i><div>{nodes.slice(2).map((node) => <span key={node}>{node}</span>)}</div></div>
}

function TrendVisual({ nodes }: { nodes: string[] }) {
  return <div className="visual-trend"><svg viewBox="0 0 460 140" preserveAspectRatio="none"><path d="M12 28 C90 24 108 34 174 42 S238 70 292 88 S360 118 448 124" /><line x1="12" y1="86" x2="448" y2="86" /></svg>{nodes.map((node, index) => <span key={node} style={{ '--point': index } as React.CSSProperties}>{node}</span>)}</div>
}

function DecisionVisual({ nodes }: { nodes: string[] }) {
  return <div className="visual-decision"><strong>{nodes[0]}</strong><i /><div>{nodes.slice(1).map((node, index) => <span key={node} data-output={index >= Math.ceil((nodes.length - 1) / 2) || undefined}>{node}</span>)}</div></div>
}

function VisualBody({ spec }: { spec: VisualSpec }) {
  switch (spec.kind) {
    case 'nested': return <NestedVisual nodes={spec.nodes} />
    case 'pipeline': return <PipelineVisual nodes={spec.nodes} />
    case 'split': return <SplitVisual nodes={spec.nodes} />
    case 'tokens': return <TokenVisual nodes={spec.nodes} />
    case 'cluster': return <ClusterVisual nodes={spec.nodes} />
    case 'attention': return <AttentionVisual nodes={spec.nodes} />
    case 'loop': return <LoopVisual nodes={spec.nodes} />
    case 'matrix': return <MatrixVisual nodes={spec.nodes} />
    case 'barrier': return <BarrierVisual nodes={spec.nodes} />
    case 'trend': return <TrendVisual nodes={spec.nodes} />
    case 'decision': return <DecisionVisual nodes={spec.nodes} />
  }
}

export function ConceptVisual({ cardId }: { cardId: string }) {
  const spec = VISUALS[cardId]
  if (!spec) return null
  return (
    <figure className={`concept-visual is-${spec.kind}`} role="img" aria-label={spec.label}>
      <figcaption><span>Modelo mental</span><strong>{spec.title}</strong></figcaption>
      <div className="concept-visual-canvas" aria-hidden="true"><VisualBody spec={spec} /></div>
    </figure>
  )
}
