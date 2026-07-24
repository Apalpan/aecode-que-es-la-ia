import { MASTERCLASS_CONCEPTS } from './concepts.generated.ts'

export type Accent = 'violet' | 'blue' | 'green' | 'amber' | 'red'
export type KnowledgeLayer = 'principle' | 'pattern' | 'architecture' | 'product'

export type VisualKind =
  | 'cover' | 'market' | 'timeline' | 'chess' | 'quote' | 'journey'
  | 'divider' | 'universe' | 'paradigms' | 'compression' | 'tokens' | 'hierarchy'
  | 'features' | 'branches' | 'regression' | 'training' | 'split' | 'overfit' | 'generalize'
  | 'perceptron' | 'network' | 'backprop' | 'scale' | 'embeddings' | 'latent'
  | 'next-token' | 'attention' | 'transformer' | 'alignment' | 'memory' | 'temperature' | 'hallucination'
  | 'generative' | 'diffusion' | 'multimodal'
  | 'pipeline' | 'api' | 'rag' | 'vectors' | 'rag-tune' | 'evals'
  | 'prompt' | 'shots' | 'context' | 'guardrails'
  | 'agent' | 'react' | 'mcp' | 'hitl' | 'multiagent'
  | 'maturity' | 'system-map' | 'aec-rag' | 'vision' | 'vibe' | 'diploma-loop' | 'passport'
  | 'axis' | 'matrix' | 'cycle' | 'layers' | 'scatter' | 'loss' | 'threshold'
  | 'routing' | 'document' | 'aec-cycle' | 'roi' | 'tool-landscape'
  | 'takeaways' | 'closing'

export type MasterclassSlide = {
  id: string
  module: string
  eyebrow: string
  title: string
  lead?: string
  definition?: string
  criterion?: string
  aecExample?: string
  conceptNumber?: number
  blockNumber?: number
  layer?: KnowledgeLayer
  visual: VisualKind
  accent?: Accent
  items?: string[]
  source?: string
  sourceUrl?: string
  note: string
  duration: number
}

export const KNOWLEDGE_LAYERS: Record<KnowledgeLayer, { label: string; short: string; accent: Accent; description: string }> = {
  principle: {
    label: 'Principio durable',
    short: 'Principio',
    accent: 'violet',
    description: 'Explica por qué funciona.',
  },
  pattern: {
    label: 'Patrón de diseño',
    short: 'Patrón',
    accent: 'blue',
    description: 'Explica cómo resolverlo.',
  },
  architecture: {
    label: 'Arquitectura operativa',
    short: 'Arquitectura',
    accent: 'green',
    description: 'Explica cómo hacerlo confiable.',
  },
  product: {
    label: 'Producto y herramienta',
    short: 'Producto',
    accent: 'amber',
    description: 'Explica con qué implementarlo.',
  },
}

export const MASTERCLASS_BLOCKS = [
  { id: '01-fundamentos', title: 'Fundamentos y evolución', promise: 'Definir el territorio sin mezclar capas.' },
  { id: '02-formas', title: 'Formas de IA y relación humana', promise: 'Diseñar autonomía proporcional al riesgo.' },
  { id: '03-datos', title: 'Datos y aprendizaje', promise: 'Convertir evidencia en aprendizaje.' },
  { id: '04-ml-clasico', title: 'Machine Learning clásico', promise: 'Traducir negocio a tareas medibles.' },
  { id: '05-redes-i', title: 'Matemática de redes · I', promise: 'Ver cómo una red transforma señales.' },
  { id: '06-redes-ii', title: 'Matemática de redes · II', promise: 'Entender cómo aprende y generaliza.' },
  { id: '07-generativa', title: 'IA generativa y foundation models', promise: 'Separar base, adaptación y producto.' },
  { id: '08-transformer', title: 'Tokens, Transformer y atención', promise: 'Comprender el lenguaje como representación.' },
  { id: '09-inferencia', title: 'Inferencia y razonamiento', promise: 'Equilibrar calidad, latencia y costo.' },
  { id: '10-multimodal', title: 'Multimodalidad y percepción', promise: 'Conectar lenguaje, visión, voz y sensores.' },
  { id: '11-contexto', title: 'Prompt, contexto, memoria y RAG', promise: 'Diseñar la información disponible.' },
  { id: '12-personalizacion', title: 'Personalización y workspaces', promise: 'Hacer el comportamiento repetible.' },
  { id: '13-agentes', title: 'Arquitectura de agentes', promise: 'Pasar de responder a ejecutar con control.' },
  { id: '14-aplicaciones', title: 'Arquitectura de aplicaciones', promise: 'Convertir capacidad en producto confiable.' },
  { id: '15-despliegue', title: 'Automatización, código y despliegue', promise: 'Operar, versionar y escalar.' },
  { id: '16-gobernanza', title: 'Economía, estrategia y gobernanza', promise: 'Escalar solo lo que crea valor controlado.' },
].map((block, index) => ({
  ...block,
  number: index + 1,
  startIndex: 1 + index * 10,
  endIndex: 10 + index * 10,
}))

