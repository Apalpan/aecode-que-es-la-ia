import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const sourcePath = path.join(root, 'src', 'masterclass', 'source', 'ia-160-conceptos.md')
const outputPath = path.join(root, 'src', 'masterclass', 'concepts.generated.ts')
const source = fs.readFileSync(sourcePath, 'utf8')

const blockMeta = [
  ['Fundamentos y evolución', 'principle', 'Distinguir IA, automatización y modelos antes de hablar de herramientas.'],
  ['Formas de IA y relación humano–máquina', 'principle', 'Elegir el grado de autonomía según impacto, evidencia y supervisión.'],
  ['Datos y aprendizaje', 'principle', 'Convertir observaciones en señales y objetivos que un modelo pueda aprender.'],
  ['Machine Learning clásico', 'principle', 'Traducir problemas de negocio en tareas medibles y modelos evaluables.'],
  ['Matemática de redes · I', 'principle', 'Comprender cómo una red transforma entradas mediante pesos y activaciones.'],
  ['Matemática de redes · II', 'principle', 'Entender cómo el error modifica parámetros y determina generalización.'],
  ['IA generativa y modelos fundacionales', 'principle', 'Separar modelo base, adaptación y comportamiento del producto final.'],
  ['Tokens, Transformer y atención', 'principle', 'Ver cómo el lenguaje se representa, contextualiza y transforma.'],
  ['Inferencia y razonamiento', 'principle', 'Comprender cómo un modelo entrenado produce una respuesta bajo restricciones de costo y tiempo.'],
  ['Multimodalidad y percepción', 'principle', 'Conectar texto, imagen, audio, video y sensores con decisiones verificables.'],
  ['Prompt, contexto, memoria y conocimiento', 'pattern', 'Diseñar la información que recibe el modelo y el formato que debe devolver.'],
  ['Personalización y workspaces', 'product', 'Elegir la adaptación mínima que vuelva el comportamiento repetible.'],
  ['Arquitectura de agentes', 'pattern', 'Pasar de responder a observar, planificar, actuar, verificar y terminar.'],
  ['Arquitectura de aplicaciones de IA', 'architecture', 'Convertir capacidades de modelo en un producto seguro, trazable y usable.'],
  ['Automatización, código y despliegue', 'product', 'Integrar herramientas, repositorios y operaciones para entregar valor sostenido.'],
  ['Economía, estrategia, riesgo y gobernanza', 'architecture', 'Decidir qué escalar con métricas, responsables, controles y retorno.'],
]

const blockExamples = [
  'Una revisión de seguridad combina una regla normativa, visión computacional y validación humana.',
  'Una alerta de riesgo predice, explica y escala al responsable según el impacto de la decisión.',
  'El historial de avance se convierte en features, labels y particiones de entrenamiento verificables.',
  'Un equipo estima atraso, costo o anomalías y elige la métrica que protege la decisión.',
  'Una red aprende señales de productividad a partir de variables ponderadas y activaciones.',
  'Las curvas de entrenamiento revelan cuándo el modelo aprende, memoriza o deja de mejorar.',
  'Un modelo fundacional redacta un informe; el sistema aporta documentos, permisos y revisión.',
  'Una RFI extensa se tokeniza y la atención relaciona cláusulas separadas por varias páginas.',
  'Un modelo entrenado analiza un caso nuevo equilibrando calidad, latencia y costo por resultado.',
  'Cámaras y sensores detectan EPP, avance o anomalías y generan evidencia para un supervisor.',
  'Un asistente contractual recibe objetivo, contexto, fuentes, restricciones y formato verificable.',
  'Un workspace reutiliza instrucciones y documentos; RAG mantiene el conocimiento actualizado.',
  'Un agente consulta el cronograma, usa herramientas, valida cambios y solicita aprobación crítica.',
  'Una app conecta interfaz, API, datos, modelo, permisos, observabilidad y fallback humano.',
  'Un workflow toma evidencia de obra, ejecuta validaciones, versiona cambios y despliega con pruebas.',
  'Un caso de IA se aprueba cuando el beneficio medible supera TCO, riesgo y costo de supervisión.',
]

