export type Accent = 'violet' | 'blue' | 'green' | 'amber' | 'red'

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
  visual: VisualKind
  accent?: Accent
  items?: string[]
  source?: string
  sourceUrl?: string
  note: string
  duration: number
}

const speaker = (explanation: string, question: string, risk: string, transition: string, source?: string) => [
  `Objetivo: ${explanation}`,
  'Qué señalar: sigue la construcción visual de izquierda a derecha y detente en el cambio de estado; la animación representa causalidad, no decoración.',
  `Pregunta para la audiencia: ${question}`,
  `Riesgo de interpretación: ${risk}`,
  `Transición: ${transition}`,
  source ? `Fuentes: ${source}` : '',
].filter(Boolean).join('\n\n')

const s = (
  id: string,
  module: string,
  eyebrow: string,
  title: string,
  visual: VisualKind,
  note: string,
  options: Partial<Omit<MasterclassSlide, 'id' | 'module' | 'eyebrow' | 'title' | 'visual' | 'note'>> = {},
): MasterclassSlide => ({ id, module, eyebrow, title, visual, note, duration: 165, accent: 'violet', ...options })

export const MASTERCLASS_SLIDES: MasterclassSlide[] = [
  // 01—08 · Oportunidad y problema
  s('cover', 'Apertura', 'Sesión 0 · Diplomado IA aplicada al sector AEC', 'De patrones a sistemas que actúan', 'cover',
    speaker('Presentar el mapa completo de la IA y la promesa de convertir conceptos en decisiones aplicables.', '¿Qué parte de la IA usan hoy sin comprender todavía?', 'Confundir una sesión introductoria con una lista de herramientas.', 'Separaremos el modelo del sistema que realmente produce valor.'),
    { lead: 'Inteligencia artificial, productividad, agentes y aplicaciones AEC explicados como un solo sistema.', duration: 210 }),
  s('model-not-product', 'Apertura', 'La tesis central', 'El modelo no es el producto', 'system-map',
    speaker('Distinguir capacidad técnica de producto: el valor aparece al conectar datos, contexto, herramientas, evaluación, personas y proceso.', '¿Qué falta entre una respuesta brillante y un resultado confiable?', 'Creer que comprar acceso a un modelo equivale a implementar IA.', 'Veremos primero por qué el mercado ya exige esa arquitectura.'),
    { items: ['Datos', 'Contexto', 'Modelo', 'Herramientas', 'Evals', 'Humano'], accent: 'green', duration: 210 }),
  s('three-questions', 'Apertura', 'La brújula', 'Tres preguntas ordenan todo el recorrido', 'branches',
    speaker('Fijar tres preguntas: cómo aprende, cómo genera y cómo actúa un sistema de IA.', '¿En cuál de las tres preguntas se concentra hoy su trabajo?', 'Responder con nombres de productos en lugar de mecanismos.', 'Usaremos estas preguntas para leer el estado actual del mercado.'),
    { items: ['¿Cómo aprende?', '¿Cómo genera?', '¿Cómo actúa?'], accent: 'blue', duration: 180 }),
  s('market', 'Apertura', 'State of AI · corte 21-07-2026', 'De experimento a infraestructura', 'market',
    speaker('Leer adopción, agentes y cambio de habilidades como señales complementarias: uso amplio, escala todavía incompleta y presión real sobre el trabajo.', '¿Su organización está usando, integrando o escalando IA?', 'Tratar adopción declarada como evidencia de valor financiero.', 'La distancia entre usar y escalar explica la siguiente brecha.', 'Stanford AI Index 2026; McKinsey State of AI 2025; WEF Future of Jobs 2025.'),
    { items: ['88% · organizaciones usan IA', '62% · experimenta con agentes', '39% · habilidades cambiarán'], source: 'Stanford AI Index 2026 · McKinsey 2025 · WEF 2025', sourceUrl: 'https://hai.stanford.edu/ai-index/2026-ai-index-report', accent: 'blue', duration: 240 }),
  s('value-gap', 'Apertura', 'La brecha de valor', 'Usar IA es común. Escalarla todavía no.', 'axis',
    speaker('Mostrar el embudo sectorial: no implementación, pilotos, uso regular y adopción transversal disminuyen con rapidez.', '¿Qué impide pasar del piloto al proceso operativo?', 'Comparar encuestas con poblaciones distintas como si fueran una sola serie.', 'La productividad debe medirse más allá de velocidad.', 'RICS Artificial Intelligence in Construction Report 2025, más de 2.200 profesionales.'),
    { items: ['45% · sin implementación', '34% · pilotos tempranos', '<12% · uso regular', '<1% · escala organizacional'], source: 'RICS · Artificial Intelligence in Construction Report 2025', sourceUrl: 'https://www.rics.org/news-insights/artificial-intelligence-in-construction-report', accent: 'amber', duration: 210 }),
  s('productivity', 'Apertura', 'Productividad', 'Más output no siempre significa más valor', 'matrix',
    speaker('Definir productividad como balance entre throughput, calidad, revisión, retrabajo, costo, aprendizaje y riesgo.', '¿Qué métrica empeoraría si solo optimizamos velocidad?', 'Celebrar horas ahorradas mientras aumenta el costo de revisión.', 'El sector AEC ya muestra dónde puede capturarse valor.'),
    { items: ['Velocidad · tiempo de ciclo', 'Calidad · errores + retrabajo', 'Economía · costo por output', 'Adopción · uso sostenido', 'Riesgo · revisión + trazabilidad'], accent: 'green', duration: 210 }),
  s('aec-market', 'Apertura', 'Design & Make 2026', 'La ventaja pasa de acceder a integrar', 'market',
    speaker('Contrastar uso casi universal con productividad percibida y avance de sistemas agentivos en industrias Design & Make.', '¿Qué proceso AEC está listo para integrar IA de extremo a extremo?', 'Generalizar la muestra de líderes a toda empresa constructora.', 'El diplomado organiza esa transición en una ruta progresiva.', 'Autodesk 2026 State of Design & Make: AI Pulse; 2.500 líderes globales.'),
    { items: ['98% · usa alguna herramienta', '84% · reporta más productividad', '59% · usa o planea IA agéntica'], source: 'Autodesk AI Pulse 2026 · n=2.500 líderes', sourceUrl: 'https://www.autodesk.com/design-make/articles/2026-ai-pulse', accent: 'green', duration: 240 }),
  s('diploma-map', 'Apertura', 'La ruta del diplomado', 'Diez módulos. Una sola progresión.', 'layers',
    speaker('Presentar el programa como acumulación de capacidades: comprender, producir, construir, automatizar, predecir y operar sistemas.', '¿En qué capa está hoy cada participante?', 'Leer los módulos como cursos aislados.', 'Antes de recorrerlos, necesitamos ordenar el territorio.'),
    { items: ['Fundamentos', 'Prompts + documentos', 'Apps + automatización', 'Negocio + proyectos AEC', 'Machine Learning + visión', 'Agentes + AI-First'], accent: 'violet', duration: 240 }),

  // 09—18 · Mapa mental e historia
  s('map-divider', '01 · Mapa mental e historia', 'Bloque 01', 'Primero, ordenar el territorio', 'divider',
    speaker('Abrir el bloque conceptual y reducir la confusión entre IA, automatización, analítica y modelos generativos.', '¿Qué término suele usarse como sinónimo de todo?', 'Empezar por fórmulas antes de construir intuición.', 'Comencemos por el paraguas completo.'), { duration: 105 }),
  s('universe', '01 · Mapa mental e historia', 'El paraguas', 'IA contiene familias, no una sola tecnología', 'universe',
    speaker('Explicar inclusión: IA contiene Machine Learning; este contiene Deep Learning; los modelos fundacionales se apoyan en redes profundas.', '¿Un agente es otra capa del círculo o un sistema compuesto?', 'Presentar círculos como fronteras científicas rígidas.', 'Ahora separaremos IA real de etiquetas comerciales.'),
    { items: ['Inteligencia Artificial', 'Machine Learning', 'Deep Learning', 'Foundation Models'], duration: 210 }),
  s('what-is-ai', '01 · Mapa mental e historia', 'Qué sí y qué no', 'No todo software que decide usa IA', 'matrix',
    speaker('Comparar reglas fijas, automatización, analítica e IA según si aprenden patrones, ejecutan lógica o describen datos.', '¿Un flujo que mueve archivos automáticamente es IA?', 'Descalificar la automatización: puede crear más valor que un modelo.', 'La diferencia histórica clave es cómo se construye la regla.'),
    { items: ['Software tradicional · regla explícita', 'Automatización · secuencia definida', 'Analítica · describe y compara', 'IA · infiere desde patrones'], accent: 'blue' }),
  s('symbolic-learning', '01 · Mapa mental e historia', 'Dos paradigmas', 'Reglas escritas versus reglas aprendidas', 'generative',
    speaker('Contrastar IA simbólica con aprendizaje estadístico usando el mismo problema de revisión técnica.', '¿Cuándo preferirían una regla verificable a un modelo?', 'Decir que un paradigma reemplazó por completo al otro.', 'La programación también cambió de reglas a ejemplos.'),
    { items: ['Simbólica · si X, entonces Y', 'Aprendizaje · ejemplos → patrón'], accent: 'violet', duration: 180 }),
  s('rules-to-examples', '01 · Mapa mental e historia', 'Cambio de paradigma', 'Antes programábamos reglas; ahora programamos ejemplos', 'axis',
    speaker('Mostrar el desplazamiento desde lógica explícita hacia datos etiquetados, retroalimentación y contexto.', '¿Qué ejemplos necesitaría un modelo para aprender un riesgo de retraso?', 'Suponer que los ejemplos eliminan la necesidad de reglas.', 'Formalmente, todo modelo sigue siendo una función.'),
    { items: ['Reglas · comportamiento previsto', 'Datos · casos observados', 'Feedback · error útil', 'Contexto · adaptación en uso'], accent: 'green' }),
  s('model-function', '01 · Mapa mental e historia', 'La forma mínima', 'Entrada → función → salida', 'journey',
    speaker('Definir un modelo como una función parametrizada que transforma entradas en una salida probable.', '¿Cuál sería la entrada y la salida de un detector de EPP?', 'Confundir una fórmula compacta con transparencia total.', 'Para crear valor, la función necesita datos, algoritmo y producto.'),
    { items: ['Entrada x', 'Parámetros θ', 'f(x;θ)', 'Salida ŷ'], accent: 'blue', duration: 180 }),
  s('data-model-product', '01 · Mapa mental e historia', 'Cuatro piezas', 'Dato, algoritmo, modelo y producto no son lo mismo', 'layers',
    speaker('Separar materia prima, procedimiento de aprendizaje, artefacto entrenado y experiencia operativa.', '¿Cuál de estas cuatro piezas suele faltar en una demo?', 'Llamar modelo a cualquier interfaz conversacional.', 'Esta arquitectura se construyó durante ocho décadas.'),
    { items: ['Dato · evidencia', 'Algoritmo · cómo ajustar', 'Modelo · patrón aprendido', 'Producto · flujo útil'], accent: 'violet', duration: 210 }),
  s('history', '01 · Mapa mental e historia', 'Ochenta años en una línea', 'De imitar conversación a sistemas multimodales', 'timeline',
    speaker('Recorrer Turing, Dartmouth, perceptrón, sistemas expertos, deep learning y transformers como cambios de enfoque.', '¿Qué avance fue conceptual y cuál dependió de escala?', 'Narrar la historia como una marcha lineal sin retrocesos.', 'Los inviernos muestran por qué expectativas y capacidad se separan.', 'Turing 1950; Dartmouth proposal 1955; Vaswani et al. 2017.'),
    { items: ['1950 · Turing', '1956 · Dartmouth', '1958 · Perceptrón', '1980 · Expertos', '2012 · AlexNet', '2017 · Transformer'], source: 'Turing 1950 · Dartmouth 1955 · Vaswani et al. 2017', sourceUrl: 'https://arxiv.org/abs/1706.03762', duration: 240 }),
  s('ai-winters', '01 · Mapa mental e historia', 'Expectativa versus capacidad', 'Los inviernos de la IA fueron crisis de promesas', 'axis',
    speaker('Explicar que límites de cómputo, datos y expectativas redujeron inversión sin detener el desarrollo científico.', '¿Qué promesa actual podría estar adelantada a la capacidad real?', 'Presentar los inviernos como ausencia total de investigación.', 'Un momento posterior reveló que los modelos también podían sorprender.'),
    { items: ['Promesa', 'Expectativa excesiva', 'Límite técnico', 'Desinversión', 'Nueva base'], accent: 'amber', duration: 180 }),
  s('alphago', '01 · Mapa mental e historia', 'Una historia que cambió el tablero', 'AlphaGo encontró la jugada que nadie esperaba', 'chess',
    speaker('Contar la jugada 37 contra Lee Sedol: pareció un error y luego mostró una estrategia fuera de la intuición humana habitual.', '¿La sorpresa demuestra comprensión o exploración estadística superior?', 'Antropomorfizar el sistema.', 'Ahora veremos cómo aprende un patrón desde datos.', 'DeepMind, AlphaGo y Nature 2016.'),
    { lead: 'La sorpresa no fue ganar. Fue descubrir otra manera de jugar.', source: 'DeepMind · AlphaGo · Nature 2016', sourceUrl: 'https://deepmind.google/discover/blog/alphago-the-story-so-far/', accent: 'green', duration: 240 }),

  // 19—32 · Machine Learning
  s('ml-divider', '02 · Machine Learning', 'Bloque 02', 'Aprender la regla desde los datos', 'divider',
    speaker('Abrir Machine Learning como un ciclo de decisión, no como una colección de algoritmos.', '¿Qué decisión debe mejorar el modelo?', 'Empezar el proyecto por elegir algoritmo.', 'Primero traducimos negocio a una pregunta medible.'), { accent: 'blue', duration: 105 }),
  s('problem-to-model', '02 · Machine Learning', 'Del negocio al modelo', 'Problema → decisión → dato → target → métrica', 'journey',
    speaker('Convertir “evitar retrasos” en una predicción que llega a tiempo y dispara una acción concreta.', '¿Qué decisión cambia si conocemos el riesgo una semana antes?', 'Optimizar una métrica que no cambia ninguna decisión.', 'La realidad, sin embargo, llega desordenada.'),
    { items: ['Problema', 'Decisión', 'Datos', 'Target', 'Métrica', 'Acción'], accent: 'green', duration: 210 }),
  s('raw-data', '02 · Machine Learning', 'Raw data', 'La realidad llega incompleta, sesgada y en formatos distintos', 'document',
    speaker('Mostrar datos de obra fragmentados entre Excel, reportes, fotos y sistemas; preparar datos es parte del modelado.', '¿Qué dato crítico no se captura hoy de forma consistente?', 'Asumir que más registros equivalen a mejores datos.', 'De esos registros extraemos variables y etiquetas.'),
    { items: ['Excel · avance', 'RFI · texto', 'Foto · evidencia', 'Plan · baseline', 'Sensor · serie temporal'], accent: 'amber' }),
  s('features', '02 · Machine Learning', 'La materia prima', 'Features entran. Labels enseñan.', 'features',
    speaker('Usar avance, PPC, RFIs y restricciones como features; retraso sí/no como label.', '¿La etiqueta representa realmente el resultado que importa?', 'Usar una etiqueta cómoda pero operacionalmente irrelevante.', 'Las variables también pueden diseñarse.'),
    { items: ['avance semanal', 'PPC', 'RFIs abiertas', 'restricciones', 'riesgo de retraso'], accent: 'blue', duration: 210 }),
  s('feature-engineering', '02 · Machine Learning', 'Feature Engineering', 'Una buena variable vuelve visible el patrón', 'layers',
    speaker('Transformar registros crudos en señales: tendencia, atraso acumulado, edad de RFI y variación de productividad.', '¿Qué variable resumiría mejor el deterioro de un frente?', 'Introducir información futura dentro de las features.', 'Con ejemplos etiquetados entramos al aprendizaje supervisado.'),
    { items: ['Dato crudo', 'Limpieza', 'Transformación', 'Feature', 'Señal útil'], accent: 'violet' }),
  s('supervised', '02 · Machine Learning', 'Aprendizaje supervisado', 'Aprender con respuestas conocidas', 'branches',
    speaker('Separar regresión y clasificación como dos salidas supervisadas: valor continuo o categoría.', '¿Costo probable o riesgo alto/bajo: cuál necesita el proceso?', 'Pensar que supervisado significa supervisión humana durante cada predicción.', 'Primero ajustaremos una línea.'),
    { items: ['Regresión · valor', 'Clasificación · categoría', 'Ranking · prioridad'], accent: 'blue' }),
  s('regression', '02 · Machine Learning', 'Regresión lineal', 'Ajustar una línea es aprender un patrón', 'regression',
    speaker('Construir una relación aproximada entre área y costo, haciendo visibles puntos, residuales y línea.', '¿Qué variable importante falta en esta relación?', 'Interpretar correlación como causalidad.', 'Cuando la salida es una categoría usamos un umbral.'),
    { lead: 'Área construida → costo probable', accent: 'green', duration: 240 }),
  s('classification', '02 · Machine Learning', 'Clasificación', 'Una probabilidad se convierte en una decisión', 'threshold',
    speaker('Mostrar probabilidades de retraso y cómo el umbral cambia falsos positivos y falsos negativos.', '¿Qué error es más costoso: alertar de más o llegar tarde?', 'Tratar 0,51 como certeza y 0,49 como ausencia de riesgo.', 'Sin etiquetas también podemos descubrir estructura.'),
    { items: ['Bajo riesgo', 'Umbral 0,60', 'Alto riesgo'], accent: 'amber', duration: 240 }),
  s('clustering', '02 · Machine Learning', 'No supervisado', 'Agrupar sin conocer la respuesta', 'scatter',
    speaker('Visualizar incidencias que forman grupos por similitud sin etiquetas previas.', '¿Qué grupos operativos podrían emerger en las RFIs?', 'Asumir que cada cluster tiene una interpretación verdadera.', 'Para decisiones secuenciales existe otra ruta.'),
    { items: ['Diseño', 'Suministro', 'Campo'], accent: 'violet', duration: 210 }),
  s('reinforcement', '02 · Machine Learning', 'Aprendizaje por refuerzo', 'Acción → entorno → recompensa → nueva política', 'cycle',
    speaker('Explicar un agente que prueba secuencias de planificación y recibe recompensa por plazo, costo y estabilidad.', '¿Qué recompensa produciría una estrategia indeseada?', 'Confundir recompensa diseñada con objetivo humano completo.', 'Independientemente del método, algoritmo y modelo son distintos.'),
    { items: ['Estado', 'Acción', 'Entorno', 'Recompensa', 'Política'], accent: 'green', duration: 210 }),
  s('algorithm-model', '02 · Machine Learning', 'Dos conceptos', 'El algoritmo aprende; el modelo conserva lo aprendido', 'generative',
    speaker('Separar el procedimiento de entrenamiento del conjunto de parámetros resultante.', '¿Random Forest es el algoritmo o el modelo desplegado?', 'Usar ambos términos indistintamente en documentación técnica.', 'El algoritmo necesita una señal de error.'),
    { items: ['Algoritmo · procedimiento', 'Modelo · parámetros ajustados'], accent: 'blue' }),
  s('loss', '02 · Machine Learning', 'Función de pérdida', 'Aprender empieza por medir el error', 'loss',
    speaker('Mostrar una curva de pérdida que cae durante el entrenamiento y se estabiliza.', '¿Qué comportamiento premia nuestra función de pérdida?', 'Creer que pérdida baja garantiza utilidad de negocio.', 'El gradiente indica en qué dirección ajustar.'),
    { items: ['Predicción', 'Error', 'Loss', 'Gradiente'], accent: 'red', duration: 210 }),
  s('gradient-descent', '02 · Machine Learning', 'Gradient Descent', 'Pequeños ajustes recorren la superficie del error', 'training',
    speaker('Explicar iteraciones de predicción, error, gradiente y actualización sin derivar matemáticamente.', '¿Qué ocurre si el paso de aprendizaje es demasiado grande?', 'Presentar el descenso como una garantía de óptimo global.', 'La prueba final ocurre con datos que el modelo no vio.'),
    { items: ['Predecir', 'Medir', 'Derivar', 'Ajustar', 'Repetir'], accent: 'blue', duration: 210 }),
  s('generalization', '02 · Machine Learning', 'Generalización', 'Memorizar el pasado no basta', 'overfit',
    speaker('Contrastar curva sobreajustada y patrón general; reservar train, validation y test para medir honestamente.', '¿Cómo sabremos si funciona en el siguiente proyecto?', 'Reportar solo el resultado de entrenamiento.', 'Las redes profundas amplían esta capacidad de representación.'),
    { lead: 'Train aprende · Validation decide · Test confirma', items: ['Train', 'Validation', 'Test'], accent: 'red', duration: 240 }),

  // 33—44 · Deep Learning
  s('dl-divider', '03 · Deep Learning', 'Bloque 03', 'Capas que aprenden representaciones', 'divider',
    speaker('Introducir Deep Learning como composición de transformaciones entrenables.', '¿Qué significa realmente que una red sea profunda?', 'Llamar cerebro digital a una red neuronal.', 'Comencemos por cómo una imagen se vuelve señal.'), { duration: 105 }),
  s('pixels-objects', '03 · Deep Learning', 'Representaciones', 'De píxeles a bordes; de bordes a objetos', 'layers',
    speaker('Mostrar jerarquía visual: píxel, borde, textura, parte y objeto.', '¿Qué rasgo distinguiría una grieta de una sombra?', 'Afirmar que cada capa tiene una interpretación única.', 'La unidad matemática básica es el perceptrón.'),
    { items: ['Píxeles', 'Bordes', 'Texturas', 'Partes', 'Objeto'], accent: 'blue', duration: 210 }),
  s('perceptron', '03 · Deep Learning', 'La unidad mínima', 'y = f(w · x + b)', 'perceptron',
    speaker('Desarmar entradas, pesos, sesgo, suma y activación con un ejemplo binario de riesgo.', '¿Qué peso debería tener una RFI crítica?', 'Interpretar pesos aislados como explicación causal.', 'Sin no linealidad, muchas capas colapsan en una sola.'),
    { items: ['x₁ · avance', 'x₂ · RFIs', 'w · importancia', 'b · umbral', 'y · riesgo'], duration: 240 }),
  s('non-linearity', '03 · Deep Learning', 'Activación', 'La no linealidad permite aprender fronteras complejas', 'axis',
    speaker('Contrastar una frontera lineal con una curvada y explicar el papel de ReLU u otras activaciones.', '¿Qué patrón no podría separar una sola línea?', 'Atribuir toda la capacidad a la función de activación.', 'Al conectar muchas unidades obtenemos una red.'),
    { items: ['Suma lineal', 'Activación', 'Frontera flexible', 'Patrón complejo'], accent: 'amber' }),
  s('network', '03 · Deep Learning', 'Perceptrón multicapa', 'Cada capa transforma la representación', 'network',
    speaker('Seguir el pulso desde inputs, capas ocultas y salida.', '¿Qué información se pierde o se conserva en cada capa?', 'Equiparar profundidad con inteligencia garantizada.', 'La primera dirección del cálculo es el forward pass.'),
    { accent: 'blue', duration: 240 }),
  s('forward-pass', '03 · Deep Learning', 'Forward Pass', 'La señal avanza hasta producir una predicción', 'network',
    speaker('Recorrer una inferencia completa con pesos ya definidos.', '¿Dónde aparece la probabilidad final?', 'Confundir inferencia con entrenamiento.', 'Para aprender, el error debe regresar.'),
    { items: ['Input', 'Capa 1', 'Capa 2', 'Output'], accent: 'green', duration: 210 }),
  s('backprop', '03 · Deep Learning', 'Backpropagation', 'El error reparte responsabilidad hacia atrás', 'backprop',
    speaker('Mostrar la dirección inversa del error y la actualización coordinada de pesos.', '¿Qué peso contribuyó más al error?', 'Decir que la red comprende por qué se equivocó.', 'Este cálculo esperó décadas por datos y hardware.'),
    { items: ['Forward', 'Loss', 'Backprop', 'Update'], accent: 'red', duration: 240 }),
  s('hardware', '03 · Deep Learning', 'La escala física', 'Las ideas esperaron al hardware', 'scale',
    speaker('Conectar GPU, datos, paralelismo y energía con el salto del deep learning.', '¿Cuál es el costo oculto de una inferencia más compleja?', 'Presentar eficiencia por consulta como reducción automática del consumo total.', 'La escala se materializa en parámetros.', 'IEA 2026: eficiencia por tarea cae, pero razonamiento, video y agentes consumen mucho más.'),
    { items: ['GPU', 'Datos', 'Paralelismo', 'Energía', 'Escala'], source: 'IEA · Key Questions on Energy and AI 2026', sourceUrl: 'https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary', accent: 'amber', duration: 210 }),
  s('parameters', '03 · Deep Learning', 'Parámetros', 'Conocimiento comprimido en números ajustables', 'compression',
    speaker('Explicar que los parámetros codifican regularidades distribuidas, no filas de una base de datos.', '¿Puede localizarse una norma exacta dentro de un peso?', 'Tratar parámetros como memoria documental recuperable.', 'Esa compresión puede generalizar o sobreajustarse.'),
    { items: ['Ejemplos', 'Patrones', 'Parámetros', 'Predicción'], accent: 'violet' }),
  s('under-over', '03 · Deep Learning', 'Capacidad versus evidencia', 'Underfitting y overfitting fallan por razones opuestas', 'overfit',
    speaker('Comparar modelo demasiado simple, ajuste razonable y memoria del ruido.', '¿Qué síntoma observaríamos en validación?', 'Resolver overfitting solo aumentando datos sin revisar sesgo.', 'Las representaciones también organizan significado.'),
    { lead: 'Muy simple · Generaliza · Memoriza', accent: 'red', duration: 210 }),
  s('embeddings', '03 · Deep Learning', 'Embeddings', 'El significado se vuelve geometría', 'embeddings',
    speaker('Mostrar conceptos AEC cercanos en un espacio vectorial.', '¿Qué términos deberían quedar próximos a “retraso”?', 'Tomar distancia vectorial como significado humano completo.', 'Esos vectores habitan espacios latentes de alta dimensión.'),
    { items: ['obra', 'cronograma', 'retraso', 'riesgo', 'contrato', 'adenda', 'casco', 'seguridad'], duration: 240 }),
  s('latent', '03 · Deep Learning', 'Espacio latente', 'La máquina organiza rasgos sin usar nuestras etiquetas', 'latent',
    speaker('Explicar un espacio comprimido donde dirección y distancia representan regularidades útiles.', '¿Qué transición podría representar una dirección del espacio?', 'Visualizar dos dimensiones como si fueran el espacio real completo.', 'Con estas representaciones podemos generar nuevas muestras.'),
    { items: ['Forma', 'Material', 'Riesgo', 'Contexto'], accent: 'violet', duration: 210 }),

  // 45—55 · IA generativa y multimodalidad
  s('gen-divider', '04 · IA generativa', 'Bloque 04', 'Crear nuevas muestras', 'divider',
    speaker('Separar modelos predictivos y generativos sin tratarlos como mundos aislados.', '¿Su caso necesita estimar o producir?', 'Llamar creatividad a cualquier variación estadística.', 'Primero comparemos las preguntas que resuelven.'), { duration: 105 }),
  s('predict-generate', '04 · IA generativa', 'Dos preguntas', '¿Qué es? versus ¿qué podría producirse?', 'generative',
    speaker('Contrastar detección de casco con generación de señalización propuesta.', '¿Dónde combinarían ambos enfoques en obra?', 'Suponer que generación produce una solución válida por sí sola.', 'Los modelos generativos recombinan patrones aprendidos.'),
    { items: ['Predictiva · estima o clasifica', 'Generativa · produce una muestra'], accent: 'green' }),
  s('patterns-not-nothing', '04 · IA generativa', 'Origen de la salida', 'La IA generativa no crea desde la nada', 'compression',
    speaker('Enseñar el ciclo datos, representación, distribución y muestra.', '¿Qué sesgos del corpus reaparecerán en la salida?', 'Reducir el proceso a copiar ejemplos exactos.', 'En texto, la muestra se construye token por token.'),
    { items: ['Datos', 'Distribución', 'Condición', 'Muestra'], accent: 'violet' }),
  s('generate-text', '04 · IA generativa', 'Generación de texto', 'Una secuencia se construye decisión por decisión', 'next-token',
    speaker('Mostrar probabilidades del siguiente token y repetición autoregresiva.', '¿Qué cambia cuando añadimos una cláusula al contexto?', 'Confundir probabilidad alta con verdad.', 'En imagen, otro mecanismo retira ruido progresivamente.'),
    { lead: '“El proyecto está…”', items: ['retrasado · 42', 'en curso · 28', 'completo · 17', 'bloqueado · 13'], duration: 210 }),
  s('diffusion', '04 · IA generativa', 'Difusión', 'Construir una imagen retirando ruido', 'diffusion',
    speaker('Recorrer ruido, estructura, detalle y forma condicionada por instrucciones o referencias.', '¿Qué condición debe permanecer fija durante la edición?', 'Presentar denoising como recuperación de una imagen preexistente.', 'La imagen generativa ya funciona como un ecosistema de edición.'),
    { items: ['Ruido', 'Estructura', 'Detalle', 'Forma'], accent: 'violet', duration: 270 }),
  s('image-models', '04 · IA generativa', 'Imagen · corte 21-07-2026', 'Generar, editar y controlar son capacidades distintas', 'tool-landscape',
    speaker('Clasificar modelos de imagen por generación, edición con referencia, velocidad, integración y control.', '¿El caso requiere creatividad abierta o consistencia geométrica?', 'Declarar un ganador universal por calidad estética.', 'Estas capacidades convergen con texto, audio y video.', 'Google Gemini Models 2026; OpenAI Models 2026; Adobe Firefly.'),
    { items: ['GPT Image 2 · generación + edición', 'Nano Banana 2 · edición eficiente', 'Firefly · flujo creativo', 'FLUX · ecosistema abierto'], source: 'Fuentes oficiales de OpenAI, Google y Adobe · corte 21-07-2026', sourceUrl: 'https://ai.google.dev/gemini-api/docs/models', accent: 'blue', duration: 210 }),
  s('multimodal', '04 · IA generativa', 'Multimodalidad', 'Texto, imagen, audio, video y geometría convergen', 'multimodal',
    speaker('Unir foto de obra, plano, especificación y pregunta en una sola tarea.', '¿Qué modalidad aporta evidencia y cuál aporta contexto?', 'Asumir que multimodal significa precisión homogénea.', 'Para controlar el resultado visual necesitamos una especificación.'),
    { items: ['Texto', 'Imagen', 'Audio', 'Video', 'BIM'], accent: 'blue', duration: 210 }),
  s('visual-prompt', '04 · IA generativa', 'Dirección visual', 'El prompt visual es una especificación de escena', 'layers',
    speaker('Ordenar sujeto, entorno, composición, luz, material, cámara y restricciones.', '¿Qué variable visual no puede quedar ambigua?', 'Escribir listas de adjetivos sin relaciones espaciales.', 'En AEC la referencia y las invariantes son críticas.'),
    { items: ['Sujeto', 'Entorno', 'Composición', 'Luz + material', 'Cámara', 'Restricciones'], accent: 'violet' }),
  s('aec-image-workflow', '04 · IA generativa', 'Caso AEC', 'Referencia → variaciones → control → lámina', 'journey',
    speaker('Mostrar un flujo de visualización que conserva geometría, ejes, niveles y accesos mientras explora lenguaje visual.', '¿Qué parte debe bloquearse antes de generar?', 'Usar una imagen convincente como evidencia técnica.', 'Incluso con control, persisten fallas específicas.'),
    { items: ['Captura BIM', 'Invariantes', 'Dirección visual', 'Variaciones', 'Revisión', 'Lámina'], accent: 'green', duration: 240 }),
  s('image-failures', '04 · IA generativa', 'Lo que todavía falla', 'Coherencia visual no garantiza coherencia técnica', 'matrix',
    speaker('Enumerar geometría, texto, conteo, consistencia entre vistas y trazabilidad como fallas recurrentes.', '¿Qué error sería invisible para un cliente no técnico?', 'Convertir limitaciones actuales en prohibiciones permanentes.', 'La confianza exige procedencia y revisión.'),
    { items: ['Geometría · deformación', 'Texto · símbolos incorrectos', 'Conteo · objetos inconsistentes', 'Vistas · continuidad débil', 'Escala · proporciones plausibles'], accent: 'red' }),
  s('provenance', '04 · IA generativa', 'Autoría y confianza', 'Toda imagen profesional necesita procedencia', 'guardrails',
    speaker('Cerrar con fuentes, referencias, licencia, cambios, revisión y etiqueta de representación.', '¿Podría otra persona reconstruir cómo se produjo la imagen?', 'Creer que añadir una etiqueta elimina responsabilidad.', 'Ahora entraremos al mecanismo que domina el lenguaje.'),
    { items: ['Fuente', 'Referencia', 'Cambios', 'Licencia', 'Revisión', 'Uso'], accent: 'green' }),

  // 56—67 · LLM y Transformers
  s('llm-divider', '05 · LLM y Transformers', 'Bloque 05', 'Lenguaje como predicción contextual', 'divider',
    speaker('Abrir los Large Language Models como modelos de secuencia entrenados a gran escala.', '¿Qué hace posible que una tarea de predicción produzca tantas capacidades?', 'Describir el modelo como buscador de frases.', 'La primera unidad real no es la palabra.'), { duration: 105 }),
  s('llm', '05 · LLM y Transformers', 'Large Language Model', 'Un LLM modela distribuciones de secuencias', 'compression',
    speaker('Definir LLM por objetivo de entrenamiento, escala y arquitectura; no por interfaz de chat.', '¿ChatGPT es el modelo o el producto?', 'Equiparar chatbot con LLM.', 'El texto primero se divide en tokens.'),
    { items: ['Corpus', 'Tokens', 'Parámetros', 'Distribución'], accent: 'violet' }),
  s('tokens', '05 · LLM y Transformers', 'Tokenización', 'La frase se convierte en piezas', 'tokens',
    speaker('Seguir frase, tokens, IDs y entrada al modelo; aclarar que cada tokenizador segmenta distinto.', '¿Un token equivale siempre a una palabra?', 'Usar la segmentación didáctica como representación exacta.', 'Cada ID se transforma en un vector.'),
    { lead: '“La obra avanza con evidencia”', items: ['La', ' obra', ' avanza', ' con', ' evidencia'], duration: 270 }),
  s('token-vector', '05 · LLM y Transformers', 'Del token al número', 'ID → embedding → representación contextual', 'embeddings',
    speaker('Separar ID discreto, embedding inicial y representación actualizada por contexto.', '¿La palabra “banco” ocupa siempre la misma posición contextual?', 'Confundir embedding estático con significado definitivo.', 'El orden también debe codificarse.'),
    { items: ['token', 'posición', 'contexto', 'vector'], accent: 'blue', duration: 210 }),
  s('position', '05 · LLM y Transformers', 'Orden', 'Las mismas palabras en otro orden dicen otra cosa', 'axis',
    speaker('Comparar dos secuencias y explicar información posicional.', '¿Qué cambia entre “obra no aprobada” y “obra aprobada”?', 'Suponer que atención por sí sola conoce el orden.', 'Con posición y vectores aparece self-attention.'),
    { items: ['Token', 'Posición', 'Relación', 'Sentido'], accent: 'amber' }),
  s('attention', '05 · LLM y Transformers', 'Self-Attention', 'Cada token pregunta: ¿quién me importa?', 'attention',
    speaker('Seleccionar “No” y observar cómo redistribuye la atención de “aprobar”.', '¿Qué palabra cambia el sentido de la instrucción?', 'Interpretar cada peso de atención como explicación causal total.', 'Varias cabezas observan relaciones diferentes.'),
    { lead: '“No aprobar el cambio sin sustento”', items: ['No', 'aprobar', 'el', 'cambio', 'sin', 'sustento'], accent: 'blue', duration: 300 }),
  s('transformer', '05 · LLM y Transformers', 'Arquitectura Transformer', 'Atención + residuales + normalización + MLP', 'transformer',
    speaker('Construir un bloque Transformer y explicar que se repite muchas veces.', '¿Qué componente mezcla información entre tokens?', 'Reducir Transformer únicamente a atención.', 'El aprendizaje comienza antes de recibir instrucciones humanas.', 'Vaswani et al., Attention Is All You Need, 2017.'),
    { items: ['Embeddings', 'Multi-head attention', 'Residual + norm', 'Feed-forward', 'Salida'], source: 'Vaswani et al. · Attention Is All You Need · 2017', sourceUrl: 'https://arxiv.org/abs/1706.03762', duration: 240 }),
  s('pretraining', '05 · LLM y Transformers', 'Pretraining', 'El texto se convierte en su propia señal de aprendizaje', 'cycle',
    speaker('Mostrar texto, ocultar siguiente token, predecir, comparar y ajustar pesos.', '¿Dónde aparece la etiqueta en aprendizaje autosupervisado?', 'Decir que internet se almacena literalmente dentro del modelo.', 'Luego el post-training orienta comportamiento.'),
    { items: ['Texto', 'Ocultar', 'Predecir', 'Comparar', 'Ajustar'], accent: 'violet', duration: 210 }),
  s('alignment', '05 · LLM y Transformers', 'Post-training', 'Capacidad y comportamiento se entrenan en etapas distintas', 'alignment',
    speaker('Diferenciar SFT, preferencias, seguridad e instruction following.', '¿Una respuesta educada implica mayor conocimiento?', 'Confundir alineación con ausencia de error.', 'En uso, el modelo vuelve a elegir el siguiente token.'),
    { items: ['Pretraining', 'SFT', 'Preferencias', 'Seguridad', 'Producto'], accent: 'green', duration: 210 }),
  s('next-token', '05 · LLM y Transformers', 'Inferencia', 'Generar es elegir y repetir', 'next-token',
    speaker('Mostrar distribución, selección, incorporación al contexto y nueva predicción.', '¿Qué ocurre si seleccionamos siempre el token más probable?', 'Tratar la distribución como una lista de hechos.', 'El contexto usado durante inferencia no es memoria permanente.'),
    { lead: '“El proyecto está…”', items: ['retrasado · 42', 'en curso · 28', 'completo · 17', 'bloqueado · 13'], duration: 240 }),
  s('memory', '05 · LLM y Transformers', 'Context window', 'Contexto no es memoria permanente', 'memory',
    speaker('Separar mesa de trabajo, parámetros y memoria externa corporativa.', '¿Dónde debería vivir una norma actualizable?', 'Prometer que una conversación actualiza los pesos del modelo.', 'Esta arquitectura explica por qué el modelo puede alucinar.'),
    { items: ['Parámetros · aprendizaje previo', 'Contexto · información presente'], accent: 'blue' }),
  s('hallucination', '05 · LLM y Transformers', 'Alucinación', 'Plausibilidad ≠ veracidad', 'hallucination',
    speaker('Vincular la alucinación con el objetivo de continuidad y presentar grounding, tools, citas, evals y revisión.', '¿Qué afirmación exige fuente antes de actuar?', 'Afirmar que una sola técnica elimina alucinaciones.', 'Para aplicar criterio también debemos conocer el ecosistema.'),
    { items: ['Grounding', 'RAG', 'Tools', 'Evals', 'HITL'], accent: 'red', duration: 240 }),

  // 68—74 · Ecosistema de modelos y herramientas
  s('model-landscape', '06 · Ecosistema', 'Corte verificado · 21-07-2026', 'El mercado se organiza por familias de trabajo', 'tool-landscape',
    speaker('Presentar familias actuales sin convertir la escena en un ranking: frontier, eficientes, open-weight, imagen, voz y agentes.', '¿Qué capacidad necesita realmente la tarea?', 'Congelar una arquitectura a nombres que cambian cada mes.', 'Veamos los principales ecosistemas como productos, no solo modelos.', 'Documentación oficial de OpenAI, Google, Anthropic, xAI y Meta; corte 21-07-2026.'),
    { items: ['OpenAI · GPT-5.6', 'Google · Gemini 3.x', 'Anthropic · Claude 5 / 4.8', 'xAI · modelos agentivos', 'Meta · Llama 4'], source: 'Fuentes oficiales de proveedores · corte 21-07-2026', sourceUrl: 'https://developers.openai.com/api/docs/models/all', accent: 'blue', duration: 240 }),
  s('openai-ecosystem', '06 · Ecosistema', 'OpenAI', 'ChatGPT, modelos, Codex y API son capas distintas', 'layers',
    speaker('Separar producto conversacional, familia de modelos, agente de código, herramientas y plataforma API.', '¿Qué capa compra el usuario y cuál integra el desarrollador?', 'Usar ChatGPT y GPT como sinónimos.', 'Google integra otra combinación de modelos, productividad y medios.', 'OpenAI Models y Model Guidance, consultados 21-07-2026.'),
    { items: ['ChatGPT · producto', 'GPT-5.6 · modelos', 'Codex · agente de código', 'Tools · búsqueda + archivos', 'API · integración'], source: 'OpenAI Developers · 21-07-2026', sourceUrl: 'https://developers.openai.com/api/docs/models/all', accent: 'green', duration: 210 }),
  s('google-ecosystem', '06 · Ecosistema', 'Google', 'Gemini conecta modelos, Workspace, investigación y medios', 'layers',
    speaker('Ubicar Gemini API, Workspace, NotebookLM, Deep Research, modelos de imagen y video como superficies con propósitos distintos.', '¿Qué ventaja aporta trabajar sobre documentos propios?', 'Asumir que una marca única implica el mismo modelo detrás.', 'Anthropic prioriza otra combinación de agentes, contexto y empresa.', 'Google AI for Developers, Models, actualizado julio de 2026.'),
    { items: ['Gemini · modelos', 'Workspace · productividad', 'NotebookLM · fuentes', 'Deep Research · investigación', 'Imagen + video · medios'], source: 'Google AI for Developers · 21-07-2026', sourceUrl: 'https://ai.google.dev/gemini-api/docs/models', accent: 'blue', duration: 210 }),
  s('anthropic-ecosystem', '06 · Ecosistema', 'Anthropic', 'Claude combina conversación, código y trabajo agentivo', 'layers',
    speaker('Distinguir Claude como producto, modelos, Claude Code y despliegue empresarial.', '¿Cuándo importa más contexto, latencia o autonomía?', 'Convertir una fortaleza declarada por proveedor en evaluación universal.', 'Otros productos cubren búsqueda, open-weight y copilotos.', 'Claude Platform Models Overview, consultado 21-07-2026.'),
    { items: ['Claude · producto', 'Fable / Opus / Sonnet · modelos', 'Claude Code · desarrollo', 'Tools + MCP · acciones', 'Cloud · empresa'], source: 'Anthropic Claude Platform · 21-07-2026', sourceUrl: 'https://platform.claude.com/docs/en/about-claude/models/overview', accent: 'violet', duration: 210 }),
  s('other-ecosystems', '06 · Ecosistema', 'No son equivalentes', 'Open-weight, búsqueda, copilotos y plataformas', 'matrix',
    speaker('Clasificar xAI, Meta/Llama, Copilot y Perplexity por producto, despliegue, búsqueda y control.', '¿Necesitan un chatbot, un modelo o un sistema integrado?', 'Comparar productos completos solo con benchmarks del modelo.', 'La elección correcta depende de la tarea.'),
    { items: ['xAI · chat + búsqueda + media', 'Meta/Llama · pesos y despliegue', 'Copilot · integración Microsoft/GitHub', 'Perplexity · búsqueda asistida'], accent: 'amber' }),
  s('no-universal-winner', '06 · Ecosistema', 'Criterio de selección', 'No existe un ganador universal', 'matrix',
    speaker('Comparar por investigación, código, documentos, privacidad, costo, latencia y tool use.', '¿Qué tres criterios pesan más en su proceso?', 'Usar un benchmark agregado como decisión de compra.', 'Un router puede automatizar parte de esta elección.'),
    { items: ['Investigación · fuentes', 'Código · ejecución + pruebas', 'Documentos · contexto + citas', 'Empresa · privacidad + control', 'Operación · costo + latencia'], accent: 'green', duration: 210 }),
  s('model-routing', '06 · Ecosistema', 'Model Routing', 'Cada tarea merece el modelo suficiente', 'routing',
    speaker('Mostrar clasificación de tarea y envío a modelo rápido, multimodal, razonador, local o especializado.', '¿Qué tareas no necesitan el modelo más grande?', 'Optimizar costo sacrificando calidad crítica sin evals.', 'Elegido el modelo, la calidad depende de instrucciones y contexto.'),
    { items: ['Clasificar · modelo rápido', 'Analizar · modelo razonador', 'Ver · multimodal', 'Privado · modelo local', 'Escalar · modelo eficiente'], accent: 'blue', duration: 240 }),

  // 75—82 · Prompt engineering y productividad
  s('prompt-spec', '07 · Prompt y productividad', 'Prompt Engineering', 'Un prompt es una especificación operativa', 'generative',
    speaker('Contrastar deseo ambiguo con objetivo, contexto, restricciones y verificación.', '¿Qué criterio permitiría rechazar una mala respuesta?', 'Confundir longitud con calidad.', 'Las instrucciones también tienen jerarquía.'),
    { items: ['Deseo · “haz un informe”', 'Especificación · objetivo + evidencia + criterio'], accent: 'violet', duration: 180 }),
  s('instruction-layers', '07 · Prompt y productividad', 'Capas de instrucciones', 'Las reglas superiores delimitan las inferiores', 'layers',
    speaker('Explicar system, developer, user, assistant y tool como capas con prioridades y funciones.', '¿Qué ocurre si un documento intenta cambiar las reglas?', 'Mostrar la jerarquía como control perfecto contra ataques.', 'Dentro de la capa del usuario, un prompt robusto tiene anatomía.'),
    { items: ['System · límites', 'Developer · producto', 'User · intención', 'Assistant · continuidad', 'Tool · evidencia'], accent: 'blue', duration: 210 }),
  s('prompt-anatomy', '07 · Prompt y productividad', 'Anatomía', 'Objetivo + contexto + datos + tarea + criterio', 'layers',
    speaker('Construir un prompt evaluable con objetivo, audiencia, datos, restricciones, formato y control de calidad.', '¿Qué dato evita una respuesta genérica?', 'Incluir proceso interno innecesario o datos sensibles.', 'Los ejemplos pueden enseñar el patrón dentro del contexto.'),
    { items: ['Objetivo', 'Contexto', 'Datos', 'Tarea', 'Restricciones', 'Formato', 'Criterio', 'Verificación'], accent: 'green', duration: 210 }),
  s('shots', '07 · Prompt y productividad', 'In-context learning', 'Zero-shot, one-shot y few-shot cambian la referencia', 'shots',
    speaker('Resolver la misma tarea sin ejemplo, con uno y con varios ejemplos contrastivos.', '¿Qué ejemplo enseñaría mejor el estándar de calidad?', 'Usar ejemplos inconsistentes o con errores.', 'El prompt es solo una pieza del contexto.'),
    { items: ['Zero-shot · instrucción', 'Few-shot · patrón por ejemplos'], accent: 'violet' }),
  s('context', '07 · Prompt y productividad', 'Context Engineering', 'El prompt es una pieza. El contexto es el sistema.', 'system-map',
    speaker('Integrar instrucciones, documentos, historial, memoria, herramientas, permisos y resultados intermedios.', '¿Qué información debería excluirse del contexto?', 'Llenar la ventana sin priorizar relevancia.', 'Incluso con buen contexto, la generación puede variar.'),
    { items: ['Instrucciones', 'Documentos', 'Historial', 'Memoria', 'Tools', 'Estado', 'Permisos'], accent: 'blue', duration: 240 }),
  s('temperature', '07 · Prompt y productividad', 'Variación', 'Temperatura redistribuye opciones; no agrega verdad', 'temperature',
    speaker('Comparar una distribución concentrada, equilibrada y abierta para informe técnico, ideación y copy.', '¿Qué tarea necesita consistencia y cuál diversidad?', 'Usar temperatura alta como sustituto de creatividad dirigida.', 'La productividad emerge de un ciclo, no de una respuesta.'),
    { items: ['0,1 · informe técnico', '0,7 · exploración', '1,2 · ideación'], accent: 'amber', duration: 210 }),
  s('productivity-flywheel', '07 · Prompt y productividad', 'Flywheel', 'Capturar → organizar → generar → revisar → reutilizar', 'cycle',
    speaker('Conectar Obsidian, fuentes, asistentes, plantillas y automatización como sistema acumulativo.', '¿Qué output de hoy puede convertirse en activo reutilizable?', 'Automatizar contenido que nunca fue validado.', 'Diez prácticas concentran el mayor retorno.'),
    { items: ['Capturar', 'Organizar', 'Generar', 'Revisar', 'Convertir', 'Reutilizar'], accent: 'green', duration: 240 }),
  s('high-return', '07 · Prompt y productividad', 'Prácticas de alto retorno', 'La calidad aumenta cuando separar, comparar y medir', 'matrix',
    speaker('Agrupar diez técnicas en cinco pares: audiencia+objetivo, ejemplos+rubrics, generar+criticar, fuentes+archivos y plantilla+métrica.', '¿Qué par incorporarán primero?', 'Crear rituales complejos para tareas simples.', 'El siguiente paso es convertir el trabajo en pipeline.'),
    { items: ['Audiencia + objetivo', 'Ejemplos + rúbrica', 'Generar + criticar', 'Fuentes + archivos', 'Plantilla + métrica'], accent: 'violet', duration: 210 }),

  // 83—90 · Pipelines, RAG y agentes
  s('pipeline', '08 · Sistemas y agentes', 'Pipeline', 'Ingesta → transformación → modelo → verificación → entrega', 'pipeline',
    speaker('Mostrar entrada, contratos, procesamiento, evaluación, salida y monitoreo como cadena auditable.', '¿En qué paso falla hoy su proceso?', 'Poner el modelo en el centro y ocultar datos y controles.', 'El contrato de datos hace confiables las conexiones.'),
    { items: ['Ingesta', 'Validación', 'Transformación', 'Modelo', 'Verificación', 'Entrega'], accent: 'green', duration: 240 }),
  s('etl-contracts', '08 · Sistemas y agentes', 'ETL + contratos', 'Cada flecha necesita un formato verificable', 'layers',
    speaker('Definir Extract, Transform, Load, schema, validación, error y owner con reportes diarios AEC.', '¿Qué campo obligatorio suele faltar?', 'Confiar en texto libre cuando el proceso requiere estructura.', 'Con datos preparados podemos recuperar evidencia.'),
    { items: ['Extract · origen', 'Transform · limpieza', 'Load · destino', 'Schema · contrato', 'Validación · gate'], accent: 'blue' }),
  s('rag', '08 · Sistemas y agentes', 'RAG', 'Entregar el expediente antes de responder', 'rag',
    speaker('Recorrer pregunta, embedding, búsqueda, fragmentos, contexto y respuesta con citas.', '¿Qué documento vigente debería aparecer en el top-k?', 'Confundir retrieval con actualización de pesos.', 'La calidad depende de cómo se recupera.'),
    { items: ['Pregunta', 'Embedding', 'Búsqueda', 'Top-k', 'LLM', 'Citas'], accent: 'green', duration: 300 }),
  s('retrieval-quality', '08 · Sistemas y agentes', 'Retrieval', 'Chunking, metadata y reranking deciden la respuesta', 'vectors',
    speaker('Explicar búsqueda léxica, semántica, híbrida, filtros y reranking con una tabla partida incorrectamente.', '¿Qué metadata evitaría mezclar versiones?', 'Culpar al LLM cuando el fragmento recuperado era incorrecto.', 'RAG y fine-tuning resuelven problemas distintos.'),
    { items: ['Chunking', 'Metadata', 'BM25', 'Embeddings', 'Hybrid', 'Rerank'], accent: 'blue', duration: 240 }),
  s('rag-tune', '08 · Sistemas y agentes', 'Decisión de arquitectura', 'Prompt instruye. RAG informa. Fine-tuning especializa.', 'rag-tune',
    speaker('Comparar conocimiento dinámico, comportamiento estable e instrucción puntual.', '¿Una norma cambiante debería ir a los pesos?', 'Usar fine-tuning como base de datos confiable.', 'Con conocimiento y herramientas aparece el agente.'),
    { items: ['RAG · conocimiento vigente', 'Fine-tuning · comportamiento estable'], accent: 'violet', duration: 210 }),
  s('agent', '08 · Sistemas y agentes', 'Anatomía de un agente', 'Objetivo + contexto + herramientas + estado + límites', 'agent',
    speaker('Distinguir agente de chatbot por capacidad de planificar, actuar, observar y continuar bajo políticas.', '¿Qué herramienta necesita para cerrar la tarea?', 'Atribuir autonomía sin definir permisos ni stop criteria.', 'El bucle ReAct convierte intención en pasos.'),
    { items: ['Objetivo', 'LLM', 'Contexto', 'Memoria', 'Tools', 'Estado', 'Evals', 'Políticas'], accent: 'violet', duration: 240 }),
  s('react', '08 · Sistemas y agentes', 'ReAct + tool use', 'Observar → razonar → actuar → evaluar', 'react',
    speaker('Animar un ciclo de observación, acción estructurada, resultado y evaluación.', '¿Qué evidencia permite continuar o detenerse?', 'Exponer razonamiento interno como requisito de auditoría.', 'MCP estandariza cómo se conectan herramientas.'),
    { items: ['Observar', 'Planificar', 'Actuar', 'Resultado', 'Evaluar', 'Stop'], accent: 'green', duration: 300 }),
  s('mcp', '08 · Sistemas y agentes', 'MCP + seguridad', 'Conectar herramientas amplía capacidad y superficie de riesgo', 'mcp',
    speaker('Explicar host, cliente, servidor, herramientas y resultados; añadir permisos, presupuesto, timeout, logs y aprobación humana.', '¿Qué acción debe requerir aprobación explícita?', 'Presentar un protocolo como sustituto de gobernanza.', 'Ahora llevaremos el sistema al ciclo de vida AEC.'),
    { items: ['Host', 'Cliente', 'Servidor', 'Tool', 'Resultado', 'Aprobación'], accent: 'blue', duration: 270 }),

  // 91—99 · Aplicación AEC y recorrido del diplomado
  s('aec-cycle', '09 · Aplicación AEC', 'Ciclo de vida', 'La IA cambia de función a lo largo del proyecto', 'aec-cycle',
    speaker('Mapear estrategia, diseño, ingeniería, preconstrucción, obra, entrega y operación con el tipo de IA adecuado.', '¿Dónde existe mejor combinación de dato, dolor y decisión?', 'Buscar un único caso transversal para todas las etapas.', 'Comencemos por diseño y preconstrucción.'),
    { items: ['Estrategia', 'Diseño', 'Ingeniería', 'Preconstrucción', 'Construcción', 'Entrega', 'Operación'], accent: 'green', duration: 240 }),
  s('design-precon', '09 · Aplicación AEC', 'Diseño + preconstrucción', 'Requisitos → alternativas → análisis → decisión', 'journey',
    speaker('Conectar análisis de sitio, requisitos, licitaciones, estimación y planificación con revisión humana.', '¿Qué alternativa puede generar la IA y qué criterio decide?', 'Confundir variedad de opciones con calidad de diseño.', 'En documentación BIM, RAG aporta trazabilidad.'),
    { items: ['Requisitos', 'Sitio', 'Alternativas', 'Análisis', 'Costo', 'Decisión'], accent: 'violet', duration: 210 }),
  s('aec-rag', '09 · Aplicación AEC', 'Asistente BIM y normativa', 'Pregunta → expediente vigente → respuesta citada', 'aec-rag',
    speaker('Integrar BEP, EIR, normas, contratos y versiones en un flujo RAG con permisos.', '¿Qué fuente debe prevalecer si dos documentos contradicen?', 'Permitir respuestas sin versión ni ubicación exacta.', 'Otros datos permiten anticipar retrasos y costos.'),
    { items: ['Pregunta', 'BEP + EIR + norma', 'Permisos', 'Top-k', 'Respuesta', 'Cita'], accent: 'green', duration: 300 }),
  s('delay-cost', '09 · Aplicación AEC', 'Predicción', 'El modelo estima riesgo; el equipo decide la acción', 'threshold',
    speaker('Mostrar inputs, probabilidad, umbral, acción preventiva y métrica de negocio.', '¿Qué intervención cambia cuando el riesgo supera 0,60?', 'Presentar predicción como certeza contractual.', 'La cámara añade otra fuente de evidencia.'),
    { items: ['Inputs', 'Probabilidad', 'Umbral', 'Acción', 'Impacto'], accent: 'amber', duration: 240 }),
  s('vision', '09 · Aplicación AEC', 'Computer Vision en obra', 'Detectar no es decidir', 'vision',
    speaker('Distinguir clasificación, detección, segmentación y tracking; conectar evidencia con alerta y cierre.', '¿Qué falso positivo sería operacionalmente costoso?', 'Confundir bounding box con sistema de seguridad completo.', 'La generación visual resuelve otra clase de problema.'),
    { items: ['Captura', 'Detección', 'Riesgo', 'Alerta', 'Evidencia'], accent: 'blue', duration: 240 }),
  s('generative-design', '09 · Aplicación AEC', 'Dos disciplinas', 'Diseño generativo optimiza; imagen generativa representa', 'generative',
    speaker('Separar búsqueda sobre variables y restricciones de producción visual condicionada.', '¿El objetivo es mejorar desempeño o comunicar una opción?', 'Usar un render como resultado de optimización técnica.', 'Los agentes pueden conectar ambas capacidades con herramientas.'),
    { items: ['Diseño generativo · optimiza restricciones', 'Imagen generativa · produce representación'], accent: 'violet', duration: 210 }),
  s('connected-agent', '09 · Aplicación AEC', 'Agente AEC conectado', 'Leer, consultar, ejecutar, verificar y registrar', 'system-map',
    speaker('Visualizar un agente que consulta BEP, ACC, base de datos, modelo y APIs antes de generar reporte y pedir aprobación.', '¿Qué acción sería irreversible?', 'Dar acceso amplio porque la demo funciona.', 'La implementación empieza por un problema y un baseline.'),
    { items: ['BEP', 'ACC', 'Base de datos', 'Modelo BIM', 'API', 'Reporte', 'Aprobación'], accent: 'blue', duration: 270 }),
  s('ai-first-playbook', '09 · Aplicación AEC', 'Playbook AI-First', 'Problema → baseline → prototipo → evaluación → escala', 'journey',
    speaker('Recorrer diez pasos agrupados: problema y baseline; datos y riesgo; prototipo y evals; integración y adopción; escala y monitoreo.', '¿Cuál sería el baseline antes de automatizar?', 'Medir éxito solo por uso o novedad.', 'El diplomado convierte este playbook en práctica y evidencia.'),
    { items: ['Problema', 'Baseline', 'Datos', 'Prototipo', 'Evals', 'Escala'], accent: 'green', duration: 240 }),
  s('diploma-system', '09 · Aplicación AEC', 'Experiencia del diplomado', 'Aprender → practicar → demostrar → implementar', 'diploma-loop',
    speaker('Integrar casos reales, expertos, laboratorio, agente 24/7, WhatsApp, automatizaciones posclase, badges, XP, biblioteca, comunidad, evaluación y portafolio como un sistema.', '¿Qué evidencia demostrará una habilidad al terminar?', 'Presentar beneficios como catálogo sin relación con aprendizaje.', 'El cierre condensará la arquitectura completa.'),
    { items: ['Casos + expertos', 'Laboratorio + proyecto', 'Agente + WhatsApp', 'Recursos automáticos', 'Badges + XP', 'Portafolio verificable'], accent: 'violet', duration: 270 }),

  // 100 · Cierre
  s('closing', 'Cierre', 'Cinco ideas para no perderse', 'La ventaja es convertir conocimiento y contexto en un sistema que mejora', 'closing',
    speaker('Cerrar con cinco ideas: IA es el campo; ML aprende patrones; LLM predice tokens; contexto y evals crean utilidad; el valor aparece dentro de un proceso real.', '¿Qué problema convertirán primero en un sistema medible?', 'Cerrar con una promesa abstracta sin siguiente acción.', 'El recorrido continúa en los laboratorios y proyectos del diplomado.'),
    { lead: 'Modelo + datos + contexto + herramientas + evaluación + criterio humano.', accent: 'violet', duration: 270 }),
]