const idOverrides: Record<number, string> = {
  34: 'classification',
  50: 'loss',
  71: 'tokens',
  74: 'embeddings',
  75: 'transformer',
  76: 'attention',
  83: 'next-token',
  89: 'model-routing',
  97: 'computer-vision',
  101: 'prompt-engineering',
  109: 'rag',
  110: 'aec-rag',
  121: 'agent-anatomy',
  123: 'agent-loop',
  127: 'mcp',
  153: 'roi',
  156: 'hallucination',
}

const slugify = (value: string) => value
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLocaleLowerCase('es')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')
  .slice(0, 52)

const visualOverrides: Record<number, VisualKind> = {
  1: 'universe',
  2: 'matrix',
  3: 'branches',
  4: 'timeline',
  5: 'paradigms',
  6: 'hierarchy',
  10: 'axis',
  11: 'regression',
  12: 'generative',
  13: 'agent',
  14: 'generative',
  15: 'matrix',
  16: 'system-map',
  17: 'hitl',
  18: 'hitl',
  19: 'guardrails',
  20: 'cycle',
  21: 'document',
  22: 'layers',
  23: 'features',
  24: 'features',
  25: 'paradigms',
  26: 'branches',
  27: 'scatter',
  28: 'next-token',
  29: 'react',
  30: 'layers',
  31: 'regression',
  32: 'regression',
  33: 'threshold',
  34: 'branches',
  35: 'scatter',
  36: 'timeline',
  37: 'threshold',
  38: 'routing',
  39: 'split',
  40: 'evals',
  41: 'perceptron',
  42: 'perceptron',
  43: 'features',
  44: 'threshold',
  45: 'axis',
  46: 'branches',
  47: 'network',
  48: 'network',
  49: 'network',
  50: 'loss',
  51: 'axis',
  52: 'loss',
  53: 'backprop',
  54: 'routing',
  55: 'axis',
  56: 'cycle',
  57: 'overfit',
  58: 'generalize',
  59: 'generalize',
  60: 'axis',
  61: 'generative',
  62: 'hierarchy',
  63: 'scale',
  64: 'next-token',
  65: 'scale',
  66: 'matrix',
  67: 'transformer',
  68: 'training',
  69: 'alignment',
  70: 'alignment',
  71: 'tokens',
  72: 'tokens',
  73: 'tokens',
  74: 'embeddings',
  75: 'transformer',
  76: 'attention',
  77: 'attention',
  78: 'attention',
  79: 'attention',
  80: 'memory',
  81: 'next-token',
  82: 'next-token',
  83: 'next-token',
  84: 'temperature',
  85: 'pipeline',
  86: 'paradigms',
  87: 'react',
  88: 'matrix',
  89: 'routing',
  90: 'axis',
  91: 'universe',
  92: 'multimodal',
  93: 'tokens',
  94: 'document',
  95: 'pipeline',
  96: 'agent',
  97: 'vision',
  98: 'vision',
  99: 'diffusion',
  100: 'aec-cycle',
  101: 'prompt',
  102: 'prompt',
  103: 'guardrails',
  104: 'layers',
  105: 'shots',
  106: 'api',
  107: 'context',
  108: 'memory',
  109: 'rag',
  110: 'aec-rag',
  111: 'rag-tune',
  112: 'scale',
  113: 'rag-tune',
  114: 'tool-landscape',
  115: 'tool-landscape',
  116: 'memory',
  117: 'document',
  118: 'agent',
  119: 'agent',
  120: 'maturity',
  121: 'agent',
  122: 'journey',
  123: 'react',
  124: 'api',
  125: 'vision',
  126: 'passport',
  127: 'mcp',
  128: 'routing',
  129: 'multiagent',
  130: 'branches',
  131: 'api',
  132: 'pipeline',
  133: 'tool-landscape',
  134: 'layers',
  135: 'journey',
  136: 'layers',
  137: 'layers',
  138: 'vectors',
  139: 'system-map',
  140: 'system-map',
  141: 'pipeline',
  142: 'pipeline',
  143: 'pipeline',
  144: 'timeline',
  145: 'vibe',
  146: 'vibe',
  147: 'vibe',
  148: 'document',
  149: 'pipeline',
  150: 'evals',
  151: 'tokens',
  152: 'layers',
  153: 'roi',
  154: 'maturity',
  155: 'maturity',
  156: 'hallucination',
  157: 'matrix',
  158: 'guardrails',
  159: 'system-map',
  160: 'takeaways',
}