const definitionOverrides = {
  2: 'No todo software que calcula, automatiza o sigue reglas contiene un modelo que aprende o infiere.',
  3: 'La automatización ejecuta pasos definidos; la IA infiere patrones, predice o genera bajo incertidumbre.',
  4: 'La IA evoluciona por ciclos de ideas, datos, cómputo y expectativas; no por una línea de progreso continuo.',
  5: 'La IA simbólica usa reglas explícitas; la conexionista aprende representaciones desde datos. Los sistemas robustos combinan ambas.',
  6: 'La jerarquía correcta separa campo, método, arquitectura, tarea, modelo y aplicación.',
  9: 'Superinteligencia y singularidad son hipótesis; deben separarse de capacidades disponibles y decisiones empresariales actuales.',
  10: 'La relación humano–máquina es un continuo que va de herramienta a autonomía delimitada.',
  14: 'Un modelo discriminativo separa clases o predice resultados; uno generativo modela datos para crear nuevas muestras.',
  15: 'Un sistema determinista sigue reglas repetibles; uno probabilístico produce distribuciones y requiere umbrales de confianza.',
  16: 'El modelo es un componente matemático; el sistema añade datos, interfaz, herramientas, políticas, evaluación y operación.',
  20: 'Un sistema de IA recorre problema, datos, diseño, evaluación, despliegue, monitoreo, corrección y retiro.',
  25: 'El algoritmo define cómo aprender; el modelo es el patrón parametrizado que resulta del entrenamiento.',
  31: 'La regresión lineal aproxima una variable continua mediante una relación lineal entre entradas y salida.',
  32: 'La regresión polinomial incorpora potencias para representar curvaturas sin abandonar el enfoque de regresión.',
  34: 'La clasificación asigna una entrada a una categoría o nivel de riesgo.',
  39: 'Entrenamiento ajusta, validación selecciona y prueba estima el rendimiento final con datos no vistos.',
  40: 'Una métrica convierte el desempeño en una señal; debe elegirse según el costo real de cada error.',
  45: 'La sigmoide transforma valores en un rango de cero a uno, útil para interpretar probabilidades binarias.',
  46: 'ReLU y GELU introducen no linealidad para que una red aprenda relaciones complejas.',
  47: 'Un MLP encadena capas densas; cada una transforma la representación recibida.',
  50: 'La función de pérdida cuantifica la distancia entre la predicción y el resultado esperado.',
  52: 'El descenso de gradiente actualiza parámetros en la dirección que reduce la pérdida.',
  56: 'Un batch es el subconjunto procesado antes de actualizar; una epoch recorre el dataset completo.',
  60: 'Gradientes demasiado pequeños detienen el aprendizaje; demasiado grandes vuelven inestable la actualización.',
  66: 'Cerrado describe acceso restringido; open-weight publica pesos; open source requiere además licencias y componentes suficientes.',
  69: 'El post-training convierte un modelo base en un asistente que sigue instrucciones y formatos.',
  70: 'Alignment ajusta comportamiento a preferencias y políticas mediante feedback, comparaciones y optimización.',
  79: 'Varias cabezas atienden relaciones distintas; la información posicional conserva el orden de la secuencia.',
  80: 'La ventana limita los tokens visibles; KV Cache evita recalcular estados previos durante generación.',
  82: 'Softmax transforma puntuaciones internas en una distribución de probabilidades.',
  83: 'Un LLM autoregresivo elige un token, lo agrega al contexto y repite el ciclo.',
  84: 'La decodificación controla cómo se elige cada token; temperature y top-p equilibran estabilidad y diversidad.',
  86: 'Entrenamiento modifica parámetros con grandes datos; inferencia usa parámetros ya aprendidos sobre entradas nuevas.',
  87: 'Los modelos de razonamiento dedican más cómputo durante inferencia para explorar, verificar y corregir.',
  88: 'La IA puede ejecutar procesos que parecen razonamiento sin demostrar experiencia consciente o comprensión humana.',
  90: 'Latencia mide demora, throughput capacidad total y TTFT el tiempo hasta el primer token.',
  94: 'OCR extrae texto visible; Document AI añade estructura, campos, tablas y relaciones.',
  95: 'Speech-to-Text convierte voz en texto y debe manejar ruido, acentos, vocabulario y hablantes.',
  96: 'Un agente de voz escucha, transcribe, razona, usa herramientas y responde de forma hablada.',
  97: 'Computer Vision extrae información útil de imágenes o video para clasificar, localizar y medir.',
  98: 'Clasificación identifica, detección localiza, segmentación delimita píxeles y tracking sigue objetos en el tiempo.',
  100: 'Edge AI ejecuta inferencia cerca del sensor para reducir demora, conectividad y exposición de datos.',
  102: 'Un prompt robusto combina objetivo, contexto, datos, restricciones, formato, calidad y verificación.',
  104: 'Los roles separan políticas, lógica de aplicación, solicitud, respuesta y resultados de herramientas.',
  107: 'Context engineering diseña instrucciones, documentos, memoria, herramientas y estado disponibles para el modelo.',
  108: 'La memoria conserva estado útil en distintas escalas: trabajo, episodios, hechos, procedimientos y preferencias.',
  110: 'Chunking divide, la base vectorial indexa, retrieval recupera y reranking prioriza la evidencia.',
  113: 'RAG actualiza conocimiento y muestra fuentes; fine-tuning cambia patrones de comportamiento de forma más estable.',
  114: 'Un GPT personalizado empaqueta instrucciones, conocimiento y acciones reutilizables dentro de ChatGPT.',
  115: 'Un Gem configura un especialista reutilizable en Gemini con instrucciones y contexto propio.',
  116: 'Un proyecto agrupa conversaciones, archivos e instrucciones; su memoria conserva solo lo que el producto admite.',
  117: 'Canvas es un espacio de edición iterativa donde texto o código se revisan con asistencia contextual.',
  118: 'Un chatbot ofrece una interfaz conversacional para responder preguntas.',
  119: 'Un asistente añade contexto, personalización y herramientas a la conversación.',
  120: 'Un agente persigue objetivos mediante acciones; un workspace agéntico organiza contexto, herramientas y evidencia alrededor del trabajo.',
  121: 'Un agente necesita objetivo, modelo, estado, plan, herramientas, memoria, políticas, verificación y condición de finalización.',
  122: 'Objetivo define el resultado, estado registra lo ocurrido y plan ordena lo que falta.',
  123: 'El agent loop observa, interpreta, planifica, actúa, verifica y corrige hasta terminar.',
  124: 'Function calling permite que el modelo seleccione una herramienta y produzca argumentos estructurados y validables.',
  125: 'Computer use permite que un agente opere interfaces visuales mediante percepción y acciones de cursor o teclado.',
  126: 'Una skill encapsula conocimiento, procedimiento y criterios para ejecutar una capacidad de forma reutilizable.',
  127: 'MCP estandariza la conexión entre modelos, datos, herramientas y recursos externos.',
  128: 'Un orquestador clasifica, delega, coordina dependencias, resuelve contradicciones y consolida resultados.',
  129: 'Un sistema multiagente distribuye trabajo entre agentes especializados y necesita coordinación y verificación.',
  130: 'Un workflow determinista fija pasos; uno agéntico elige dinámicamente acciones dentro de límites.',
  134: 'HTML estructura, CSS presenta y JavaScript controla interacción; juntos convierten capacidades de IA en una experiencia web.',
  135: 'La UX de IA debe revelar estado, fuentes, confianza, acciones, errores y posibilidad de corrección.',
  136: 'El frontend captura datos, comunica estado y convierte resultados del sistema en decisiones comprensibles.',
  137: 'El backend concentra lógica, autenticación, APIs, seguridad, agentes, colas y secretos.',
  138: 'La base relacional guarda hechos y relaciones; la vectorial indexa representaciones para búsqueda semántica.',
  139: 'Supabase reúne PostgreSQL, autenticación, archivos, tiempo real, funciones y búsqueda vectorial.',
  140: 'La arquitectura define componentes y contratos; Mermaid permite documentarlos como texto versionable.',
  141: 'n8n conecta eventos, APIs, modelos, agentes, datos y aprobaciones mediante workflows visuales.',
  142: 'Power Automate automatiza Microsoft 365; Copilot Studio permite construir asistentes y agentes empresariales.',
  143: 'Apps Script automatiza Google Workspace mediante JavaScript y servicios integrados.',
  144: 'Git versiona cambios; GitHub añade colaboración, revisión, automatización y trazabilidad.',
  145: 'VS Code integra edición y terminal; Copilot asiste la planificación y modificación de código.',
  146: 'Claude Code es un agente de programación que trabaja sobre repositorios y terminal.',
  147: 'Codex es un agente de software de OpenAI que puede inspeccionar, modificar, probar y entregar cambios.',
  148: 'Obsidian puede operar como sistema de contexto enlazado, trazable y reutilizable para humanos y agentes.',
  149: 'El despliegue empaqueta una aplicación para operar; serverless y contenedores ofrecen distintos controles de ejecución.',
  150: 'CI/CD automatiza entrega; pruebas y evals verifican comportamiento; observabilidad muestra qué ocurrió.',
  151: 'El costo de IA depende de tokens, contexto, razonamiento, herramientas, reintentos, almacenamiento y operación.',
  152: 'El TCO incluye desarrollo, APIs, infraestructura, personas, revisión, fallos, seguridad y mantenimiento.',
  153: 'El ROI compara beneficio generado con inversión total y debe medirse por resultado, no por número de prompts.',
  154: 'AI First revisa primero cómo la IA puede mejorar o rediseñar un proceso.',
  155: 'AI Native describe un producto o empresa concebido desde el origen alrededor de capacidades de IA.',
  156: 'Una alucinación es una respuesta plausible sin respaldo; grounding la ancla en evidencia verificable.',
  157: 'El sesgo aparece cuando datos, objetivos o decisiones producen resultados sistemáticamente injustos.',
  158: 'Privacidad, seguridad y ética limitan qué datos usar, cómo protegerlos y qué decisiones delegar.',
  159: 'Gobernanza asigna responsables, niveles de riesgo, evaluaciones, documentación, incidentes y retiro.',
  160: 'Benchmarking compara capacidades; la madurez integra procesos; la ventaja compuesta acumula datos, aprendizaje y distribución.',
}

