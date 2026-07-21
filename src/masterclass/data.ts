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

const s = (
  id: string,
  module: string,
  eyebrow: string,
  title: string,
  visual: VisualKind,
  note: string,
  options: Partial<Omit<MasterclassSlide, 'id' | 'module' | 'eyebrow' | 'title' | 'visual' | 'note'>> = {},
): MasterclassSlide => ({ id, module, eyebrow, title, visual, note, duration: 150, accent: 'violet', ...options })

export const MASTERCLASS_SLIDES: MasterclassSlide[] = [
  s('cover', 'Apertura', 'Sesión 0 · Diplomado IA aplicada al sector AEC', 'IA: de patrones a decisiones', 'cover',
    'Abre sin biografía. La promesa es entender el mapa completo: qué aprende un modelo, cómo se conecta con datos y herramientas, y dónde debe decidir una persona.',
    { lead: 'Un recorrido visual por modelos, sistemas y agentes que ya cambian cómo diseñamos, construimos y decidimos.', duration: 210 }),
  s('market', 'Apertura', 'El cambio ya ocurrió', 'La adopción dejó de ser experimental', 'market',
    'Presenta las tres cifras como señales, no como espectáculo. Une adopción, cambio de habilidades y retorno local. La brecha no es acceso a herramientas: es capacidad para integrarlas con criterio.',
    { items: ['88% · de organizaciones usan IA', '39% · de habilidades cambiarán hacia 2030', '2,5× · ROI promedio reportado en Perú'], source: 'Stanford AI Index 2026 · WEF Future of Jobs 2025 · Microsoft/IDC Perú 2024', sourceUrl: 'https://hai.stanford.edu/ai-index/2026-ai-index-report', accent: 'blue', duration: 210 }),
  s('evolution', 'Apertura', 'Una curva de 70 años', 'De reglas escritas a sistemas que actúan', 'timeline',
    'Recorre la evolución: IA simbólica, machine learning, deep learning, transformers, copilotos y agentes. Cada salto cambia qué delegamos y qué debemos controlar.',
    { items: ['1956 · IA simbólica', '1997 · máquinas expertas', '2012 · deep learning', '2017 · transformers', '2022 · IA generativa', '2026 · sistemas agentivos'], duration: 180 }),
  s('alphago', 'Apertura', 'Una historia que cambió el tablero', 'AlphaGo encontró la jugada que nadie esperaba', 'chess',
    'Cuenta la jugada 37 contra Lee Sedol: al principio pareció un error; después reveló una estrategia nueva. La lección no es que la máquina “piense como humano”, sino que explora patrones fuera de nuestra intuición.',
    { lead: 'La sorpresa no fue ganar. Fue descubrir otra manera de jugar.', accent: 'green', duration: 210 }),
  s('criterion', 'Apertura', 'La ventaja humana', 'El humano no compite en velocidad; compite en criterio.', 'quote',
    'Define el nuevo rol profesional: formular el problema, seleccionar contexto, validar resultados, diseñar procesos y asumir la decisión responsable.',
    { items: ['entender el problema', 'definir contexto', 'validar resultados', 'diseñar procesos', 'decidir con responsabilidad'], accent: 'green', duration: 150 }),
  s('journey', 'Apertura', 'El hilo conductor', 'Problema → datos → modelo → sistema → agente → decisión', 'journey',
    'Este mapa se reutiliza durante toda la sesión. Cada bloque añade una capa; ningún modelo aislado crea valor sin proceso, evaluación y control.',
    { items: ['Problema', 'Datos', 'Modelo', 'Sistema', 'Agente', 'Humano'], duration: 180 }),

  s('map-divider', '01 · Mapa mental', 'Bloque 01', 'Primero, ordenar el territorio', 'divider',
    'Respiración. Anuncia que IA es el paraguas; ML, deep learning y modelos generativos son capas relacionadas, no sinónimos.', { duration: 105 }),
  s('universe', '01 · Mapa mental', 'El paraguas', 'IA contiene familias, no una sola tecnología', 'universe',
    'Explica la inclusión: IA contiene ML; ML contiene DL; los foundation models se apoyan en DL. Un agente ya es un sistema compuesto, no otra capa del mismo círculo.',
    { items: ['Inteligencia Artificial', 'Machine Learning', 'Deep Learning', 'Foundation Models'], duration: 180 }),
  s('paradigms', '01 · Mapa mental', 'Tres maneras de construir inteligencia', 'Reglas, aprendizaje y generación', 'paradigms',
    'Diferencia IA simbólica, aprendizaje estadístico e IA generativa. La primera codifica reglas; la segunda ajusta patrones; la tercera produce nuevas muestras.',
    { items: ['Si ocurre X → haz Y', 'Datos → patrón', 'Contexto → nueva salida'], accent: 'blue' }),
  s('compression', '01 · Mapa mental', 'Una idea sencilla', 'Un modelo comprime patrones del mundo', 'compression',
    'El modelo no guarda una enciclopedia perfecta. Ajusta parámetros para capturar regularidades y luego reconstruye o predice a partir de ellas.',
    { items: ['ejemplos', 'patrones', 'parámetros', 'predicción'], duration: 180 }),
  s('tokens', '01 · Mapa mental', 'El átomo operativo del lenguaje', 'La frase se convierte en números', 'tokens',
    'Sigue la transformación completa: frase, tokens, IDs, vectores y modelo. Aclara oralmente que la segmentación es didáctica y varía según el tokenizador.',
    { lead: '“La obra avanza con evidencia”', items: ['La', ' obra', ' avanza', ' con', ' evidencia'], duration: 240 }),
  s('hierarchy', '01 · Mapa mental', 'Modelo ≠ producto', 'La capacidad necesita una arquitectura', 'hierarchy',
    'Separa las capas: modelo base, contexto, herramientas, experiencia, evaluación y gobierno. El usuario compra el sistema completo, no el modelo.',
    { items: ['Modelo', 'Contexto', 'Herramientas', 'Experiencia', 'Evaluación', 'Gobierno'], accent: 'green' }),

  s('ml-divider', '02 · Machine Learning', 'Bloque 02', 'Aprender de ejemplos', 'divider',
    'Transición a ML. El objetivo no es memorizar algoritmos, sino entender qué significa aprender y generalizar.', { accent: 'blue', duration: 105 }),
  s('features', '02 · Machine Learning', 'La materia prima', 'Features entran. Labels enseñan.', 'features',
    'Usa el ejemplo de retraso de obra: avance, PPC, RFIs y restricciones como features; retraso sí/no como label. Sin una definición útil de salida, no hay aprendizaje útil.',
    { items: ['avance semanal', 'PPC', 'RFIs abiertas', 'restricciones', 'riesgo de retraso'], accent: 'blue' }),
  s('learning-modes', '02 · Machine Learning', 'Tres rutas de aprendizaje', 'Con respuesta, sin respuesta o con recompensa', 'branches',
    'Supervisado aprende con etiquetas; no supervisado descubre estructura; refuerzo aprende decisiones secuenciales por recompensa. Usa un caso AEC por rama.',
    { items: ['Supervisado · predecir retraso', 'No supervisado · agrupar incidencias', 'Refuerzo · optimizar secuencias'], accent: 'blue', duration: 180 }),
  s('regression', '02 · Machine Learning', 'Regresión', 'Ajustar una línea es aprender un patrón', 'regression',
    'La línea empieza mal y reduce residuales. El mensaje: entrenar es ajustar parámetros para minimizar error, no “cargar datos y esperar magia”.',
    { lead: 'Área construida → costo probable', accent: 'green', duration: 240 }),
  s('training-loop', '02 · Machine Learning', 'Dentro del entrenamiento', 'Predecir → medir pérdida → ajustar → repetir', 'training',
    'Introduce loss y gradient descent sin derivaciones. La pérdida dice cuánto erramos; el gradiente indica cómo mover parámetros para errar menos.',
    { items: ['predicción', 'loss', 'gradiente', 'ajuste'], accent: 'blue', duration: 210 }),
  s('data-split', '02 · Machine Learning', 'La prueba honesta', 'Train 70% · Validation 15% · Test 15%', 'split',
    'Explica que test se reserva hasta el final. Si el modelo ya vio la respuesta, la medición deja de representar el mundo real.',
    { accent: 'green', duration: 210 }),
  s('overfit', '02 · Machine Learning', 'El error seductor', 'Memorizar no es aprender', 'overfit',
    'Compara una curva que sigue cada ruido con otra que captura el patrón. Overfit ofrece gran resultado en entrenamiento y mala generalización.',
    { accent: 'red', duration: 180 }),
  s('generalize', '02 · Machine Learning', 'La métrica correcta', 'Valor es acertar en casos nuevos', 'generalize',
    'Cierra ML: la pregunta no es “qué accuracy obtuvo”, sino “qué decisión mejora, bajo qué costo de error y en qué datos nuevos”.',
    { items: ['casos nuevos', 'costo del error', 'decisión mejorada'], accent: 'green' }),

  s('dl-divider', '03 · Deep Learning', 'Bloque 03', 'Capas que aprenden representaciones', 'divider',
    'Abre deep learning como composición de transformaciones. No lo presentes como cerebro digital literal.', { duration: 105 }),
  s('perceptron', '03 · Deep Learning', 'La unidad mínima', 'y = f(w · x + b)', 'perceptron',
    'Desarma la fórmula: entradas, pesos, sesgo, suma y activación. Ejemplo binario: riesgo alto o bajo.',
    { items: ['x₁ · avance', 'x₂ · RFIs', 'w · importancia', 'b · umbral', 'y · riesgo'], duration: 240 }),
  s('network', '03 · Deep Learning', 'De una neurona a una red', 'Cada capa transforma la representación', 'network',
    'Los pulsos recorren input, capas ocultas y salida. Profundidad significa representaciones sucesivas, no inteligencia automática.',
    { accent: 'blue', duration: 240 }),
  s('backprop', '03 · Deep Learning', 'Aprender desde el error', 'La señal avanza; el error regresa', 'backprop',
    'Forward pass produce una salida; backpropagation propaga la responsabilidad del error y actualiza pesos.',
    { items: ['forward', 'loss', 'backprop', 'update'], accent: 'green', duration: 180 }),
  s('scale', '03 · Deep Learning', 'Escala', 'Más parámetros amplían capacidad; no garantizan criterio', 'scale',
    'Un parámetro es un número ajustable. La escala permite capturar relaciones complejas, pero también aumenta costo, opacidad y necesidad de evaluación.',
    { items: ['capacidad', 'cómputo', 'datos', 'evaluación'], accent: 'amber' }),
  s('embeddings', '03 · Deep Learning', 'Embeddings', 'El significado se vuelve geometría', 'embeddings',
    'Los conceptos cercanos quedan próximos en el espacio vectorial. Muestra obra, cronograma y riesgo formando un vecindario semántico.',
    { items: ['obra', 'cronograma', 'retraso', 'riesgo', 'contrato', 'adenda', 'casco', 'seguridad'], duration: 240 }),
  s('latent', '03 · Deep Learning', 'Espacio latente', 'La máquina organiza sin usar nuestras etiquetas', 'latent',
    'El espacio latente concentra rasgos útiles. Moverse por él puede cambiar forma, estilo, contexto o clase de una salida.',
    { items: ['forma', 'material', 'riesgo', 'contexto'], accent: 'violet', duration: 180 }),

  s('llm-divider', '04 · LLM y Transformers', 'Bloque 04', 'Lenguaje como predicción contextual', 'divider',
    'Transición. Un LLM aprende prediciendo el siguiente token a enorme escala; las capacidades emergen de esa tarea y de su ajuste posterior.', { duration: 105 }),
  s('next-token', '04 · LLM y Transformers', 'La tarea base', '¿Qué token viene después?', 'next-token',
    'Muestra probabilidades competidoras. El modelo no recupera una frase almacenada: distribuye probabilidad según contexto.',
    { lead: '“El concreto alcanza su resistencia…”', items: ['esperada · 42%', 'a los · 31%', 'cuando · 14%', 'si · 8%'], duration: 210 }),
  s('attention', '04 · LLM y Transformers', 'La pieza estrella', 'Atención: qué mirar y cuánto', 'attention',
    'Selecciona el token “no” y muestra cómo cambia el peso de “aprobar”. La atención mezcla información relevante de otros tokens.',
    { lead: '“No aprobar el cambio sin sustento”', items: ['No', 'aprobar', 'el', 'cambio', 'sin', 'sustento'], accent: 'blue', duration: 270 }),
  s('transformer', '04 · LLM y Transformers', 'Arquitectura Transformer', 'Atención + capas + contexto', 'transformer',
    'Resume tres familias: encoder entiende; decoder genera; decoder-only continúa secuencias. La mayoría de chat LLM modernos usa decoder-only.',
    { items: ['Encoder · representa', 'Decoder · genera', 'Decoder-only · continúa'], accent: 'violet' }),
  s('alignment', '04 · LLM y Transformers', 'Del corpus al asistente', 'Pretraining → SFT → preferencias → producto', 'alignment',
    'Pretraining aprende patrones generales; SFT enseña formatos y tareas; RLHF o DPO alinean preferencias; producto añade políticas, contexto y herramientas.',
    { items: ['Pretraining', 'SFT', 'RLHF / DPO', 'Sistema'], accent: 'green', duration: 180 }),
  s('scaling-laws', '04 · LLM y Transformers', 'Scaling laws y emergencia', 'Más escala cambia la curva; no elimina los límites', 'scale',
    'Al aumentar datos, cómputo y parámetros, el error puede seguir tendencias previsibles y aparecen capacidades en ciertos umbrales. Emergente no significa consciente ni confiable.',
    { items: ['Datos', 'Cómputo', 'Parámetros', 'Capacidades emergentes'], accent: 'amber', duration: 180 }),
  s('memory', '04 · LLM y Transformers', 'Dos memorias distintas', 'Parámetros ≠ contexto', 'memory',
    'Parámetros contienen patrones aprendidos durante entrenamiento. El contexto es información disponible ahora. RAG trabaja sobre contexto, no reescribe pesos.',
    { items: ['Parámetros · aprendizaje previo', 'Contexto · información presente'], accent: 'blue' }),
  s('temperature', '04 · LLM y Transformers', 'Control de variación', 'Temperatura mueve la distribución', 'temperature',
    'Baja temperatura concentra probabilidad y favorece consistencia; alta temperatura reparte opciones y aumenta diversidad. No convierte falsedad en verdad.',
    { items: ['0.1 · consistente', '0.7 · equilibrada', '1.2 · exploratoria'], accent: 'amber', duration: 180 }),
  s('hallucination', '04 · LLM y Transformers', 'Alucinación', 'Plausible no significa verdadero', 'hallucination',
    'Un LLM optimiza continuidad, no verdad. La respuesta profesional combina grounding, RAG, reglas, validación y HITL.',
    { items: ['grounding', 'RAG', 'validación', 'HITL'], accent: 'red', duration: 210 }),

  s('gen-divider', '05 · IA generativa', 'Bloque 05', 'Crear nuevas muestras', 'divider',
    'La IA discriminativa separa o predice; la generativa produce texto, imagen, audio, video o código.', { duration: 105 }),
  s('generative', '05 · IA generativa', 'Dos preguntas', 'Clasificar o generar', 'generative',
    'Contrasta: “¿hay casco?” es discriminativo; “genera una propuesta de señalización” es generativo. Ambos pueden coexistir en un sistema.',
    { items: ['Discriminativa · ¿qué es?', 'Generativa · ¿qué podría ser?'], accent: 'green' }),
  s('diffusion', '05 · IA generativa', 'Modelos de difusión', 'Del ruido a una forma guiada', 'diffusion',
    'El proceso aprende a retirar ruido paso a paso, condicionado por texto, imagen o estructura. La secuencia visual debe sentirse como refinamiento, no como aparición mágica.',
    { items: ['ruido', 'estructura', 'detalle', 'forma'], accent: 'violet', duration: 270 }),
  s('multimodal', '05 · IA generativa', 'Multimodalidad', 'Texto, imagen, audio, video y geometría convergen', 'multimodal',
    'En AEC, una sola tarea puede mezclar plano, foto de obra, especificación y pregunta. Multimodal no significa infalible: cada modalidad añade errores propios.',
    { items: ['texto', 'imagen', 'audio', 'video', 'BIM'], accent: 'blue', duration: 180 }),

  s('systems-divider', '06 · De modelo a sistema', 'Bloque 06', 'La arquitectura crea el valor', 'divider',
    'Transición de capacidad a sistema. Aquí aparecen datos, APIs, recuperación, evaluación, logs y operación.', { accent: 'green', duration: 105 }),
  s('pipeline', '06 · De modelo a sistema', 'Pipeline', 'Ingerir → transformar → inferir → verificar → registrar', 'pipeline',
    'Conecta ETL, modelo y control. Cada flecha tiene contrato, error posible y owner. Un pipeline visible se puede auditar y mejorar.',
    { items: ['Ingesta', 'ETL', 'Modelo', 'Postproceso', 'Eval', 'Log'], accent: 'green', duration: 210 }),
  s('api', '06 · De modelo a sistema', 'API', 'La interfaz que vuelve utilizable al modelo', 'api',
    'Una API define entrada, salida, latencia, costo, versión y errores. El modelo aporta capacidad; la API la integra al proceso.',
    { items: ['request', 'schema', 'inferencia', 'response'], accent: 'blue' }),
  s('train-infer', '06 · De modelo a sistema', 'Dos momentos distintos', 'Entrenar ajusta. Inferir ejecuta.', 'generative',
    'Training modifica parámetros usando datos y error; inference usa el modelo ya entrenado para producir una salida. Mezclarlos confunde costos, riesgos y arquitectura.',
    { items: ['Training · cambia parámetros', 'Inference · usa parámetros'], accent: 'blue', duration: 180 }),
  s('rag', '06 · De modelo a sistema', 'RAG', 'Recuperar evidencia antes de generar', 'rag',
    'Pregunta → embedding → búsqueda → top-k → contexto → respuesta con citas. Usa normas, BEP, EIR, contratos o actas vigentes.',
    { items: ['Pregunta', 'Embedding', 'Vector DB', 'Top-k', 'LLM', 'Citas'], accent: 'green', duration: 270 }),
  s('vectors', '06 · De modelo a sistema', 'Vector DB', 'Buscar por significado, no solo por palabras', 'vectors',
    'Chunking divide; metadata conserva fuente y fecha; embeddings representan; similitud coseno ordena; reranking afina. La calidad depende del corpus y el corte.',
    { items: ['chunk', 'metadata', 'embedding', 'coseno', 'top-k'], accent: 'blue', duration: 210 }),
  s('rag-tune', '06 · De modelo a sistema', 'Decisión de arquitectura', 'RAG actualiza conocimiento; fine-tuning cambia comportamiento', 'rag-tune',
    'Para normas que cambian y respuestas citables, RAG. Para estilo o patrón repetible, fine-tuning. A menudo se combinan, pero resuelven problemas distintos.',
    { items: ['RAG · conocimiento vigente', 'Fine-tuning · comportamiento estable'], accent: 'violet' }),
  s('evals', '06 · De modelo a sistema', 'Evals + MLOps', 'Lo que no se mide, no mejora', 'evals',
    'Evalúa offline, online y con revisión humana. Monitorea costo, latencia, groundedness, éxito de tarea y drift. Una demo no es un sistema.',
    { items: ['calidad', 'grounding', 'latencia', 'costo', 'éxito', 'drift'], accent: 'green', duration: 210 }),

  s('prompt-divider', '07 · Prompt y contexto', 'Bloque 07', 'Instrucciones que se pueden evaluar', 'divider',
    'Transición. Prompt engineering madura cuando la instrucción funciona como especificación, no como frase inspirada.', { duration: 105 }),
  s('prompt-spec', '07 · Prompt y contexto', 'Prompt Engineering', 'Un buen prompt define un contrato', 'prompt',
    'Formula: objetivo, contexto, restricciones, formato, ejemplos y criterio. El resultado debe poder revisarse contra la especificación.',
    { items: ['Objetivo', 'Contexto', 'Restricciones', 'Formato', 'Ejemplos', 'Criterio'], accent: 'violet', duration: 210 }),
  s('shots', '07 · Prompt y contexto', 'Patrones', 'El modelo también aprende dentro del contexto', 'maturity',
    'System fija reglas estables; user solicita la tarea. Zero-shot confía en la instrucción; few-shot e in-context learning añaden ejemplos. Chain-of-thought descompone, pero no reemplaza verificación.',
    { items: ['System', 'User', 'Zero-shot', 'Few-shot', 'ICL', 'CoT'], accent: 'blue' }),
  s('context', '07 · Prompt y contexto', 'Context Engineering', 'El contexto es un presupuesto limitado', 'context',
    'Distribuye la ventana entre system, historial, documentos, herramientas y pedido. Más texto no siempre es mejor: importa relevancia, orden y vigencia.',
    { items: ['system', 'history', 'retrieval', 'tools', 'user'], accent: 'green', duration: 210 }),
  s('guardrails', '07 · Prompt y contexto', 'Ataques y límites', 'El contenido externo no debe reescribir las reglas', 'guardrails',
    'Prompt injection aparece cuando una fuente intenta cambiar instrucciones. Se mitiga separando privilegios, validando herramientas, limitando permisos y registrando acciones.',
    { items: ['separar instrucciones', 'mínimo privilegio', 'validar outputs', 'logs + bloqueo'], accent: 'red', duration: 210 }),

  s('agents-divider', '08 · Agentes', 'Bloque 08', 'De responder a ejecutar', 'divider',
    'Transición. Un chatbot conversa; un agente persigue un objetivo usando herramientas dentro de límites.', { accent: 'green', duration: 105 }),
  s('agent', '08 · Agentes', 'Anatomía de un agente', 'Objetivo + modelo + herramientas + memoria + límites', 'agent',
    'Ensambla las piezas. Si falta límite, aprobación o métrica, no es un sistema listo para operar.',
    { items: ['Objetivo', 'Modelo', 'Herramientas', 'Memoria', 'Límites'], accent: 'green', duration: 210 }),
  s('tool-use', '08 · Agentes', 'Tool use + function calling', 'La intención se convierte en una acción estructurada', 'pipeline',
    'El modelo selecciona una función, produce argumentos según un schema, la aplicación ejecuta y devuelve un resultado. El modelo propone la llamada; el sistema controla permisos y ejecución.',
    { items: ['Intención', 'Tool schema', 'Function call', 'Validación', 'Ejecución', 'Resultado'], accent: 'blue', duration: 210 }),
  s('react', '08 · Agentes', 'ReAct', 'Razonar → actuar → observar → ajustar', 'react',
    'Ejemplo: consultar una cláusula. El agente plantea el siguiente paso, llama una herramienta, observa evidencia y decide si continúa o termina.',
    { items: ['Razón', 'Acción', 'Observación', 'Ajuste'], accent: 'violet', duration: 270 }),
  s('mcp', '08 · Agentes', 'MCP', 'Un contrato común para conectar herramientas', 'mcp',
    'MCP estandariza cómo una aplicación descubre y usa recursos o herramientas. No elimina permisos ni gobernanza: amplía superficie de acción.',
    { items: ['Host', 'Cliente MCP', 'Servidor', 'Tool result'], accent: 'blue', duration: 240 }),
  s('hitl', '08 · Agentes', 'Human in the loop', 'Automatizar no significa abdicar', 'hitl',
    'Define cuatro zonas: autoejecutar, sugerir, exigir aprobación y bloquear. Contratos, pagos, cambios de diseño y seguridad requieren gates explícitos.',
    { items: ['Automático', 'Sugiere', 'Apruebo', 'Bloqueado'], accent: 'green', duration: 210 }),
  s('multiagent', '08 · Agentes', 'Sistemas multiagente', 'Especialistas coordinados por un objetivo común', 'multiagent',
    'Un orquestador divide trabajo entre investigación, cálculo, revisión y documentación. Más agentes no implica mejor resultado: crecen coordinación, costo y fallas.',
    { items: ['Orquestador', 'Investigación', 'Cálculo', 'Revisión', 'Documentación'], accent: 'violet', duration: 210 }),
  s('loop-engineering', '08 · Agentes', 'Loop Engineering', 'Diseñar el ciclo, no solo el prompt', 'journey',
    'Un loop profesional define objetivo, plan, acción, observación, evaluación y criterio de parada. Sin stop condition, el agente puede repetir, gastar o escalar un error.',
    { items: ['Objetivo', 'Plan', 'Acción', 'Observación', 'Eval', 'Stop'], accent: 'green', duration: 210 }),

  s('maturity', '09 · Conectar el mapa', 'De herramienta a organización', 'Prompt → copiloto → agente → AI First → AI Native', 'maturity',
    'Prompt resuelve una interacción; copiloto acompaña; agente ejecuta ciclos; AI First prioriza IA en procesos críticos; AI Native rediseña datos, roles y operación desde el núcleo.',
    { items: ['Prompt', 'Copiloto', 'Agente', 'AI First', 'AI Native'], accent: 'green', duration: 210 }),
  s('system-map', '09 · Conectar el mapa', 'El sistema completo', 'Del token a la decisión trazable', 'system-map',
    'Recorre el grafo: tokens, embeddings, atención, modelo, RAG, herramienta, agente, evaluación y humano. Esta es la arquitectura mental de la sesión.',
    { items: ['Tokens', 'Embeddings', 'Attention', 'LLM', 'RAG', 'Tools', 'Agent', 'Evals', 'HITL'], accent: 'blue', duration: 270 }),
  s('aec-rag', '10 · Empresa y AEC', 'Caso integrado', 'RFI → evidencia → borrador → validación → aprobación', 'aec-rag',
    'Caso: una RFI pregunta por requisito de especificación. El sistema recupera cláusulas vigentes, genera un borrador citado, verifica reglas y solicita firma técnica.',
    { items: ['RFI', 'BEP + EIR + contrato', 'Top-k', 'Borrador citado', 'Eval', 'Revisor técnico'], accent: 'green', duration: 300 }),
  s('vision', '10 · Empresa y AEC', 'Computer Vision en obra', 'Una cámara produce evidencia; el sistema produce decisiones', 'vision',
    'Distingue detección de decisión: una caja alrededor de un casco no es el producto. El producto registra evidencia, prioriza riesgo, notifica y permite cerrar el caso.',
    { items: ['captura', 'detección', 'riesgo', 'alerta', 'evidencia'], accent: 'blue', duration: 210 }),
  s('vibe', '10 · Empresa y AEC', 'Vibe Coding', 'Del lenguaje natural al software funcional', 'vibe',
    'Con Codex y herramientas similares se crean dashboards, APIs, automatizaciones y agentes. Vibe coding profesional exige especificación, revisión humana, pruebas y seguridad.',
    { items: ['describir', 'generar', 'ejecutar', 'probar', 'refinar'], accent: 'violet', duration: 210 }),
  s('diploma-loop', '10 · Empresa y AEC', 'Cómo se aprende en el diplomado', 'Caso real → laboratorio → evidencia → feedback → implementación', 'diploma-loop',
    'Integra los diferenciadores sin venderlos como catálogo: casos Perú/mundo, talleres, laboratorio de agentes y automatizaciones, proyecto implementable y soporte del agente 24/7.',
    { items: ['Caso real', 'Laboratorio IA', 'Proyecto', 'Evidencia', 'Feedback', 'Implementación'], accent: 'green', duration: 210 }),
  s('passport', '10 · Empresa y AEC', 'El resultado no es asistencia', 'Un portafolio de habilidades verificables', 'passport',
    'Conecta microcredenciales, XP, retos, biblioteca, comunidad, automatizaciones posclase y Skill Passport. El alumno termina con agentes, automatizaciones y proyectos demostrables.',
    { items: ['Prompt Engineering', 'Automatización', 'Agentes IA', 'Investigación con IA', 'IA + BIM', 'Proyecto final'], accent: 'violet', duration: 210 }),
  s('takeaways', 'Cierre', 'Cinco ideas para recordar', 'Modelo, contexto, herramientas, evaluación y humano', 'takeaways',
    'Cierra con cinco ideas: los modelos comprimen patrones; el contexto vuelve relevante; las herramientas permiten actuar; las evaluaciones crean confianza; el humano conserva criterio y responsabilidad.',
    { items: ['Patrones', 'Contexto', 'Herramientas', 'Evaluación', 'Criterio humano'], accent: 'green', duration: 210 }),
  s('closing', 'Cierre', 'La idea central', 'La ventaja será convertir el problema en un sistema inteligente.', 'closing',
    'Frase final completa: el valor no está solo en el modelo, sino en el sistema que integra datos, contexto, herramientas, evaluación y ciclos de acción.',
    { lead: 'El valor no está solo en el modelo. Está en el sistema que conecta datos, contexto, herramientas, evaluación y acción.', accent: 'violet', duration: 240 }),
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

export const SIGNATURE_SLIDE_IDS = ['tokens', 'regression', 'data-split', 'perceptron', 'network', 'embeddings', 'attention', 'diffusion', 'rag', 'react', 'mcp', 'aec-rag'] as const
