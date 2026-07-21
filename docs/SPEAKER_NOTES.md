# Notas del presentador

Estas notas son las mismas que abre la presentación web con la tecla `N`.

## Apertura

### 01 · IA: de patrones a decisiones

Abre sin biografía. La promesa es entender el mapa completo: qué aprende un modelo, cómo se conecta con datos y herramientas, y dónde debe decidir una persona.

### 02 · La adopción dejó de ser experimental

Presenta las tres cifras como señales, no como espectáculo. Une adopción, cambio de habilidades y retorno local. La brecha no es acceso a herramientas: es capacidad para integrarlas con criterio.

### 03 · De reglas escritas a sistemas que actúan

Recorre la evolución: IA simbólica, machine learning, deep learning, transformers, copilotos y agentes. Cada salto cambia qué delegamos y qué debemos controlar.

### 04 · AlphaGo encontró la jugada que nadie esperaba

Cuenta la jugada 37 contra Lee Sedol: al principio pareció un error; después reveló una estrategia nueva. La lección no es que la máquina “piense como humano”, sino que explora patrones fuera de nuestra intuición.

### 05 · El humano no compite en velocidad; compite en criterio.

Define el nuevo rol profesional: formular el problema, seleccionar contexto, validar resultados, diseñar procesos y asumir la decisión responsable.

### 06 · Problema → datos → modelo → sistema → agente → decisión

Este mapa se reutiliza durante toda la sesión. Cada bloque añade una capa; ningún modelo aislado crea valor sin proceso, evaluación y control.

## 01 · Mapa mental

### 07 · Primero, ordenar el territorio

Respiración. Anuncia que IA es el paraguas; ML, deep learning y modelos generativos son capas relacionadas, no sinónimos.

### 08 · IA contiene familias, no una sola tecnología

Explica la inclusión: IA contiene ML; ML contiene DL; los foundation models se apoyan en DL. Un agente ya es un sistema compuesto, no otra capa del mismo círculo.

### 09 · Reglas, aprendizaje y generación

Diferencia IA simbólica, aprendizaje estadístico e IA generativa. La primera codifica reglas; la segunda ajusta patrones; la tercera produce nuevas muestras.

### 10 · Un modelo comprime patrones del mundo

El modelo no guarda una enciclopedia perfecta. Ajusta parámetros para capturar regularidades y luego reconstruye o predice a partir de ellas.

### 11 · La frase se convierte en números

Sigue la transformación completa: frase, tokens, IDs, vectores y modelo. Aclara oralmente que la segmentación es didáctica y varía según el tokenizador.

### 12 · La capacidad necesita una arquitectura

Separa las capas: modelo base, contexto, herramientas, experiencia, evaluación y gobierno. El usuario compra el sistema completo, no el modelo.

## 02 · Machine Learning

### 13 · Aprender de ejemplos

Transición a ML. El objetivo no es memorizar algoritmos, sino entender qué significa aprender y generalizar.

### 14 · Features entran. Labels enseñan.

Usa el ejemplo de retraso de obra: avance, PPC, RFIs y restricciones como features; retraso sí/no como label. Sin una definición útil de salida, no hay aprendizaje útil.

### 15 · Con respuesta, sin respuesta o con recompensa

Supervisado aprende con etiquetas; no supervisado descubre estructura; refuerzo aprende decisiones secuenciales por recompensa. Usa un caso AEC por rama.

### 16 · Ajustar una línea es aprender un patrón

La línea empieza mal y reduce residuales. El mensaje: entrenar es ajustar parámetros para minimizar error, no “cargar datos y esperar magia”.

### 17 · Predecir → medir pérdida → ajustar → repetir

Introduce loss y gradient descent sin derivaciones. La pérdida dice cuánto erramos; el gradiente indica cómo mover parámetros para errar menos.

### 18 · Train 70% · Validation 15% · Test 15%

Explica que test se reserva hasta el final. Si el modelo ya vio la respuesta, la medición deja de representar el mundo real.

### 19 · Memorizar no es aprender

Compara una curva que sigue cada ruido con otra que captura el patrón. Overfit ofrece gran resultado en entrenamiento y mala generalización.

### 20 · Valor es acertar en casos nuevos

Cierra ML: la pregunta no es “qué accuracy obtuvo”, sino “qué decisión mejora, bajo qué costo de error y en qué datos nuevos”.

## 03 · Deep Learning

### 21 · Capas que aprenden representaciones

Abre deep learning como composición de transformaciones. No lo presentes como cerebro digital literal.

### 22 · y = f(w · x + b)

Desarma la fórmula: entradas, pesos, sesgo, suma y activación. Ejemplo binario: riesgo alto o bajo.

### 23 · Cada capa transforma la representación

Los pulsos recorren input, capas ocultas y salida. Profundidad significa representaciones sucesivas, no inteligencia automática.