export const MASTERCLASS_FPS = 30
export const MASTERCLASS_WIDTH = 1920
export const MASTERCLASS_HEIGHT = 1080

export const MASTERCLASS_SCENES = MASTERCLASS_SLIDES.reduce<Array<{ slide: MasterclassSlide; start: number }>>((acc, slide) => {
  const previous = acc[acc.length - 1]
  acc.push({ slide, start: previous ? previous.start + previous.slide.duration : 0 })
  return acc
}, [])

export const MASTERCLASS_DURATION = MASTERCLASS_SLIDES.reduce((sum, slide) => sum + slide.duration, 0)

export const MASTERCLASS_BLOCKS = [
  { id: '01-oportunidad', title: 'Oportunidad y problema', startIndex: 0, endIndex: 7 },
  { id: '02-mapa', title: 'Mapa mental e historia', startIndex: 8, endIndex: 17 },
  { id: '03-machine-learning', title: 'Machine Learning', startIndex: 18, endIndex: 31 },
  { id: '04-deep-learning', title: 'Deep Learning', startIndex: 32, endIndex: 43 },
  { id: '05-generativa', title: 'IA generativa', startIndex: 44, endIndex: 54 },
  { id: '06-llm', title: 'LLM y Transformers', startIndex: 55, endIndex: 66 },
  { id: '07-ecosistema', title: 'Ecosistema de modelos', startIndex: 67, endIndex: 73 },
  { id: '08-prompt', title: 'Prompt y productividad', startIndex: 74, endIndex: 81 },
  { id: '09-sistemas', title: 'Sistemas y agentes', startIndex: 82, endIndex: 89 },
  { id: '10-aec', title: 'Aplicación AEC y cierre', startIndex: 90, endIndex: 99 },
] as const

export const getMasterclassBlockDuration = (blockId: string) => {
  const block = MASTERCLASS_BLOCKS.find((item) => item.id === blockId) ?? MASTERCLASS_BLOCKS[0]
  return MASTERCLASS_SLIDES.slice(block.startIndex, block.endIndex + 1).reduce((sum, slide) => sum + slide.duration, 0)
}

export const SIGNATURE_SLIDE_IDS = [
  'market', 'alphago', 'regression', 'classification', 'clustering', 'loss', 'perceptron',
  'network', 'backprop', 'embeddings', 'diffusion', 'tokens', 'attention', 'rag', 'react',
  'mcp', 'aec-rag', 'vision',
] as const