const cleanInline = (value) => value
  .replace(/^#{1,6}\s+/gm, '')
  .replace(/^>\s?/gm, '')
  .replace(/^[-*]\s+/gm, '')
  .replace(/\*\*/g, '')
  .replace(/`/g, '')
  .replace(/\[(.*?)\]\((.*?)\)/g, '$1')
  .replace(/\\text\{([^}]+)\}/g, '$1')
  .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1 / $2')
  .replace(/[\\[\]{}]/g, '')
  .replace(/\s+/g, ' ')
  .trim()

const trimSentence = (value, max = 220) => {
  const clean = cleanInline(value)
  if (clean.length <= max) return /[.!?]$/.test(clean) ? clean : `${clean}.`
  const shortened = clean.slice(0, max - 1).replace(/\s+\S*$/, '')
  return `${shortened}…`
}

const paragraphCandidates = (body) => body
  .split(/\r?\n\s*\r?\n/)
  .map((paragraph) => {
    const withoutHeadings = paragraph
      .split(/\r?\n/)
      .filter((line) => !/^#{1,6}\s/.test(line))
      .join(' ')
    return cleanInline(withoutHeadings)
  })
  .filter((paragraph) => paragraph.length > 24 && paragraph !== '---')

const paragraphScore = (paragraph) => {
  let score = 0
  if (paragraph.length >= 48 && paragraph.length <= 220) score += 5
  if (/^(Es|Son|Utiliza|Produce|Combina|Modelo|Sistema|Mecanismo|Proceso|Contrato|Diseño|Arquitectura|Conjunto|Lenguaje|Plataforma|Interfaz|Calcula|Busca|Recupera|Convierte|Transforma|Ajusta|Ejecuta|Representa|Aprende|Permite|Define|Identifica|Trabaja|Sugiere)/i.test(paragraph)) score += 7
  if (/^(Ejemplo|Ejemplos|Analogía|Error|Lección|Criterio|Responde|Para enseñar)/i.test(paragraph)) score -= 5
  if (/^\|/.test(paragraph) || paragraph.split(';').length > 7) score -= 4
  return score
}

const extractDefinition = (number, body) => {
  if (definitionOverrides[number]) return definitionOverrides[number]
  const candidates = paragraphCandidates(body).sort((a, b) => paragraphScore(b) - paragraphScore(a))
  return trimSentence(candidates[0] ?? 'Concepto esencial para diseñar y evaluar sistemas de inteligencia artificial.')
}

const extractItems = (body, definition) => {
  const lines = body.split(/\r?\n/)
  const bullets = lines
    .filter((line) => /^\s*(?:[-*]|\d+\.)\s+/.test(line))
    .map((line) => cleanInline(line.replace(/^\s*(?:[-*]|\d+\.)\s+/, '')))
    .filter((line) => line.length >= 3 && line.length <= 78)
  const quotes = lines
    .filter((line) => /^\s*>\s+/.test(line))
    .map((line) => cleanInline(line))
    .filter((line) => line.length >= 3 && line.length <= 78)
  const formula = lines
    .filter((line) => /^\s*\[.+\]\s*$/.test(line))
    .map((line) => cleanInline(line))
    .filter((line) => line.length <= 78)
  const derived = definition
    .split(/[.;:]/)
    .map(cleanInline)
    .filter((line) => line.length >= 12 && line.length <= 78)
  return [...new Set([...bullets, ...quotes, ...formula, ...derived])].slice(0, 5)
}

const extractExample = (body, blockIndex) => {
  const match = body.match(/\*\*(?:Ejemplo|Ejemplo AEC|Aplicación AEC):\*\*\s*([\s\S]*?)(?=\r?\n\s*\r?\n|---)/i)
  if (!match) return blockExamples[blockIndex]
  const value = cleanInline(match[1])
  return value.length >= 28 ? trimSentence(value, 170) : blockExamples[blockIndex]
}

const sectionPattern = /^## (\d+)\. (.+)$/gm
const matches = [...source.matchAll(sectionPattern)].filter((match) => Number(match[1]) <= 160)

if (matches.length !== 160) {
  throw new Error(`Se esperaban 160 conceptos y se encontraron ${matches.length}.`)
}

const concepts = matches.map((match, index) => {
  const number = Number(match[1])
  const next = matches[index + 1]
  const body = source.slice(match.index + match[0].length, next?.index ?? source.length)
  const block = Math.floor((number - 1) / 10)
  const definition = extractDefinition(number, body)
  return {
    number,
    block: block + 1,
    title: cleanInline(match[2]),
    layer: blockMeta[block][1],
    definition,
    items: extractItems(body, definition),
    criterion: blockMeta[block][2],
    aecExample: extractExample(body, block),
  }
})

const output = `// Archivo generado desde source/ia-160-conceptos.md.\n// Ejecuta: node scripts/generate-masterclass-data.mjs\n\nexport const MASTERCLASS_CONCEPTS = ${JSON.stringify(concepts, null, 2)} as const\n`
fs.writeFileSync(outputPath, output, 'utf8')
console.log(`Generados ${concepts.length} conceptos en ${path.relative(root, outputPath)}.`)