### 24 · La señal avanza; el error regresa

Forward pass produce una salida; backpropagation propaga la responsabilidad del error y actualiza pesos.

### 25 · Más parámetros amplían capacidad; no garantizan criterio

Un parámetro es un número ajustable. La escala permite capturar relaciones complejas, pero también aumenta costo, opacidad y necesidad de evaluación.

### 26 · El significado se vuelve geometría

Los conceptos cercanos quedan próximos en el espacio vectorial. Muestra obra, cronograma y riesgo formando un vecindario semántico.

### 27 · La máquina organiza sin usar nuestras etiquetas

El espacio latente concentra rasgos útiles. Moverse por él puede cambiar forma, estilo, contexto o clase de una salida.

## 04 · LLM y Transformers

### 28 · Lenguaje como predicción contextual

Transición. Un LLM aprende prediciendo el siguiente token a enorme escala; las capacidades emergen de esa tarea y de su ajuste posterior.

### 29 · ¿Qué token viene después?

Muestra probabilidades competidoras. El modelo no recupera una frase almacenada: distribuye probabilidad según contexto.

### 30 · Atención: qué mirar y cuánto

Selecciona el token “no” y muestra cómo cambia el peso de “aprobar”. La atención mezcla información relevante de otros tokens.

### 31 · Atención + capas + contexto

Resume tres familias: encoder entiende; decoder genera; decoder-only continúa secuencias. La mayoría de chat LLM modernos usa decoder-only.

### 32 · Pretraining → SFT → preferencias → producto

Pretraining aprende patrones generales; SFT enseña formatos y tareas; RLHF o DPO alinean preferencias; producto añade políticas, contexto y herramientas.

### 33 · Más escala cambia la curva; no elimina los límites

Al aumentar datos, cómputo y parámetros, el error puede seguir tendencias previsibles y aparecen capacidades en ciertos umbrales. Emergente no significa consciente ni confiable.

### 34 · Parámetros ≠ contexto

Parámetros contienen patrones aprendidos durante entrenamiento. El contexto es información disponible ahora. RAG trabaja sobre contexto, no reescribe pesos.

### 35 · Temperatura mueve la distribución

Baja temperatura concentra probabilidad y favorece consistencia; alta temperatura reparte opciones y aumenta diversidad. No convierte falsedad en verdad.

### 36 · Plausible no significa verdadero

Un LLM optimiza continuidad, no verdad. La respuesta profesional combina grounding, RAG, reglas, validación y HITL.

## 05 · IA generativa

### 37 · Crear nuevas muestras

La IA discriminativa separa o predice; la generativa produce texto, imagen, audio, video o código.

### 38 · Clasificar o generar

Contrasta: “¿hay casco?” es discriminativo; “genera una propuesta de señalización” es generativo. Ambos pueden coexistir en un sistema.

### 39 · Del ruido a una forma guiada

El proceso aprende a retirar ruido paso a paso, condicionado por texto, imagen o estructura. La secuencia visual debe sentirse como refinamiento, no como aparición mágica.

### 40 · Texto, imagen, audio, video y geometría convergen

En AEC, una sola tarea puede mezclar plano, foto de obra, especificación y pregunta. Multimodal no significa infalible: cada modalidad añade errores propios.

## 06 · De modelo a sistema

### 41 · La arquitectura crea el valor

Transición de capacidad a sistema. Aquí aparecen datos, APIs, recuperación, evaluación, logs y operación.

### 42 · Ingerir → transformar → inferir → verificar → registrar

Conecta ETL, modelo y control. Cada flecha tiene contrato, error posible y owner. Un pipeline visible se puede auditar y mejorar.

### 43 · La interfaz que vuelve utilizable al modelo

Una API define entrada, salida, latencia, costo, versión y errores. El modelo aporta capacidad; la API la integra al proceso.

### 44 · Entrenar ajusta. Inferir ejecuta.

Training modifica parámetros usando datos y error; inference usa el modelo ya entrenado para producir una salida. Mezclarlos confunde costos, riesgos y arquitectura.

### 45 · Recuperar evidencia antes de generar

Pregunta → embedding → búsqueda → top-k → contexto → respuesta con citas. Usa normas, BEP, EIR, contratos o actas vigentes.

### 46 · Buscar por significado, no solo por palabras

Chunking divide; metadata conserva fuente y fecha; embeddings representan; similitud coseno ordena; reranking afina. La calidad depende del corpus y el corte.

### 47 · RAG actualiza conocimiento; fine-tuning cambia comportamiento

Para normas que cambian y respuestas citables, RAG. Para estilo o patrón repetible, fine-tuning. A menudo se combinan, pero resuelven problemas distintos.

### 48 · Lo que no se mide, no mejora

Evalúa offline, online y con revisión humana. Monitorea costo, latencia, groundedness, éxito de tarea y drift. Una demo no es un sistema.