const fallbackItems: Record<number, string[]> = {
  1: ['Percibir', 'Aprender', 'Predecir', 'Generar + actuar'],
  2: ['Regla fija', 'Cálculo', 'Automatización', 'Modelo que infiere'],
  6: ['Campo', 'Método', 'Arquitectura', 'Tarea', 'Aplicación'],
  9: ['Capacidad disponible', 'Investigación', 'Proyección', 'Especulación'],
  14: ['Discriminar · separar', 'Generar · sintetizar', 'Evaluar · verificar'],
  15: ['Determinista · regla', 'Probabilístico · distribución', 'Control · umbral'],
  16: ['Datos', 'Modelo', 'Interfaz', 'Herramientas', 'Evaluación'],
  25: ['Algoritmo · procedimiento', 'Entrenamiento · ajuste', 'Modelo · patrón aprendido'],
  40: ['Accuracy', 'Precision', 'Recall', 'F1', 'Costo del error'],
  66: ['Cerrado', 'Open-weight', 'Open source', 'Licencia', 'Operación'],
  86: ['Entrenamiento · ajusta', 'Inferencia · aplica', 'Evaluación · compara'],
  90: ['Latencia', 'Throughput', 'TTFT', 'Costo', 'Experiencia'],
  110: ['Chunking', 'Embeddings', 'Retrieval', 'Reranking', 'Respuesta citada'],
  113: ['Conocimiento vivo · RAG', 'Conducta estable · Fine-tuning', 'Ambos · sistema'],
  121: ['Objetivo', 'Estado', 'Plan', 'Herramientas', 'Verificador'],
  130: ['Pasos definidos', 'Decisión dinámica', 'Guardrails', 'Escalamiento'],
  138: ['Hechos', 'Relaciones', 'Vectores', 'Permisos', 'Recuperación'],
  150: ['Pruebas', 'Evals', 'Versiones', 'Observabilidad', 'Rollback'],
  159: ['Responsable', 'Riesgo', 'Evaluación', 'Incidente', 'Retiro'],
  160: ['Capacidad', 'Proceso', 'Gobernanza', 'Aprendizaje', 'Ventaja compuesta'],
}

