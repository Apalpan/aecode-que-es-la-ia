# Outline · De patrones a sistemas que actúan

**100 slides · 11 bloques narrativos**

## Apertura

01. **De patrones a sistemas que actúan** — Sesión 0 · Diplomado IA aplicada al sector AEC
02. **El modelo no es el producto** — La tesis central
03. **Tres preguntas ordenan todo el recorrido** — La brújula
04. **De experimento a infraestructura** — State of AI · corte 21-07-2026
05. **Usar IA es común. Escalarla todavía no.** — La brecha de valor
06. **Más output no siempre significa más valor** — Productividad
07. **La ventaja pasa de acceder a integrar** — Design & Make 2026
08. **Diez módulos. Una sola progresión.** — La ruta del diplomado

## 01 · Mapa mental e historia

09. **Primero, ordenar el territorio** — Bloque 01
10. **IA contiene familias, no una sola tecnología** — El paraguas
11. **No todo software que decide usa IA** — Qué sí y qué no
12. **Reglas escritas versus reglas aprendidas** — Dos paradigmas
13. **Antes programábamos reglas; ahora programamos ejemplos** — Cambio de paradigma
14. **Entrada → función → salida** — La forma mínima
15. **Dato, algoritmo, modelo y producto no son lo mismo** — Cuatro piezas
16. **De imitar conversación a sistemas multimodales** — Ochenta años en una línea
17. **Los inviernos de la IA fueron crisis de promesas** — Expectativa versus capacidad
18. **AlphaGo encontró la jugada que nadie esperaba** — Una historia que cambió el tablero

## 02 · Machine Learning

19. **Aprender la regla desde los datos** — Bloque 02
20. **Problema → decisión → dato → target → métrica** — Del negocio al modelo
21. **La realidad llega incompleta, sesgada y en formatos distintos** — Raw data
22. **Features entran. Labels enseñan.** — La materia prima
23. **Una buena variable vuelve visible el patrón** — Feature Engineering
24. **Aprender con respuestas conocidas** — Aprendizaje supervisado
25. **Ajustar una línea es aprender un patrón** — Regresión lineal
26. **Una probabilidad se convierte en una decisión** — Clasificación
27. **Agrupar sin conocer la respuesta** — No supervisado
28. **Acción → entorno → recompensa → nueva política** — Aprendizaje por refuerzo
29. **El algoritmo aprende; el modelo conserva lo aprendido** — Dos conceptos
30. **Aprender empieza por medir el error** — Función de pérdida
31. **Pequeños ajustes recorren la superficie del error** — Gradient Descent
32. **Memorizar el pasado no basta** — Generalización

## 03 · Deep Learning

33. **Capas que aprenden representaciones** — Bloque 03
34. **De píxeles a bordes; de bordes a objetos** — Representaciones
35. **y = f(w · x + b)** — La unidad mínima
36. **La no linealidad permite aprender fronteras complejas** — Activación
37. **Cada capa transforma la representación** — Perceptrón multicapa
38. **La señal avanza hasta producir una predicción** — Forward Pass
39. **El error reparte responsabilidad hacia atrás** — Backpropagation
40. **Las ideas esperaron al hardware** — La escala física
41. **Conocimiento comprimido en números ajustables** — Parámetros
42. **Underfitting y overfitting fallan por razones opuestas** — Capacidad versus evidencia
43. **El significado se vuelve geometría** — Embeddings
44. **La máquina organiza rasgos sin usar nuestras etiquetas** — Espacio latente

## 04 · IA generativa

45. **Crear nuevas muestras** — Bloque 04
46. **¿Qué es? versus ¿qué podría producirse?** — Dos preguntas
47. **La IA generativa no crea desde la nada** — Origen de la salida
48. **Una secuencia se construye decisión por decisión** — Generación de texto
49. **Construir una imagen retirando ruido** — Difusión
50. **Generar, editar y controlar son capacidades distintas** — Imagen · corte 21-07-2026
51. **Texto, imagen, audio, video y geometría convergen** — Multimodalidad
52. **El prompt visual es una especificación de escena** — Dirección visual
53. **Referencia → variaciones → control → lámina** — Caso AEC
54. **Coherencia visual no garantiza coherencia técnica** — Lo que todavía falla
55. **Toda imagen profesional necesita procedencia** — Autoría y confianza