## 07 · Prompt y contexto

### 49 · Instrucciones que se pueden evaluar

Transición. Prompt engineering madura cuando la instrucción funciona como especificación, no como frase inspirada.

### 50 · Un buen prompt define un contrato

Formula: objetivo, contexto, restricciones, formato, ejemplos y criterio. El resultado debe poder revisarse contra la especificación.

### 51 · El modelo también aprende dentro del contexto

System fija reglas estables; user solicita la tarea. Zero-shot confía en la instrucción; few-shot e in-context learning añaden ejemplos. Chain-of-thought descompone, pero no reemplaza verificación.

### 52 · El contexto es un presupuesto limitado

Distribuye la ventana entre system, historial, documentos, herramientas y pedido. Más texto no siempre es mejor: importa relevancia, orden y vigencia.

### 53 · El contenido externo no debe reescribir las reglas

Prompt injection aparece cuando una fuente intenta cambiar instrucciones. Se mitiga separando privilegios, validando herramientas, limitando permisos y registrando acciones.

## 08 · Agentes

### 54 · De responder a ejecutar

Transición. Un chatbot conversa; un agente persigue un objetivo usando herramientas dentro de límites.

### 55 · Objetivo + modelo + herramientas + memoria + límites

Ensambla las piezas. Si falta límite, aprobación o métrica, no es un sistema listo para operar.

### 56 · La intención se convierte en una acción estructurada

El modelo selecciona una función, produce argumentos según un schema, la aplicación ejecuta y devuelve un resultado. El modelo propone la llamada; el sistema controla permisos y ejecución.

### 57 · Razonar → actuar → observar → ajustar

Ejemplo: consultar una cláusula. El agente plantea el siguiente paso, llama una herramienta, observa evidencia y decide si continúa o termina.

### 58 · Un contrato común para conectar herramientas

MCP estandariza cómo una aplicación descubre y usa recursos o herramientas. No elimina permisos ni gobernanza: amplía superficie de acción.

### 59 · Automatizar no significa abdicar

Define cuatro zonas: autoejecutar, sugerir, exigir aprobación y bloquear. Contratos, pagos, cambios de diseño y seguridad requieren gates explícitos.

### 60 · Especialistas coordinados por un objetivo común

Un orquestador divide trabajo entre investigación, cálculo, revisión y documentación. Más agentes no implica mejor resultado: crecen coordinación, costo y fallas.

### 61 · Diseñar el ciclo, no solo el prompt

Un loop profesional define objetivo, plan, acción, observación, evaluación y criterio de parada. Sin stop condition, el agente puede repetir, gastar o escalar un error.

## 09 · Conectar el mapa

### 62 · Prompt → copiloto → agente → AI First → AI Native

Prompt resuelve una interacción; copiloto acompaña; agente ejecuta ciclos; AI First prioriza IA en procesos críticos; AI Native rediseña datos, roles y operación desde el núcleo.

### 63 · Del token a la decisión trazable

Recorre el grafo: tokens, embeddings, atención, modelo, RAG, herramienta, agente, evaluación y humano. Esta es la arquitectura mental de la sesión.

## 10 · Empresa y AEC

### 64 · RFI → evidencia → borrador → validación → aprobación

Caso: una RFI pregunta por requisito de especificación. El sistema recupera cláusulas vigentes, genera un borrador citado, verifica reglas y solicita firma técnica.

### 65 · Una cámara produce evidencia; el sistema produce decisiones

Distingue detección de decisión: una caja alrededor de un casco no es el producto. El producto registra evidencia, prioriza riesgo, notifica y permite cerrar el caso.

### 66 · Del lenguaje natural al software funcional

Con Codex y herramientas similares se crean dashboards, APIs, automatizaciones y agentes. Vibe coding profesional exige especificación, revisión humana, pruebas y seguridad.

### 67 · Caso real → laboratorio → evidencia → feedback → implementación

Integra los diferenciadores sin venderlos como catálogo: casos Perú/mundo, talleres, laboratorio de agentes y automatizaciones, proyecto implementable y soporte del agente 24/7.

### 68 · Un portafolio de habilidades verificables

Conecta microcredenciales, XP, retos, biblioteca, comunidad, automatizaciones posclase y Skill Passport. El alumno termina con agentes, automatizaciones y proyectos demostrables.

## Cierre

### 69 · Modelo, contexto, herramientas, evaluación y humano

Cierra con cinco ideas: los modelos comprimen patrones; el contexto vuelve relevante; las herramientas permiten actuar; las evaluaciones crean confianza; el humano conserva criterio y responsabilidad.

### 70 · La ventaja será convertir el problema en un sistema inteligente.

Frase final completa: el valor no está solo en el modelo, sino en el sistema que integra datos, contexto, herramientas, evaluación y ciclos de acción.