const visualItemOverrides: Record<number, string[]> = {
  4: ['1950 · Turing', '1956 · Dartmouth', '1958 · Perceptrón', '2012 · AlexNet', '2017 · Transformer'],
  17: ['Modelo propone', 'Humano revisa', 'Humano aprueba', 'Sistema ejecuta'],
  18: ['Sistema actúa', 'Humano monitorea', 'Alerta de límite', 'Intervención'],
  19: ['Bajo impacto', 'Límite explícito', 'Monitoreo continuo', 'Parada segura'],
  20: ['Problema', 'Datos', 'Diseño', 'Evaluación', 'Despliegue', 'Monitoreo'],
  39: ['Entrenamiento · ajustar', 'Validación · seleccionar', 'Prueba · estimar'],
  71: ['Texto', 'Token', 'ID', 'Vector', 'Contexto'],
  72: ['Texto', 'Segmentación', 'Tokens', 'IDs', 'Entrada'],
  73: ['Palabras', 'Subpalabras', 'Símbolos', 'Vocabulario'],
  76: ['No', 'aprobar', 'el informe', 'hasta', 'revisar', 'fuentes'],
  77: ['El contrato', 'exige', 'aprobación', 'antes', 'de emitir'],
  78: ['Query · qué busca', 'Key · qué ofrece', 'Value · qué aporta'],
  79: ['Cabeza sintáctica', 'Cabeza semántica', 'Cabeza temporal', 'Posición'],
  80: ['Contexto visible', 'Query actual', 'KV Cache', 'Nuevo token'],
  83: ['retraso · 42%', 'riesgo · 31%', 'costo · 17%', 'obra · 10%'],
  84: ['Baja · estable', 'Media · balance', 'Alta · diversa'],
  89: ['Texto breve · SLM', 'Contrato · LLM', 'Imagen · visión', 'Crítico · humano'],
  101: ['Objetivo', 'Contexto', 'Datos', 'Restricciones', 'Formato', 'Verificación'],
  102: ['Rol', 'Objetivo', 'Contexto', 'Tarea', 'Formato', 'Criterio'],
  103: ['Prioridad', 'Límites', 'Datos permitidos', 'Herramientas', 'Escalamiento'],
  104: ['System · política', 'Developer · aplicación', 'User · solicitud', 'Tool · evidencia'],
  107: ['Instrucción', 'Documentos', 'Memoria', 'Herramientas', 'Estado'],
  108: ['Trabajo · tarea actual', 'Episódica · eventos', 'Semántica · hechos', 'Procedimental · cómo'],
  109: ['Pregunta', 'Buscar', 'Recuperar', 'Generar', 'Citar', 'Verificar'],
  110: ['Chunking', 'Embeddings', 'Retrieval', 'Reranking', 'Respuesta citada'],
  111: ['Datos curados · ejemplos', 'Ajuste · parámetros'],
  113: ['RAG · conocimiento vivo', 'Fine-tuning · conducta'],
  121: ['Objetivo', 'Estado', 'Plan', 'Herramientas', 'Memoria', 'Verificador'],
  122: ['Objetivo', 'Estado', 'Plan', 'Ejecución', 'Criterio de fin'],
  123: ['Observar', 'Interpretar', 'Planificar', 'Actuar', 'Verificar', 'Corregir'],
  124: ['Solicitud', 'Función', 'Schema', 'Permiso', 'Resultado'],
  126: ['Instrucción', 'Procedimiento', 'Criterios', 'Recursos', 'Salida reusable'],
  128: ['Clasificar · tarea', 'Delegar · especialista', 'Verificar · calidad', 'Consolidar · salida'],
  129: ['Investigador', 'Constructor', 'Crítico', 'Verificador', 'Orquestador'],
  130: ['Determinista · pasos fijos', 'Agéntico · decide ruta', 'Híbrido · control'],
  131: ['Request', 'Autenticación', 'Schema', 'Proceso', 'Response'],
  132: ['Evento', 'Webhook', 'Validación', 'Proceso', 'Confirmación'],
  133: ['Datos · pandas', 'Modelos · sklearn', 'APIs · FastAPI', 'Automatización · scripts'],
  134: ['HTML · estructura', 'CSS · presentación', 'JavaScript · interacción'],
  135: ['Estado visible', 'Fuentes', 'Confianza', 'Corrección', 'Fallback'],
  136: ['Entrada', 'Interacción', 'Estado', 'Visualización', 'Feedback'],
  137: ['API', 'Autenticación', 'Lógica', 'Datos', 'Seguridad'],
  138: ['Relacional · hechos', 'Vectorial · significado', 'Permisos · acceso'],
  139: ['Frontend', 'API', 'PostgreSQL', 'Auth', 'Storage', 'pgvector'],
  140: ['Interfaz', 'API', 'Datos', 'Modelo', 'Herramientas', 'Evals', 'Observabilidad'],
  141: ['Trigger', 'Validar', 'Transformar', 'Modelo', 'Aprobar', 'Entregar'],
  142: ['Microsoft 365', 'Power Automate', 'Copilot Studio', 'Aprobación'],
  143: ['Sheets', 'Drive', 'Gmail', 'Calendar', 'Apps Script'],
  144: ['Cambiar', 'Versionar', 'Revisar', 'Probar', 'Integrar'],
  145: ['Plan', 'Editar', 'Ejecutar', 'Revisar', 'Corregir'],
  146: ['Repositorio', 'Plan', 'Código', 'Pruebas', 'Entrega'],
  147: ['Inspeccionar', 'Modificar', 'Probar', 'Verificar', 'Entregar'],
  148: ['Captura', 'Enlaces', 'Contexto', 'Decisión', 'Activo'],
  149: ['Build', 'Entorno', 'Despliegue', 'Monitoreo', 'Rollback'],
  150: ['Pruebas', 'Evals', 'Versiones', 'Observabilidad', 'Rollback'],
  151: ['Entrada', 'Salida', 'Contexto', 'Tools', 'Reintentos'],
  152: ['Desarrollo', 'APIs', 'Personas', 'Revisión', 'Mantenimiento'],
  153: ['Inversión', 'Resultado', 'Beneficio', 'ROI', 'Decisión'],
  154: ['Proceso actual', 'Oportunidad IA', 'Rediseño', 'Métrica', 'Aprendizaje'],
  155: ['Datos', 'Modelo', 'Producto', 'Feedback', 'Ventaja'],
  159: ['Responsable', 'Inventario', 'Riesgo', 'Evaluación', 'Incidente', 'Retiro'],
}