## 05 · LLM y Transformers

56. **Lenguaje como predicción contextual** — Bloque 05
57. **Un LLM modela distribuciones de secuencias** — Large Language Model
58. **La frase se convierte en piezas** — Tokenización
59. **ID → embedding → representación contextual** — Del token al número
60. **Las mismas palabras en otro orden dicen otra cosa** — Orden
61. **Cada token pregunta: ¿quién me importa?** — Self-Attention
62. **Atención + residuales + normalización + MLP** — Arquitectura Transformer
63. **El texto se convierte en su propia señal de aprendizaje** — Pretraining
64. **Capacidad y comportamiento se entrenan en etapas distintas** — Post-training
65. **Generar es elegir y repetir** — Inferencia
66. **Contexto no es memoria permanente** — Context window
67. **Plausibilidad ≠ veracidad** — Alucinación

## 06 · Ecosistema

68. **El mercado se organiza por familias de trabajo** — Corte verificado · 21-07-2026
69. **ChatGPT, modelos, Codex y API son capas distintas** — OpenAI
70. **Gemini conecta modelos, Workspace, investigación y medios** — Google
71. **Claude combina conversación, código y trabajo agentivo** — Anthropic
72. **Open-weight, búsqueda, copilotos y plataformas** — No son equivalentes
73. **No existe un ganador universal** — Criterio de selección
74. **Cada tarea merece el modelo suficiente** — Model Routing

## 07 · Prompt y productividad

75. **Un prompt es una especificación operativa** — Prompt Engineering
76. **Las reglas superiores delimitan las inferiores** — Capas de instrucciones
77. **Objetivo + contexto + datos + tarea + criterio** — Anatomía
78. **Zero-shot, one-shot y few-shot cambian la referencia** — In-context learning
79. **El prompt es una pieza. El contexto es el sistema.** — Context Engineering
80. **Temperatura redistribuye opciones; no agrega verdad** — Variación
81. **Capturar → organizar → generar → revisar → reutilizar** — Flywheel
82. **La calidad aumenta cuando separar, comparar y medir** — Prácticas de alto retorno

## 08 · Sistemas y agentes

83. **Ingesta → transformación → modelo → verificación → entrega** — Pipeline
84. **Cada flecha necesita un formato verificable** — ETL + contratos
85. **Entregar el expediente antes de responder** — RAG
86. **Chunking, metadata y reranking deciden la respuesta** — Retrieval
87. **Prompt instruye. RAG informa. Fine-tuning especializa.** — Decisión de arquitectura
88. **Objetivo + contexto + herramientas + estado + límites** — Anatomía de un agente
89. **Observar → razonar → actuar → evaluar** — ReAct + tool use
90. **Conectar herramientas amplía capacidad y superficie de riesgo** — MCP + seguridad

## 09 · Aplicación AEC

91. **La IA cambia de función a lo largo del proyecto** — Ciclo de vida
92. **Requisitos → alternativas → análisis → decisión** — Diseño + preconstrucción
93. **Pregunta → expediente vigente → respuesta citada** — Asistente BIM y normativa
94. **El modelo estima riesgo; el equipo decide la acción** — Predicción
95. **Detectar no es decidir** — Computer Vision en obra
96. **Diseño generativo optimiza; imagen generativa representa** — Dos disciplinas
97. **Leer, consultar, ejecutar, verificar y registrar** — Agente AEC conectado
98. **Problema → baseline → prototipo → evaluación → escala** — Playbook AI-First
99. **Aprender → practicar → demostrar → implementar** — Experiencia del diplomado

## Cierre

100. **La ventaja es convertir conocimiento y contexto en un sistema que mejora** — Cinco ideas para no perderse