const maxItemsByVisual: Partial<Record<VisualKind, number>> = {
  universe: 4,
  branches: 3,
  temperature: 3,
  attention: 6,
  rag: 6,
  'aec-rag': 6,
  'next-token': 4,
  hitl: 4,
  matrix: 5,
  layers: 5,
  cycle: 6,
  'aec-cycle': 6,
  routing: 5,
  'system-map': 8,
  agent: 6,
  multimodal: 6,
  multiagent: 6,
  pipeline: 6,
  prompt: 6,
  journey: 6,
  training: 6,
  alignment: 6,
  vibe: 6,
  'diploma-loop': 6,
  'tool-landscape': 5,
  takeaways: 5,
}

const shortenItem = (value: string) => {
  const clean = value.replace(/[;.]$/, '').replace(/\s+/g, ' ').trim()
  const colon = clean.indexOf(':')
  const normalized = colon > 0 && colon < 28 ? `${clean.slice(0, colon)} · ${clean.slice(colon + 1).trim()}` : clean
  const [label, ...detail] = normalized.split(' · ')
  const shorten = (part: string, words: number) => {
    if (part.length <= 30) return part
    const pieces = part.split(' ')
    return `${pieces.slice(0, words).join(' ')}…`
  }
  const left = shorten(label, 4)
  const right = detail.length ? shorten(detail.join(' · '), 5) : ''
  return right ? `${left} · ${right}` : left
}

const getItems = (concept: (typeof MASTERCLASS_CONCEPTS)[number], visual: VisualKind) => {
  const base = visualItemOverrides[concept.number] ?? fallbackItems[concept.number] ?? [...concept.items]
  const block = MASTERCLASS_BLOCKS[concept.block - 1]
  const completed = base.length >= 3 ? base : [...base, block.promise, concept.criterion, 'Entrada · transformación · resultado']
  const max = maxItemsByVisual[visual] ?? 5
  return completed.map(shortenItem).slice(0, max)
}

const buildNote = (concept: (typeof MASTERCLASS_CONCEPTS)[number], nextTitle: string) => [
  `Objetivo: comprender ${concept.title} y ubicarlo en la capa correcta del sistema de IA.`,
  `Definición simple: ${concept.definition}`,
  'Qué señalar: sigue la construcción visual de izquierda a derecha; cada cambio representa una relación causal, no decoración.',
  `Ejemplo AEC: ${concept.aecExample}`,
  `Pregunta para la audiencia: ¿Dónde aparece este concepto en un proceso real de diseño, construcción u operación?`,
  `Mini ejercicio: identifica la entrada, la transformación, la salida y el responsable humano en el ejemplo.`,
  `Criterio de decisión: ${concept.criterion}`,
  'Riesgo de interpretación: confundir el concepto con una marca, una interfaz o una promesa comercial.',
  `Transición: ${nextTitle}.`,
  'Fuente editorial: Mapa maestro de IA moderna aportado por Alejandro; revisión editorial atribuida a Grok por el usuario y síntesis visual AECODE.',
].join('\n\n')

const conceptSlides: MasterclassSlide[] = MASTERCLASS_CONCEPTS.map((concept, index) => {
  const block = MASTERCLASS_BLOCKS[concept.block - 1]
  const layer = concept.layer as KnowledgeLayer
  const next = MASTERCLASS_CONCEPTS[index + 1]
  const visual = visualOverrides[concept.number] ?? 'layers'
  return {
    id: idOverrides[concept.number] ?? `${String(concept.number).padStart(3, '0')}-${slugify(concept.title)}`,
    module: `${String(concept.block).padStart(2, '0')} · ${block.title}`,
    eyebrow: `Concepto ${String(concept.number).padStart(3, '0')} · ${KNOWLEDGE_LAYERS[layer].label}`,
    title: concept.title,
    lead: concept.definition,
    definition: concept.definition,
    criterion: concept.criterion,
    aecExample: concept.aecExample,
    conceptNumber: concept.number,
    blockNumber: concept.block,
    layer,
    visual,
    accent: KNOWLEDGE_LAYERS[layer].accent,
    items: getItems(concept, visual),
    source: 'Mapa maestro de IA moderna · AECODE',
    note: buildNote(concept, next?.title ?? 'síntesis y aplicación'),
    duration: concept.number % 10 === 1 ? 210 : 180,
  }
})

const cover: MasterclassSlide = {
  id: 'cover',
  module: 'Apertura',
  eyebrow: 'AECODE · Diplomado de Inteligencia Artificial',
  title: 'Mapa maestro de IA moderna',
  lead: '160 conceptos · 16 bloques · 4 capas. De los principios que perduran a los sistemas que generan valor.',
  visual: 'cover',
  accent: 'violet',
  items: ['Principios', 'Patrones', 'Arquitectura', 'Productos'],
  note: [
    'Objetivo: presentar un mapa causal completo para comprender IA sin mezclar fundamentos, patrones, arquitectura y productos.',
    'Qué señalar: 160 conceptos organizados en dieciséis bloques de diez; la secuencia avanza desde qué es la IA hasta cómo se gobierna.',
    'Pregunta para la audiencia: ¿En qué capa suelen comenzar hoy sus conversaciones sobre IA?',
    'Riesgo de interpretación: convertir la sesión en un catálogo de herramientas.',
    'Transición: Inteligencia Artificial — IA.',
  ].join('\n\n'),
  duration: 240,
}

const closing: MasterclassSlide = {
  id: 'closing',
  module: 'Síntesis',
  eyebrow: 'La idea central',
  title: 'El modelo no es el producto. El sistema completo crea el resultado.',
  lead: 'Principios para comprender. Patrones para diseñar. Arquitectura para confiar. Productos para ejecutar.',
  visual: 'closing',
  accent: 'violet',
  items: ['Comprender', 'Diseñar', 'Integrar', 'Medir', 'Gobernar'],
  note: [
    'Objetivo: consolidar el mapa de 160 conceptos en una regla de diseño aplicable.',
    'Qué señalar: el valor aparece cuando datos, modelo, contexto, herramientas, evaluación, operación y criterio humano forman un sistema.',
    'Pregunta para la audiencia: ¿Qué sistema concreto rediseñarán primero?',
    'Riesgo de interpretación: terminar con comprensión conceptual sin seleccionar una decisión o proceso medible.',
    'Transición: pasar del mapa a un caso AEC con owner, métrica, evidencia y control.',
  ].join('\n\n'),
  duration: 240,
}

export const MASTERCLASS_SLIDES: MasterclassSlide[] = [cover, ...conceptSlides, closing]

export const MASTERCLASS_FPS = 30
export const MASTERCLASS_WIDTH = 1920
export const MASTERCLASS_HEIGHT = 1080

export const MASTERCLASS_SCENES = MASTERCLASS_SLIDES.reduce<Array<{ slide: MasterclassSlide; start: number }>>((acc, slide) => {
  const start = acc.length === 0 ? 0 : acc[acc.length - 1].start + acc[acc.length - 1].slide.duration
  acc.push({ slide, start })
  return acc
}, [])

export const MASTERCLASS_DURATION = MASTERCLASS_SLIDES.reduce((sum, slide) => sum + slide.duration, 0)

export const getMasterclassBlockDuration = (blockId: string) => {
  const block = MASTERCLASS_BLOCKS.find((item) => item.id === blockId) ?? MASTERCLASS_BLOCKS[0]
  return MASTERCLASS_SLIDES.slice(block.startIndex, block.endIndex + 1).reduce((sum, slide) => sum + slide.duration, 0)
}

export const SIGNATURE_SLIDE_IDS = [
  'cover',
  'classification',
  'loss',
  'tokens',
  'attention',
  'model-routing',
  'computer-vision',
  'prompt-engineering',
  'rag',
  'aec-rag',
  'agent-anatomy',
  'agent-loop',
  'mcp',
  'roi',
  'hallucination',
  'closing',
]
