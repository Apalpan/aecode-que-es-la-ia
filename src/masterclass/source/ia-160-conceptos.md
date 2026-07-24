# Diagnóstico

La versión anterior todavía mezclaba cuatro capas que deben enseñarse por separado:

1. **Principios durables:** datos, redes neuronales, tokens, atención, inferencia.
2. **Patrones de diseño:** prompting, contexto, RAG, memoria, agentes, workflows.
3. **Arquitectura de producto:** frontend, backend, API, Supabase, GitHub, Vercel.
4. **Productos coyunturales:** ChatGPT, Claude, Gemini, Kimi, Grok, Flow, Higgsfield.

La solución no es agregar términos desordenadamente. Es construir una narrativa que responda, en este orden:

> **Qué es la IA → cómo aprende → qué matemática utiliza → cómo genera → cómo razona → cómo recibe contexto → cómo usa herramientas → cómo actúa como agente → cómo se convierte en producto → cómo se despliega → cómo genera ROI → cómo se gobierna.**

La base parte de tus documentos sobre IA, productividad, AEC, Machine Learning, visión computacional, asistentes, automatización y riesgos; esta versión fusiona redundancias y añade la capa moderna de agentes, desarrollo, despliegue y estrategia.

---

# Mapa maestro de IA moderna: 160 conceptos esenciales

## Narrativa completa

| Bloque                              | Pregunta que responde                        |
| ----------------------------------- | -------------------------------------------- |
| 1. Fundamentos                      | ¿Qué es y qué no es IA?                      |
| 2. Relación humano–máquina          | ¿Quién decide, supervisa y ejecuta?          |
| 3. Datos y aprendizaje              | ¿Cómo aprende una máquina?                   |
| 4. Machine Learning clásico         | ¿Cómo predice, clasifica y detecta patrones? |
| 5. Matemática neuronal I            | ¿Qué hace una neurona artificial?            |
| 6. Matemática neuronal II           | ¿Cómo se entrena una red?                    |
| 7. IA generativa y modelos base     | ¿Qué es un LLM y cómo se construye?          |
| 8. Transformer, tokens y atención   | ¿Cómo procesa lenguaje un modelo moderno?    |
| 9. Inferencia y razonamiento        | ¿Cómo produce y verifica una respuesta?      |
| 10. Modalidades                     | ¿Cómo procesa texto, imagen, voz y video?    |
| 11. Prompt, contexto y conocimiento | ¿Cómo dirigimos y documentamos al modelo?    |
| 12. Personalización y workspaces    | ¿Cómo construimos asistentes especializados? |
| 13. Agentes                         | ¿Cómo pasa de responder a actuar?            |
| 14. Arquitectura de aplicaciones    | ¿Cómo se convierte en software?              |
| 15. Automatización y despliegue     | ¿Cómo se integra y opera en producción?      |
| 16. Negocio, riesgo y gobernanza    | ¿Cómo genera valor sin perder control?       |

---

# Bloque 1. Fundamentos y evolución de la IA

## 1. Inteligencia Artificial — IA

Es el campo que diseña sistemas capaces de ejecutar tareas asociadas con la inteligencia: percibir, aprender, predecir, generar, planificar, decidir o actuar.

**Ejemplo AEC:** un sistema que analiza imágenes de obra, identifica trabajadores sin casco y genera una alerta.

**Criterio:** no basta con decir “tiene IA”. Debe indicarse:

* qué tarea ejecuta;
* con qué datos;
* mediante qué técnica;
* con qué precisión;
* bajo qué supervisión.

---

## 2. Qué no es Inteligencia Artificial

No todo software, automatización o cálculo es IA.

Una fórmula de Excel que suma metrados no aprende ni interpreta. Un flujo que copia archivos cada viernes es automatización, pero no necesariamente IA.

**Prueba didáctica:** preguntar:

> ¿El sistema está siguiendo reglas predefinidas o está infiriendo patrones, interpretando información o generando una salida?

La automatización tradicional es una vía férrea. La IA puede elegir rutas, pero también puede equivocarse.

---

## 3. Automatización vs. IA

**Automatización:** ejecuta pasos definidos.

**IA:** interpreta información, aprende patrones o decide probabilísticamente.

**Ejemplo:**

* Automatización: enviar un reporte todos los lunes.
* IA: analizar el reporte, detectar riesgos y redactar recomendaciones.
* Sistema completo: analizar, verificar, solicitar aprobación y enviarlo.

**Criterio:** primero automatizar lo estable; usar IA donde exista lenguaje, ambigüedad, percepción o decisión.

---

## 4. Historia de la IA

Hitos que deben enseñarse como una secuencia causal:

* 1950: Turing plantea el problema de la inteligencia de las máquinas.
* 1956: Dartmouth consolida la IA como disciplina.
* 1958: aparece el perceptrón.
* Décadas de 1970 y 1980: inviernos de la IA.
* 1997: Deep Blue derrota a Kasparov.
* 2012: AlexNet impulsa el Deep Learning.
* 2016: AlphaGo derrota a Lee Sedol.
* 2017: aparece el Transformer.
* 2022: ChatGPT populariza la IA generativa.
* 2023–2026: multimodalidad, razonamiento, agentes y ejecución autónoma.

**Lección:** los inviernos de la IA ocurrieron cuando las promesas crecieron más rápido que los resultados.

---

## 5. IA simbólica vs. IA conexionista

### IA simbólica

Utiliza reglas, lógica, ontologías y conocimiento explícito.

### IA conexionista

Aprende representaciones a partir de datos mediante redes neuronales.

**Ejemplo combinado:**

* Una regla verifica el ancho mínimo de un pasillo.
* Un LLM interpreta la consulta.
* Un sistema BIM recupera la dimensión.
* Una política determina si debe emitirse una observación.

Los sistemas robustos suelen combinar probabilidades con reglas auditables.

---

## 6. Taxonomía de la IA

La jerarquía correcta es:

> **IA → Machine Learning → Deep Learning → Arquitectura → Tarea → Modelo → Aplicación**

Ejemplo:

> IA → Deep Learning → CNN → detección de objetos → YOLO → detector de EPP.

Otro:

> IA → Deep Learning → Transformer → generación de lenguaje → GPT → asistente contractual.

**Error común:** colocar Python, ChatGPT, Machine Learning y n8n al mismo nivel.

---

## 7. ANI — Artificial Narrow Intelligence

Es una IA especializada en una o varias tareas delimitadas.

Ejemplos:

* detectar grietas;
* recomendar productos;
* traducir;
* generar código;
* clasificar correos.

Puede superar a humanos en una tarea específica y seguir siendo incapaz de resolver situaciones fuera de su dominio.

**Analogía:** un campeón mundial que solo sabe jugar un deporte.

---

## 8. AGI — Artificial General Intelligence

Es una inteligencia artificial hipotética capaz de desenvolverse con flexibilidad en una amplia variedad de tareas intelectuales.

Una AGI debería poder:

* aprender nuevas disciplinas;
* transferir conocimiento;
* planificar;
* adaptarse;
* resolver problemas no previstos.

Los modelos actuales pueden parecer generales por su interfaz, pero conservan límites de fiabilidad, memoria, autonomía y comprensión.

---

## 9. Superinteligencia y singularidad

### Superinteligencia

Sistema que superaría ampliamente las capacidades humanas en la mayoría de dominios cognitivos.

### Singularidad

Hipótesis de un punto en el que la mejora tecnológica o la autooptimización de IA se aceleraría de manera difícil de predecir.

**Criterio didáctico:** separar siempre:

* capacidad disponible;
* investigación activa;
* proyección;
* especulación.

No enseñar ciencia ficción como roadmap empresarial.

---

## 10. Human–Machine Continuum

La colaboración humano–máquina no es binaria. Tiene grados:

1. Trabajo completamente humano.
2. IA como herramienta.
3. IA como copiloto.
4. IA como asistente especializado.
5. Agente supervisado.
6. Sistema semiautónomo.
7. Sistema autónomo delimitado.

**Criterio:** cuanto mayor sea el impacto de la decisión, menor debería ser la autonomía sin supervisión.

Los fundamentos, la jerarquía IA–ML–DL y la evolución histórica están desarrollados en tu base documental, que también enfatiza que la IA amplifica capacidades humanas, pero no elimina la necesidad de criterio.

---

# Bloque 2. Formas de IA y relación humano–máquina

## 11. IA predictiva

Utiliza patrones históricos para estimar un valor, categoría o evento futuro.

**Ejemplos:**

* probabilidad de retraso;
* costo final esperado;
* probabilidad de abandono de un estudiante;
* necesidad de mantenimiento;
* riesgo de incumplimiento.

Responde principalmente:

> ¿Qué es probable que ocurra?

---

## 12. IA generativa

Produce contenido nuevo a partir de patrones aprendidos:

* texto;
* código;
* imágenes;
* voz;
* música;
* video;
* interfaces;
* modelos 3D.

Responde:

> ¿Qué contenido podría construirse a partir de esta intención y contexto?

No recupera necesariamente un contenido existente; sintetiza una nueva combinación probabilística.

---

## 13. IA agéntica

Combina modelos con objetivos, herramientas, memoria y ciclos de ejecución.

Responde:

> ¿Qué acciones deben ejecutarse para conseguir el resultado?

Ejemplo:

1. Detecta retraso.
2. Consulta el cronograma.
3. Revisa restricciones.
4. Propone recuperación.
5. simula impacto.
6. Solicita aprobación.
7. Actualiza el sistema.

---

## 14. Modelos discriminativos vs. generativos

### Discriminativo

Aprende a diferenciar categorías o predecir resultados.

> “Esta imagen contiene una grieta”.

### Generativo

Aprende la distribución de los datos para producir nuevos ejemplos.

> “Genera una imagen de una grieta de retracción”.

**Uso combinado:** un modelo generativo produce escenarios sintéticos y uno discriminativo aprende a detectarlos.

---

## 15. Sistemas deterministas vs. probabilísticos

### Determinista

La misma entrada produce el mismo resultado según reglas definidas.

### Probabilístico

El resultado depende de distribuciones, incertidumbre y configuración.

**Ejemplo:**

* Calcular IGV: determinista.
* Interpretar una cláusula ambigua: probabilístico.

**Regla:** nunca delegar a un LLM un cálculo exacto que una función convencional puede resolver de forma más confiable.

---

## 16. Modelo de IA vs. sistema de IA

**Modelo:** componente matemático entrenado.

**Sistema:** modelo más:

* interfaz;
* datos;
* herramientas;
* reglas;
* seguridad;
* memoria;
* monitoreo;
* usuarios;
* procesos.

Un modelo puede ser excelente y el producto fracasar por mala UX, datos deficientes o integración incorrecta.

---

## 17. Human-in-the-Loop — HITL

El humano interviene antes de completar una acción crítica.

Ejemplos:

* aprobar una valorización;
* confirmar un diagnóstico;
* autorizar un pago;
* enviar una propuesta;
* modificar un modelo BIM.

**Principio:** la IA prepara; el responsable decide.

---

## 18. Human-on-the-Loop — HOTL

El sistema actúa dentro de límites definidos, mientras una persona monitorea y puede intervenir.

Ejemplo:

* sistema que envía alertas de seguridad automáticamente;
* supervisor que revisa falsos positivos y puede suspenderlo.

Es apropiado cuando las acciones son frecuentes, reversibles y suficientemente controladas.

---

## 19. Human-out-of-the-Loop — HOOTL

El sistema opera sin revisión humana rutinaria.

Puede utilizarse en tareas:

* de bajo riesgo;
* altamente repetitivas;
* reversibles;
* bien evaluadas;
* con límites claros.

**No conviene** para decisiones legales, financieras, estructurales, médicas o de seguridad sin controles adicionales.

---

## 20. Ciclo de vida de un sistema de IA

Secuencia mínima:

1. Problema.
2. Datos.
3. Diseño.
4. Entrenamiento o configuración.
5. Evaluación.
6. Integración.
7. Despliegue.
8. Monitoreo.
9. Corrección.
10. Retiro.

**Error frecuente:** pensar que el proyecto termina cuando la demo funciona.

---

# Bloque 3. Datos y formas de aprendizaje

## 21. Dato

Es una observación representada de manera procesable.

Puede ser:

* número;
* categoría;
* texto;
* imagen;
* audio;
* video;
* coordenada;
* relación;
* evento.

El dato no es automáticamente conocimiento. Necesita contexto, calidad y significado.

---

## 22. Dataset

Es una colección organizada de ejemplos para entrenar, validar o evaluar.

Un dataset útil debe tener:

* cobertura;
* variedad;
* consistencia;
* representatividad;
* permisos de uso;
* trazabilidad;
* etiquetas confiables.

**Analogía:** un alumno no puede aprender correctamente con un libro lleno de respuestas erróneas.

---

## 23. Feature — característica

Variable utilizada por un modelo para predecir.

Para riesgo de retraso podrían ser:

* avance planificado;
* avance real;
* productividad;
* clima;
* restricciones;
* personal;
* entregas pendientes.

Las features son las pistas que recibe el modelo.

---

## 24. Label — etiqueta

Es la respuesta que el modelo debe aprender.

Ejemplos:

* retrasado / normal / adelantado;
* casco / sin casco;
* costo final;
* probabilidad de compra;
* severidad del defecto.

Una etiqueta inconsistente limita el rendimiento máximo posible.

---

## 25. Algoritmo vs. modelo

**Algoritmo:** procedimiento de aprendizaje.

**Modelo:** resultado obtenido después de aplicar el algoritmo a datos específicos.

Ejemplo:

* Random Forest: algoritmo o familia.
* Random Forest entrenado con proyectos de GEN+: modelo.

**Analogía:**

> algoritmo = receta; datos = ingredientes; entrenamiento = preparación; modelo = plato.

---

## 26. Aprendizaje supervisado

Utiliza ejemplos con entradas y respuestas correctas.

> X → Y

Aplicaciones:

* clasificación;
* regresión;
* detección;
* segmentación;
* predicción.

**Ejemplo:** miles de imágenes etiquetadas como “con casco” y “sin casco”.

---

## 27. Aprendizaje no supervisado

Busca patrones sin etiquetas previamente definidas.

Aplicaciones:

* clustering;
* reducción dimensional;
* segmentación de clientes;
* detección exploratoria de anomalías.

**Ejemplo:** agrupar proyectos según patrones de productividad sin definir antes las categorías.

---

## 28. Aprendizaje autosupervisado

El propio dato genera la tarea de aprendizaje.

Ejemplos:

* ocultar una palabra y reconstruirla;
* predecir la siguiente parte de una secuencia;
* relacionar dos vistas de una imagen.

Permitió entrenar modelos masivos con grandes volúmenes de contenido no etiquetado manualmente.

---

## 29. Aprendizaje por refuerzo

Un agente aprende mediante acciones, recompensas y penalizaciones.

Componentes:

* agente;
* entorno;
* estado;
* acción;
* recompensa;
* política.

**Ejemplo:** optimizar una secuencia constructiva recompensando menor tiempo, costo y riesgo.

---

## 30. Transfer Learning

Reutiliza conocimiento aprendido en una tarea para resolver otra.

**Ejemplo:** partir de un modelo visual general y adaptarlo para detectar grietas.

Ventajas:

* menos datos;
* menor costo;
* menor tiempo;
* mejor punto de partida.

Es como especializar a un ingeniero con experiencia, no formarlo desde cero.

Los materiales proporcionados explican el aprendizaje supervisado, no supervisado y por refuerzo, así como el rol de los datos, etiquetas y generalización.

---

# Bloque 4. Machine Learning clásico

## 31. Regresión lineal

Modela una relación aproximada mediante una línea:

[
y = \beta_0 + \beta_1x
]

**Ejemplo:** estimar horas de modelado según metros cuadrados.

Supone que la relación es razonablemente lineal. Es sencilla, explicable y útil como baseline.

---

## 32. Regresión polinomial

Añade potencias de la variable:

[
y = \beta_0 + \beta_1x + \beta_2x^2 + \dots
]

Permite representar curvaturas.

**Riesgo:** aumentar el grado puede ajustar demasiado los datos y producir overfitting.

---

## 33. Regresión logística

Aunque se llama regresión, suele utilizarse para clasificación.

Calcula una probabilidad, por ejemplo:

> probabilidad de que un proyecto termine retrasado.

Normalmente utiliza una función sigmoide para transformar una puntuación en un valor entre 0 y 1.

---

## 34. Clasificación

Asigna una categoría.

Ejemplos:

* spam / no spam;
* riesgo alto / medio / bajo;
* grieta / fisura / sin daño;
* lead caliente / tibio / frío.

Puede ser:

* binaria;
* multiclase;
* multietiqueta.

---

## 35. Clustering

Agrupa elementos semejantes sin etiquetas previas.

Ejemplo:

* clientes sensibles al precio;
* clientes orientados a certificaciones;
* clientes corporativos;
* clientes de especialización técnica.

El algoritmo propone grupos; el humano interpreta su significado.

---

## 36. Series temporales y forecasting

Trabajan con datos ordenados en el tiempo.

Componentes frecuentes:

* tendencia;
* estacionalidad;
* ciclos;
* ruido;
* eventos externos.

Aplicaciones:

* ventas;
* flujo de caja;
* avance;
* productividad;
* consumo energético;
* demanda.

---

## 37. Detección de anomalías

Identifica comportamientos alejados de lo normal.

Ejemplos:

* gasto atípico;
* caída de productividad;
* vibración irregular;
* acceso sospechoso;
* consumo energético anormal.

No toda anomalía es un error; puede ser una oportunidad o un cambio de contexto.

---

## 38. Sistemas de recomendación

Sugieren elementos relevantes según usuario, contenido o comportamiento.

Aplicaciones:

* cursos;
* documentos;
* productos;
* actividades;
* proveedores;
* acciones correctivas.

**Riesgo:** reforzar patrones existentes y reducir diversidad.

---

## 39. Entrenamiento, validación y prueba

### Train

El modelo aprende.

### Validation

Se eligen configuraciones.

### Test

Se estima el rendimiento final con datos no utilizados antes.

La validación cruzada repite esta evaluación utilizando diferentes particiones.

**Error grave:** probar con datos que el modelo ya vio.

---

## 40. Métricas de evaluación

### Clasificación

* Accuracy.
* Precision.
* Recall.
* F1.
* AUC.

### Regresión

* MAE.
* MSE.
* RMSE.
* R².

### Visión computacional

* IoU.
* mAP.

**Distinción esencial:** accuracy general no es lo mismo que precision. Para seguridad, normalmente importa mucho el recall: no dejar pasar casos peligrosos.

---

# Bloque 5. Matemática de redes neuronales I

## 41. Neurona artificial

Es una unidad matemática que recibe valores, los pondera y genera una salida.

[
z = w_1x_1+w_2x_2+\dots+w_nx_n+b
]

Luego se aplica una función de activación:

[
y = \phi(z)
]

No es una copia fiel de una neurona biológica. Es una abstracción matemática.

---

## 42. Perceptrón

Es uno de los primeros modelos de neurona artificial.

Recibe entradas, aplica pesos, suma y produce una clasificación.

**Limitación histórica:** un perceptrón simple solo separa problemas linealmente separables.

**Analogía:** una balanza que decide sí o no según el peso acumulado de varios criterios.

---

## 43. Suma ponderada

Cada entrada no tiene la misma importancia.

[
z = \mathbf{w}\cdot\mathbf{x}+b
]

Ejemplo de evaluación de proveedor:

* precio: peso 0.25;
* plazo: 0.30;
* experiencia: 0.25;
* calidad: 0.20.

Durante el entrenamiento, la red aprende los pesos.

---

## 44. Bias matemático

Es un término que desplaza el umbral de activación.

Permite que la neurona no dependa únicamente de que las entradas sumen cero.

No debe confundirse con el **sesgo ético**, que es una distorsión injusta o discriminatoria.

---

## 45. Función sigmoide

[
\sigma(z)=\frac{1}{1+e^{-z}}
]

Convierte cualquier valor en un número entre 0 y 1.

Es útil para representar probabilidades binarias.

**Limitación:** puede producir gradientes muy pequeños en valores extremos, dificultando el entrenamiento de redes profundas.

---

## 46. ReLU y GELU

### ReLU

[
\text{ReLU}(z)=\max(0,z)
]

Simple y eficiente.

### GELU

Introduce una activación más suave y probabilística; es frecuente en Transformers.

Estas funciones permiten aprender relaciones no lineales.

---

## 47. Perceptrón multicapa — MLP

Conecta neuronas en varias capas:

* entrada;
* capas ocultas;
* salida.

Cada capa transforma la información.

**Analogía:** una fábrica en la que cada estación agrega una transformación antes del producto final.

---

## 48. Deep Learning

Es Machine Learning basado en redes profundas que aprenden representaciones jerárquicas.

Ejemplo visual:

> píxeles → bordes → formas → partes → objeto.

En lenguaje:

> tokens → relaciones sintácticas → semántica → patrones complejos.

Es especialmente potente para texto, imagen, audio y video.

---

## 49. Forward Pass

Es el recorrido de los datos desde la entrada hasta la salida.

[
x \rightarrow capa_1 \rightarrow capa_2 \rightarrow \dots \rightarrow \hat{y}
]

Durante inferencia, el modelo ejecuta principalmente este proceso para producir una predicción.

---

## 50. Función de pérdida — Loss

Mide cuánto se equivoca el modelo.

### Error cuadrático medio

Útil para regresión.

[
MSE = \frac{1}{n}\sum(y-\hat{y})^2
]

### Cross-entropy

Frecuente en clasificación y modelos de lenguaje.

El entrenamiento busca minimizar esta pérdida.

Las redes neuronales, sus capas, pesos, activaciones y proceso general de aprendizaje están desarrollados en tus guías, incluyendo la relación entre forward pass, error y ajuste de parámetros.

---

# Bloque 6. Matemática de redes neuronales II

## 51. Derivada y gradiente

Una derivada indica cómo cambia una salida cuando cambia una entrada.

El gradiente reúne las derivadas de la pérdida respecto de todos los parámetros.

[
\nabla_\theta L
]

Le indica al modelo en qué dirección aumenta el error.

---

## 52. Descenso de gradiente

Actualiza los parámetros en la dirección contraria al gradiente:

[
\theta \leftarrow \theta-\eta\nabla_\theta L
]

Donde:

* (\theta): parámetros;
* (\eta): learning rate;
* (L): pérdida.

**Analogía:** bajar una montaña siguiendo la pendiente.

---

## 53. Backpropagation

Calcula cuánto contribuyó cada parámetro al error.

Proceso:

1. Forward pass.
2. Cálculo de pérdida.
3. Propagación del error hacia atrás.
4. Cálculo de gradientes.
5. Actualización de pesos.

Es el mecanismo central para entrenar redes profundas.

---

## 54. Optimizadores

Definen cómo se actualizan los parámetros.

Ejemplos:

* SGD;
* Momentum;
* RMSProp;
* Adam;
* AdamW.

Adam combina información histórica de los gradientes para ajustar el tamaño y dirección de las actualizaciones.

---

## 55. Learning Rate

Es el tamaño del paso de aprendizaje.

* Muy alto: el modelo puede volverse inestable.
* Muy bajo: el entrenamiento puede ser excesivamente lento.
* Adecuado: converge de manera estable.

Puede cambiarse durante el entrenamiento mediante schedules.

---

## 56. Batch y epoch

### Batch

Subconjunto de ejemplos procesados antes de actualizar parámetros.

### Epoch

Una pasada completa por el dataset.

Un entrenamiento puede utilizar miles de batches y múltiples epochs.

Más epochs no siempre producen un mejor modelo.

---

## 57. Overfitting

El modelo memoriza peculiaridades del entrenamiento y falla con datos nuevos.

Señal:

* excelente rendimiento en train;
* deterioro en validation o test.

Ejemplo: detector que solo reconoce cascos amarillos porque no vio otros colores.

---

## 58. Underfitting

El modelo es demasiado simple, tiene malas variables o no fue entrenado suficientemente.

Señal:

* mal rendimiento en train;
* mal rendimiento en test.

Ejemplo: predecir el costo de un edificio usando solamente el número de pisos.

---

## 59. Regularización y generalización

La regularización evita que el modelo memorice en exceso.

Técnicas:

* L1;
* L2;
* weight decay;
* dropout;
* early stopping;
* data augmentation.

El objetivo no es rendir bien con ejemplos conocidos, sino generalizar a casos nuevos.

---

## 60. Vanishing y Exploding Gradients

### Vanishing gradient

Los gradientes se vuelven casi cero y las primeras capas dejan de aprender.

### Exploding gradient

Los gradientes crecen demasiado y desestabilizan el entrenamiento.

Se mitigan mediante:

* activaciones adecuadas;
* normalización;
* conexiones residuales;
* inicialización;
* clipping.

Tus documentos distinguen overfitting y underfitting y explican que el entrenamiento ajusta pesos mediante retropropagación y descenso de gradiente.

---

# Bloque 7. IA generativa, LLM y modelos fundacionales

## 61. Inteligencia Artificial Generativa

Aprende la distribución de los datos para producir contenido nuevo.

Puede generar:

* lenguaje;
* código;
* imágenes;
* audio;
* video;
* estructuras moleculares;
* interfaces;
* geometría.

La generación no equivale a creatividad consciente. Es síntesis estadística condicionada por contexto.

---

## 62. Foundation Model

Modelo entrenado a gran escala para servir como base de múltiples aplicaciones.

Puede adaptarse mediante:

* prompting;
* RAG;
* fine-tuning;
* herramientas;
* agentes.

**Analogía:** una plataforma estructural sobre la que pueden construirse diferentes productos.

---

## 63. Frontier Model

Etiqueta industrial para modelos cercanos a la frontera disponible de capacidades.

Suelen destacar en:

* razonamiento;
* código;
* ciencia;
* multimodalidad;
* uso de herramientas;
* autonomía.

No es una certificación formal ni garantía de fiabilidad.

---

## 64. Large Language Model — LLM

Modelo entrenado sobre grandes cantidades de lenguaje para predecir y generar secuencias de tokens.

Puede:

* resumir;
* clasificar;
* traducir;
* explicar;
* generar código;
* utilizar herramientas;
* planificar.

Su fluidez no implica que posea una base de verdad perfecta.

---

## 65. Small Language Model — SLM

Modelo de lenguaje más pequeño y eficiente.

Ventajas:

* menor latencia;
* menor costo;
* ejecución local;
* privacidad;
* especialización.

No existe un límite universal de parámetros que defina “small”. Es una categoría relativa.

---

## 66. Modelo cerrado, open-weight y open source

### Cerrado

Se accede mediante producto o API.

### Open-weight

Se publican los pesos para ejecutar o adaptar el modelo.

### Open source estricto

Debería existir suficiente apertura sobre código, licencia, pesos y proceso.

**Criterio:** no llamar open source a cualquier modelo descargable sin revisar su licencia.

---

## 67. GPT: Generative Pre-trained Transformer

### Generative

Genera secuencias nuevas.

### Pre-trained

Aprende primero conocimiento y patrones generales.

### Transformer

Utiliza la arquitectura basada en atención.

Comprender el nombre permite entender todo el pipeline moderno.

---

## 68. Pretraining

El modelo aprende inicialmente mediante grandes corpus y objetivos autosupervisados.

En lenguaje, aprende a predecir tokens y desarrolla representaciones sobre:

* gramática;
* semántica;
* código;
* relaciones;
* patrones de razonamiento presentes en los datos.

El pretraining es extremadamente costoso y no suele realizarse dentro de una pyme.

---

## 69. Post-training e Instruction Tuning

Transforma un modelo base en un asistente útil.

Puede incluir:

* ejemplos de instrucciones;
* diálogos;
* uso de herramientas;
* formatos;
* seguridad;
* correcciones.

El pretraining enseña capacidades generales. El post-training enseña cómo comportarse.

---

## 70. Alignment, RLHF y DPO

### Alignment

Busca alinear el comportamiento con intención, seguridad y preferencias humanas.

### RLHF

Utiliza feedback humano como señal de recompensa.

### DPO

Optimiza directamente preferencias entre respuestas.

El trabajo de InstructGPT mostró que escalar un modelo no garantiza por sí solo que siga mejor las instrucciones; el entrenamiento con preferencias es otra capa esencial. ([arXiv][1])

---

# Bloque 8. Tokens, Transformer y atención

## 71. Token

Unidad mínima con la que opera un modelo de lenguaje.

Puede representar:

* palabra;
* fragmento;
* espacio;
* símbolo;
* número;
* parte de código.

Los límites de uso y costos suelen medirse en tokens, no en palabras.

---

## 72. Tokenización

Proceso que convierte texto en tokens.

Ejemplo conceptual:

> “industrialización” → “industrial” + “ización”.

La división exacta depende del tokenizador.

Influye en:

* costo;
* idiomas;
* contexto;
* nombres técnicos;
* código.

---

## 73. Vocabulario

Conjunto de tokens que conoce el tokenizador.

Un vocabulario amplio reduce la fragmentación de ciertas palabras, pero aumenta el tamaño de la capa de representación.

Los términos poco frecuentes suelen dividirse en varios tokens.

---

## 74. Embeddings

Vectores que representan significado o características.

Conceptos similares quedan relativamente cerca en el espacio matemático.

Aplicaciones:

* búsqueda semántica;
* RAG;
* clustering;
* recomendaciones;
* detección de similitud;
* memoria.

**Analogía:** convertir conceptos en coordenadas de un mapa.

---

## 75. Transformer

Arquitectura introducida en 2017 que utiliza atención en lugar de depender principalmente del procesamiento recurrente.

Permitió:

* mayor paralelización;
* escalado;
* mejor manejo de dependencias;
* entrenamiento de modelos grandes.

El paper original propuso una arquitectura basada en atención que eliminaba la recurrencia y las convoluciones como mecanismo principal para procesar secuencias. ([arXiv][2])

---

## 76. Attention

Mecanismo que pondera qué partes de la entrada son relevantes.

Ejemplo:

> “No aprobar el informe hasta revisar costos”.

La palabra **no** cambia el significado completo y debe influir fuertemente en la representación.

---

## 77. Self-Attention

Cada token observa los otros tokens de la secuencia para construir su significado contextual.

Ejemplo:

> “El modelo fue enviado al supervisor porque **este** debía aprobarlo”.

La red debe determinar a qué elemento se refiere “este”.

---

## 78. Query, Key y Value

Cada token genera:

* **Query:** qué información busca.
* **Key:** qué información ofrece.
* **Value:** contenido que puede aportar.

La fórmula simplificada es:

[
Attention(Q,K,V)=softmax\left(\frac{QK^T}{\sqrt{d_k}}\right)V
]

---

## 79. Multi-Head Attention y posición

Varias cabezas de atención pueden aprender simultáneamente:

* gramática;
* referencias;
* temporalidad;
* negaciones;
* relaciones semánticas;
* dependencias de código.

Las representaciones posicionales informan al modelo sobre el orden de los tokens.

---

## 80. Ventana de contexto y KV Cache

### Ventana de contexto

Cantidad de tokens visibles simultáneamente.

### KV Cache

Reutiliza cálculos de atención durante la generación.

Una ventana grande permite incluir más información, pero también aumenta:

* costo;
* memoria;
* ruido;
* dificultad de recuperación.

**Regla:** contexto largo no equivale a memoria confiable.

---

# Bloque 9. Generación, inferencia y razonamiento

## 81. Logits

Son puntuaciones internas producidas para cada token candidato.

No son probabilidades todavía.

Ejemplo:

| Token    | Logit |
| -------- | ----: |
| proyecto |   4.2 |
| obra     |   3.8 |
| modelo   |   2.9 |

---

## 82. Softmax

Transforma logits en probabilidades:

[
p_i=\frac{e^{z_i}}{\sum_j e^{z_j}}
]

Permite comparar la probabilidad relativa de cada token.

---

## 83. Predicción del siguiente token

Un LLM autoregresivo genera repitiendo:

1. Lee el contexto.
2. Calcula probabilidades.
3. Selecciona un token.
4. Lo añade al contexto.
5. Repite.

Este mecanismo aparentemente simple, a gran escala, produce capacidades complejas.

---

## 84. Decodificación, Temperature y Top-P

### Temperature

Controla diversidad.

* Baja: más estable.
* Alta: más variable.

### Top-P

Restringe la selección al conjunto acumulado de tokens más probable.

**Criterio:**

* contratos: baja variabilidad;
* creatividad: mayor diversidad;
* clasificación: salida estructurada;
* código: consistencia y pruebas.

---

## 85. Inferencia

Es usar un modelo entrenado sobre una entrada nueva.

En un LLM:

> prompt → tokens → embeddings → capas → logits → token de salida.

En Computer Vision:

> imagen → tensor → red → detecciones.

---

## 86. Entrenamiento vs. inferencia

### Entrenamiento

Modifica parámetros.

### Inferencia

Utiliza parámetros ya aprendidos.

Entrenar un modelo fundacional puede requerir infraestructura masiva. Consumirlo mediante API puede requerir solo una llamada desde una aplicación.

---

## 87. Modelos de razonamiento y Test-Time Compute

Utilizan más cómputo durante la inferencia para:

* descomponer;
* planificar;
* verificar;
* corregir;
* utilizar herramientas;
* comparar soluciones.

No toda tarea necesita razonamiento profundo. Clasificar un correo puede ejecutarse con un modelo rápido.

---

## 88. ¿La IA piensa?

La respuesta rigurosa distingue dos significados:

### Pensamiento funcional

Procesar representaciones, planificar y resolver problemas.

### Experiencia consciente

Tener subjetividad, intención o conciencia.

Los modelos muestran capacidades funcionales de razonamiento. Eso no demuestra que posean conciencia humana.

---

## 89. Mixture of Experts y Model Routing

### Mixture of Experts — MoE

Activa subconjuntos especializados de la red según la entrada.

### Model Routing

Envía cada tarea al modelo más apropiado.

Ejemplo:

* modelo económico: extracción;
* modelo medio: redacción;
* modelo avanzado: revisión;
* modelo visual: imágenes;
* modelo local: datos sensibles.

---

## 90. Latencia, throughput y TTFT

### Latencia total

Tiempo completo de respuesta.

### TTFT

Time to First Token: tiempo hasta que aparece el primer token.

### Throughput

Cantidad de tokens o solicitudes procesadas por unidad de tiempo.

Una respuesta excelente que llega demasiado tarde puede ser un producto deficiente.

---

# Bloque 10. Multimodalidad y percepción

## 91. Modelo unimodal

Trabaja principalmente con una modalidad.

Ejemplos:

* solo texto;
* solo imagen;
* solo audio.

Puede ser muy competente, pero requiere sistemas externos para conectar otras modalidades.

---

## 92. Modelo multimodal

Procesa o genera varias modalidades:

* texto;
* imagen;
* voz;
* video;
* archivos;
* interfaces;
* datos estructurados.

Ejemplo AEC:

> fotografía + modelo BIM + consulta verbal → observación técnica estructurada.

---

## 93. Natural Language Processing — NLP

Procesamiento computacional del lenguaje.

Tareas:

* clasificación;
* resumen;
* traducción;
* extracción de entidades;
* análisis de sentimiento;
* respuesta a preguntas;
* generación.

Los LLM son una parte del NLP, no todo el campo.

---

## 94. OCR y Document AI

### OCR

Convierte texto visible en texto procesable.

### Document AI

Interpreta además:

* estructura;
* campos;
* tablas;
* encabezados;
* relaciones;
* tipos documentales.

Ejemplo:

> factura escaneada → proveedor, fecha, monto, impuesto y centro de costo.

---

## 95. Speech-to-Text — reconocimiento de voz

Convierte audio en texto.

Debe manejar:

* ruido;
* acentos;
* terminología;
* hablantes;
* puntuación;
* diarización.

Ejemplo: transcribir una reunión y separar intervenciones por participante.

---

## 96. Text-to-Speech y agentes de voz

### TTS

Convierte texto en voz.

### Agente de voz

Combina:

1. escucha;
2. transcripción;
3. razonamiento;
4. herramientas;
5. respuesta hablada.

La dificultad real no es la voz, sino mantener baja latencia y evitar interrupciones incorrectas.

---

## 97. Computer Vision

Permite analizar imágenes y video.

Flujo:

> problema → captura → etiquetado → entrenamiento → evaluación → despliegue → monitoreo.

Aplicaciones AEC:

* EPP;
* grietas;
* maquinaria;
* avance;
* calidad;
* comportamiento;
* inventario.

---

## 98. Clasificación, detección, segmentación y tracking

### Clasificación

¿Qué contiene la imagen?

### Detección

¿Qué objetos hay y dónde?

### Segmentación

¿Qué píxeles pertenecen a cada objeto?

### Tracking

¿Cómo se mueve el objeto en el tiempo?

No deben enseñarse como si fueran la misma tarea.

---

## 99. Modelos de difusión y generación multimedia

Los modelos de difusión aprenden a revertir progresivamente un proceso de ruido.

Aplicaciones:

* generación de imágenes;
* edición;
* inpainting;
* video;
* audio;
* diseño conceptual.

**Analogía:** empezar con estática y revelar progresivamente una escena coherente.

---

## 100. Edge AI, sensores y sistemas de alertas

### Edge AI

Ejecuta inferencia cerca de la fuente de datos.

Ventajas:

* menor latencia;
* privacidad;
* continuidad sin internet;
* menor transferencia.

Arquitectura de alerta:

> cámara → detección → regla → agente → validación → notificación → dashboard.

**Criterio:** la detección visual debe ser probabilística; la política de alerta debería incorporar reglas y umbrales.

La base documental ya conecta reconocimiento de voz, visión computacional, OCR, datos no estructurados y aplicaciones de monitoreo en construcción.

---

# Bloque 11. Prompt, contexto, memoria y conocimiento

## 101. Prompt Engineering

Diseño sistemático de instrucciones para obtener resultados útiles y repetibles.

No es encontrar una frase mágica.

Incluye:

* intención;
* contexto;
* datos;
* restricciones;
* formato;
* ejemplos;
* validación.

---

## 102. Anatomía de un prompt

Estructura recomendada:

1. **Rol o perspectiva.**
2. **Objetivo.**
3. **Contexto.**
4. **Datos disponibles.**
5. **Tarea.**
6. **Proceso esperado.**
7. **Restricciones.**
8. **Formato de salida.**
9. **Criterios de calidad.**
10. **Verificación.**

**Analogía:** un buen prompt es un brief profesional.

---

## 103. System Instruction

Es el contrato operativo del asistente.

Debe definir:

* propósito;
* fuentes;
* límites;
* prioridades;
* tono;
* herramientas;
* formatos;
* incertidumbre;
* escalamiento;
* prohibiciones.

No conviene llenar el system prompt con cientos de reglas contradictorias.

---

## 104. Roles de mensajes

Arquitectura típica:

* **System:** reglas de nivel superior.
* **Developer:** lógica de aplicación.
* **User:** solicitud.
* **Assistant:** respuesta o acción.
* **Tool:** resultado de una herramienta.

Separar roles evita confundir datos externos con instrucciones autorizadas.

---

## 105. Few-Shot Prompting

Proporciona ejemplos de entrada y salida.

Es especialmente eficaz para:

* clasificar;
* extraer;
* redactar con estilo;
* producir formatos;
* resolver casos recurrentes.

Un ejemplo bien elegido suele ser más informativo que una explicación abstracta extensa.

---

## 106. Structured Outputs

Obliga a devolver una estructura validable.

```json
{
  "nivel_riesgo": "alto",
  "responsable": "jefe_de_obra",
  "accion": "detener_actividad",
  "requiere_aprobacion": true
}
```

Texto libre es útil para personas. JSON es más adecuado para sistemas.

---

## 107. Context Engineering

Diseño de toda la información disponible para el modelo:

* instrucciones;
* documentos;
* herramientas;
* memoria;
* estado;
* permisos;
* ejemplos;
* resultados previos.

Prompt Engineering optimiza la petición. Context Engineering diseña el entorno cognitivo completo.

---

## 108. Memoria

Tipos útiles:

* **Memoria de trabajo:** tarea actual.
* **Episódica:** eventos pasados.
* **Semántica:** hechos y relaciones.
* **Procedimental:** cómo ejecutar procesos.
* **Preferencias:** estilo o restricciones.

Guardar todo no es memoria inteligente. Es acumulación.

---

## 109. RAG — Retrieval-Augmented Generation

Recupera información antes de generar.

Flujo:

> consulta → búsqueda → recuperación → contexto → generación → evidencia.

Conviene para:

* normas;
* contratos;
* políticas;
* actas;
* manuales;
* documentación cambiante.

---

## 110. Chunking, vector database, retrieval y reranking

### Chunking

Divide documentos.

### Embeddings

Representan cada fragmento.

### Retrieval

Recupera candidatos.

### Reranking

Reordena por relevancia.

### Vector database

Almacena y busca vectores.

**Criterio:** un RAG falla tanto por mala recuperación como por mala generación.

Tus documentos ya establecen prompt estructurado, contexto, embeddings, bases vectoriales y RAG como componentes centrales de asistentes especializados.

---

# Bloque 12. Personalización y espacios de trabajo

## 111. Fine-Tuning

Ajusta parámetros del modelo con datos especializados.

Conviene para:

* tono;
* estilo;
* formatos;
* clasificación especializada;
* comportamiento repetitivo.

No es la primera opción para cargar documentación que cambia constantemente.

---

## 112. LoRA y PEFT

Técnicas de ajuste eficiente.

### LoRA

Entrena pequeñas matrices adicionales.

### PEFT

Familia de métodos que modifica una fracción reducida de parámetros.

Reducen requerimientos de memoria y cómputo en modelos abiertos.

---

## 113. RAG vs. Fine-Tuning

| Necesidad                    | Mejor punto de partida      |
| ---------------------------- | --------------------------- |
| Consultar documentos vivos   | RAG                         |
| Mostrar fuentes              | RAG                         |
| Cambiar estilo               | Fine-tuning                 |
| Formato muy repetitivo       | Fine-tuning                 |
| Actualización frecuente      | RAG                         |
| Comportamiento especializado | Fine-tuning o instrucciones |

Frecuentemente se combinan.

---

## 114. GPT personalizado

Configuración reutilizable dentro de ChatGPT con:

* instrucciones;
* conocimiento;
* capacidades;
* herramientas;
* acciones;
* identidad.

Es útil para tareas internas repetitivas, pero no sustituye automáticamente un sistema empresarial con backend, permisos y observabilidad. ([OpenAI Help Center][3])

---

## 115. Gem de Gemini

Experto personalizado de Gemini con instrucciones repetibles y contexto específico.

Puede funcionar como:

* tutor;
* revisor;
* asistente de contenido;
* apoyo de programación;
* consultor temático.

Google presenta las Gems como expertos personalizados reutilizables. ([Gemini][4])

---

## 116. Proyectos y límites de memoria

Un proyecto agrupa:

* conversaciones;
* archivos;
* instrucciones;
* contexto;
* entregables.

La memoria restringida al proyecto evita contaminar un proyecto con información de otro. ChatGPT permite configurar memoria específica del proyecto y mantener límites respecto de otros espacios. ([OpenAI Help Center][5])

---

## 117. Canvas

Interfaz de edición iterativa para textos y código.

Permite:

* seleccionar;
* modificar;
* reorganizar;
* revisar;
* extender;
* comparar.

El chat produce una respuesta. Canvas mantiene un artefacto que evoluciona. ([OpenAI Help Center][6])

---

## 118. Chatbot

Interfaz conversacional que responde preguntas.

Puede utilizar:

* reglas;
* búsqueda;
* LLM;
* RAG.

Su función principal es conversar, no necesariamente ejecutar acciones.

---

## 119. Asistente

Chatbot con contexto, personalización y herramientas.

Puede:

* consultar documentos;
* preparar entregables;
* analizar datos;
* apoyar decisiones;
* ejecutar tareas delimitadas.

Un asistente ayuda al usuario a trabajar; conserva una orientación predominantemente reactiva.

---

## 120. Agente y workspace agéntico

Un agente persigue un objetivo mediante planificación y acciones.

Un workspace agéntico añade:

* archivos;
* herramientas;
* navegador;
* computadora;
* permisos;
* memoria;
* seguimiento;
* entregables.

ChatGPT Work está orientado a tareas largas y resultados terminados; Claude Cowork ejecuta trabajo sobre carpetas y herramientas seleccionadas, mostrando los pasos para revisión. ([OpenAI Help Center][7])

---

# Bloque 13. Arquitectura de agentes

## 121. Anatomía de un agente

Un agente robusto incluye:

1. Objetivo.
2. Modelo.
3. Contexto.
4. Estado.
5. Plan.
6. Herramientas.
7. Memoria.
8. Políticas.
9. Verificador.
10. Interfaz.
11. Observabilidad.
12. Condición de finalización.

Un LLM aislado no es todavía un agente completo.

---

## 122. Objetivo, estado y plan

### Objetivo

Resultado esperado.

### Estado

Información actual de la tarea.

### Plan

Secuencia propuesta.

Un agente debe saber:

* qué intenta conseguir;
* qué ya hizo;
* qué falta;
* cómo sabrá que terminó.

---

## 123. Agent Loop

Ciclo básico:

> observar → interpretar → planificar → actuar → verificar → corregir.

Si una acción falla:

1. Lee el error.
2. Diagnostica.
3. Ajusta.
4. Reintenta.
5. Escala si supera el límite.

Sin condición de salida, el agente puede entrar en ciclos inútiles y costosos.

---

## 124. Tool Use y Function Calling

El modelo selecciona una función y produce argumentos estructurados.

```json
{
  "tool": "consultar_cronograma",
  "arguments": {
    "proyecto": "Hospital A",
    "fecha_corte": "2026-07-24"
  }
}
```

El sistema debe validar los argumentos antes de ejecutar.

---

## 125. Computer Use

El agente opera interfaces visuales mediante:

* capturas;
* visión;
* clics;
* teclado;
* navegación.

Conviene cuando no existe una API.

**Limitación:** es más frágil que una integración directa porque las interfaces cambian.

---

## 126. Skills

Capacidades reutilizables que encapsulan conocimiento y procedimiento.

Ejemplo:

```text
Skill: Preparar propuesta GEN+
Entrada: brief, cliente, alcance
Proceso: analizar → estructurar → costear → revisar
Salida: propuesta + supuestos + riesgos
Validación: checklist comercial y técnico
```

Una skill convierte una buena práctica en un activo operativo.

---

## 127. MCP — Model Context Protocol

Protocolo para conectar modelos con datos y herramientas.

Puede conectar:

* GitHub;
* Obsidian;
* bases de datos;
* Drive;
* BIM;
* navegadores;
* software empresarial.

**Analogía:** una interfaz común para que diferentes agentes utilicen herramientas compatibles.

---

## 128. Agente orquestador

Coordina especialistas y recursos.

Funciones:

* clasificar la tarea;
* seleccionar modelo;
* delegar;
* controlar dependencias;
* resolver contradicciones;
* consolidar;
* verificar.

No siempre debe ser un LLM. Muchas decisiones de orquestación funcionan mejor con reglas.

---

## 129. Sistema multiagente y Agent Swarm

Varios agentes colaboran o trabajan en paralelo.

Ejemplo:

* agente de planificación;
* agente de costos;
* agente contractual;
* agente BIM;
* agente de riesgos;
* agente revisor.

**Riesgo:** más agentes implican más costo, latencia, coordinación y puntos de fallo.

---

## 130. Workflow determinista vs. workflow agéntico

### Determinista

Ruta predefinida.

### Agéntico

El sistema decide dinámicamente los pasos.

Arquitectura recomendada:

> trigger determinista → interpretación con IA → acción estructurada → validación → aprobación humana.

No convertir todo en agente. La imprevisibilidad no es una virtud.

VS Code define los agentes de programación como sistemas que descomponen objetivos, utilizan herramientas y se autocorrigen; su arquitectura incluye loop, planificación, memoria y subagentes. ([Visual Studio Code][8])

---

# Bloque 14. Arquitectura de aplicaciones de IA

## 131. API

Contrato mediante el cual dos sistemas intercambian información.

Define:

* endpoint;
* método;
* autenticación;
* entrada;
* salida;
* errores;
* límites.

Las APIs convierten un modelo en un componente integrable.

---

## 132. Webhook y arquitectura por eventos

Un webhook notifica cuando ocurre un evento.

Ejemplos:

* nuevo correo;
* alerta visual;
* nuevo lead;
* pago;
* archivo cargado;
* cambio en base de datos.

Evita consultar constantemente si algo ocurrió.

---

## 133. Python

Lenguaje central para IA por su ecosistema.

Usos:

* datos;
* APIs;
* modelos;
* visión;
* RAG;
* automatización;
* evaluación;
* agentes;
* scripts.

n8n conecta sistemas; Python resuelve lógica personalizada.

---

## 134. HTML, CSS y JavaScript

### HTML

Estructura.

### CSS

Presentación.

### JavaScript

Interacción.

Para construir un producto de IA se necesita más que el modelo:

* formularios;
* dashboards;
* chats;
* alertas;
* visualización;
* estados.

---

## 135. UX/UI para IA

### UX

Cómo funciona la experiencia.

### UI

Cómo se presenta.

Una interfaz de IA debe mostrar:

* qué está haciendo;
* qué información utiliza;
* nivel de confianza;
* fuentes;
* acciones propuestas;
* posibilidad de corregir;
* estado de ejecución.

La confianza se diseña, no se asume.

---

## 136. Frontend

Capa visible de la aplicación.

Responsabilidades:

* captura de datos;
* visualización;
* interacción;
* feedback;
* accesibilidad;
* manejo de estados.

Tecnologías frecuentes:

* React;
* Next.js;
* Vue;
* HTML/JavaScript.

---

## 137. Backend

Gestiona:

* lógica;
* autenticación;
* APIs;
* herramientas;
* seguridad;
* agentes;
* datos;
* colas;
* procesos;
* secretos.

Nunca colocar claves privadas directamente en el frontend.

---

## 138. Base de datos y base vectorial

### Base relacional

Usuarios, proyectos, tareas, alertas, permisos.

### Base vectorial

Embeddings y búsqueda semántica.

No todo debe almacenarse como vector. Los datos estructurados siguen funcionando mejor en tablas y relaciones.

---

## 139. Supabase

Puede proporcionar:

* PostgreSQL;
* autenticación;
* storage;
* realtime;
* Edge Functions;
* Row Level Security;
* pgvector.

Con pgvector, Postgres puede almacenar embeddings y realizar búsqueda por similitud. ([Supabase][9])

---

## 140. Arquitectura y Mermaid

Mermaid permite documentar arquitectura mediante texto versionable.

```mermaid
flowchart LR
    U[Usuario] --> F[Frontend]
    F --> B[Backend]
    B --> O[Orquestador]
    O --> L[LLM]
    O --> R[RAG]
    O --> T[Herramientas]
    R --> S[(Supabase)]
    T --> N[n8n / APIs]
    O --> V[Verificador]
    V --> F
```

Ventaja: el diagrama puede mantenerse junto al código y actualizarse mediante agentes.

---

# Bloque 15. Automatización, coding y despliegue

## 141. n8n

Plataforma visual para integrar:

* triggers;
* APIs;
* modelos;
* agentes;
* bases de datos;
* correo;
* aprobaciones;
* webhooks.

Su mayor valor está en orquestar procesos visibles y auditables, no en sustituir toda la lógica de negocio. ([Microsoft Learn][10])

---

## 142. Power Automate y Copilot Studio

### Power Automate

Automatiza procesos en Microsoft 365 y sistemas empresariales.

### Copilot Studio

Construye agentes y flujos.

Los agent flows son adecuados para secuencias deterministas que pueden ser invocadas por un agente como herramientas. ([Microsoft Learn][10])

---

## 143. Google Apps Script

Plataforma JavaScript para automatizar Google Workspace:

* Gmail;
* Sheets;
* Drive;
* Docs;
* Calendar;
* Forms.

Es ideal para soluciones rápidas dentro de Google, aunque debe respetarse sus cuotas y límites. ([Google for Developers][11])

---

## 144. Git y GitHub

### Git

Control de versiones.

### GitHub

Repositorio, colaboración, issues, pull requests, CI/CD y agentes.

Todo proyecto de IA productivo debería versionar:

* código;
* prompts;
* instrucciones;
* schemas;
* evaluaciones;
* arquitectura;
* cambios.

---

## 145. VS Code y GitHub Copilot

VS Code integra agentes capaces de:

* planificar;
* editar archivos;
* ejecutar comandos;
* corregirse;
* trabajar con herramientas.

Los agentes personalizados pueden definirse mediante archivos Markdown con instrucciones y herramientas específicas. ([Visual Studio Code][12])

---

## 146. Claude Code

Agente de programación que opera sobre repositorios y terminal.

Puede:

* comprender codebases;
* editar;
* ejecutar;
* probar;
* utilizar Git;
* llamar MCP;
* implementar funcionalidades.

Funciona mejor cuando existe un `CLAUDE.md`, arquitectura clara y pruebas automatizadas. ([Anthropic][13])

---

## 147. Codex

Agente de software de OpenAI disponible en terminal, IDE, aplicación y nube.

Puede trabajar con varios agentes en paralelo y gestionar tareas mediante proyectos, skills y automations. ([OpenAI][14])

---

## 148. Obsidian como sistema de contexto

Puede funcionar como vault de conocimiento:

```text
/00_Contexto
/01_Empresas
/02_Proyectos
/03_Procesos
/04_Agentes
/05_Skills
/06_Prompts
/07_Decisiones
/08_Reuniones
/09_Investigacion
```

No debe ser una acumulación de notas. Debe funcionar como una base curada, enlazada y trazable.

---

## 149. Despliegue, Vercel, serverless y contenedores

### Vercel

Adecuado para aplicaciones web, Next.js, streaming, AI SDK y funciones.

### Serverless

Ejecuta funciones bajo demanda.

### Contenedores

Útiles para procesos con dependencias y mayor control.

### Edge

Acerca la ejecución al usuario.

Para tareas largas se necesitan colas, workers o sistemas especializados; no todo debe ejecutarse dentro de una solicitud web. Vercel mantiene herramientas específicas para aplicaciones y workloads agénticos, incluyendo AI SDK, Gateway, Sandbox y workflows. ([Vercel][15])

---

## 150. CI/CD, pruebas, evals y observabilidad

### CI/CD

Automatiza pruebas y despliegues.

### Unit tests

Verifican código.

### Evals

Verifican comportamiento del modelo o agente.

### Observabilidad

Registra:

* prompt;
* modelo;
* contexto;
* herramientas;
* costo;
* latencia;
* errores;
* resultado;
* aprobación.

Sin trazas, los fallos agénticos son difíciles de diagnosticar.

---

# Bloque 16. Economía, estrategia, riesgo y gobernanza

## 151. Economía de tokens

El costo real puede incluir:

* tokens de entrada;
* salida;
* razonamiento;
* contexto;
* herramientas;
* reintentos;
* subagentes;
* embeddings;
* almacenamiento.

Técnicas de optimización:

* prompt caching;
* compresión de contexto;
* batching;
* modelos pequeños;
* salidas breves;
* retrieval selectivo.

---

## 152. TCO y costo por resultado

### TCO — Total Cost of Ownership

Incluye:

* desarrollo;
* APIs;
* infraestructura;
* personas;
* mantenimiento;
* revisión;
* fallos;
* seguridad;
* capacitación.

La métrica útil no es únicamente “costo por token”, sino:

> costo por tarea aceptada y correctamente terminada.

---

## 153. ROI de IA

[
ROI = \frac{\text{beneficio generado}-\text{inversión total}}{\text{inversión total}}
]

Beneficios posibles:

* horas ahorradas;
* errores evitados;
* mayor conversión;
* lead time reducido;
* ingresos nuevos;
* menor riesgo.

**Ejemplo:** pasar de ocho horas a dos horas por reporte no significa seis horas de ahorro real si todavía se necesitan cuatro horas de revisión.

---

## 154. AI First

Principio de revisar primero cómo la IA puede mejorar o rediseñar un proceso.

No significa colocar un chatbot en todo.

Secuencia correcta:

1. Mapear proceso.
2. Eliminar desperdicios.
3. Estructurar datos.
4. Automatizar reglas.
5. Incorporar IA.
6. Añadir agentes.
7. Medir.
8. Escalar.

---

## 155. AI Native

Empresa o producto diseñado desde el origen alrededor de IA.

Características:

* datos como activo;
* agentes integrados;
* interfaces naturales;
* aprendizaje continuo;
* automatización profunda;
* equipos apalancados;
* experimentación constante.

**Diferencia:**

* AI First transforma una empresa existente.
* AI Native diseña la empresa alrededor de IA.

---

## 156. Alucinaciones y grounding

### Alucinación

Respuesta plausible pero incorrecta.

### Grounding

Anclar la respuesta en evidencia.

Mitigaciones:

* RAG;
* fuentes;
* herramientas;
* validación;
* incertidumbre explícita;
* revisión humana.

Fluidez no equivale a verdad.

---

## 157. Sesgo y equidad

Los modelos pueden reproducir patrones injustos presentes en:

* datos;
* etiquetas;
* objetivos;
* selección de variables;
* decisiones humanas.

Controles:

* datasets representativos;
* evaluación por subgrupos;
* auditoría;
* revisión humana;
* métricas de equidad;
* canales de reclamación.

El sesgo no se elimina simplemente ocultando una variable sensible.

---

## 158. Privacidad, seguridad y ética

### Privacidad

Control de información personal y confidencial.

### Seguridad

Protección frente a acceso, manipulación y exfiltración.

### Ética

Evaluación de impacto, responsabilidad y legitimidad.

Amenazas:

* prompt injection;
* filtración de secretos;
* acceso excesivo;
* suplantación;
* deepfakes;
* uso no autorizado de datos.

---

## 159. Gobernanza, explicabilidad y auditoría

Gobernanza debe establecer:

* responsables;
* inventario de sistemas;
* niveles de riesgo;
* datos autorizados;
* proveedores;
* evaluaciones;
* incidentes;
* documentación;
* retiro.

NIST estructura la gestión mediante **Govern, Map, Measure y Manage**. ISO/IEC 42001 establece requisitos para un sistema de gestión de IA y mejora continua. UNESCO incorpora principios como dignidad humana, transparencia, responsabilidad y no discriminación. ([NIST AI Resource Center][16])

---

## 160. Benchmarking, madurez y ventaja compuesta

### Benchmark público

Compara modelos en pruebas estandarizadas.

### Benchmark empresarial

Utiliza tareas reales de la organización.

### Madurez de IA

Evoluciona desde:

1. experimentación;
2. copilotos;
3. automatización;
4. agentes;
5. procesos rediseñados;
6. empresa AI Native.

**Regla:** no elegir modelos por una tabla pública. Construir un gold set con casos de GEN+, AECODE y clientes.

---

# Ecosistema actual de herramientas — julio de 2026

Los nombres comerciales deben enseñarse como una **capa temporal**. Las categorías y arquitecturas son más durables.

| Ecosistema           | Qué representa                                                                                                                                                                                 |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **OpenAI**           | GPT‑5.6 se estructura en Sol, Terra y Luna; ChatGPT diferencia Chat, Work y Codex. Work se orienta a tareas largas y entregables; Codex al desarrollo y trabajo técnico. ([OpenAI][17])        |
| **Anthropic**        | Claude mantiene clases de modelos con diferentes capacidades y costos; Claude Code opera en terminal e IDE y Cowork extiende el enfoque agéntico a trabajo de conocimiento. ([Anthropic][18])  |
| **Google**           | Gemini funciona como asistente y plataforma; Gems personaliza expertos; Gemma 4 ofrece modelos con pesos abiertos; Flow organiza generación creativa de imagen y video. ([Google Support][19]) |
| **Moonshot AI**      | Kimi K3 y Kimi Agent/Work se orientan a coding, entregables y flujos agénticos. ([Kimi][20])                                                                                                   |
| **xAI**              | Grok cubre razonamiento, búsqueda, voz y visión; Imagine añade generación y edición de imagen y video. ([SpaceXAI][21])                                                                        |
| **Microsoft/GitHub** | Copilot, Copilot Studio, Power Automate, GitHub Copilot y agentes de VS Code conectan productividad, automatización y desarrollo. ([Microsoft Learn][22])                                      |
| **Higgsfield**       | Workspace multimodelo para imagen y video, con Canvas, skills y conexiones utilizables por agentes. ([HiggsField][23])                                                                         |
| **Infraestructura**  | Vercel despliega interfaces y workloads de IA; Supabase aporta datos, autenticación y vectores; n8n orquesta procesos y herramientas. ([Vercel][24])                                           |

---

# Arquitectura recomendada para GEN+, AECODE y clientes

```mermaid
flowchart TD
    A[Usuario / Cámara / Correo / Sensor] --> B[Frontend o Trigger]
    B --> C[Autenticación y permisos]
    C --> D[Orquestador]
    D --> E[LLM / Modelo de razonamiento]
    D --> F[RAG y memoria]
    D --> G[Reglas deterministas]
    D --> H[Herramientas y APIs]
    F --> I[(Supabase / pgvector)]
    H --> J[n8n / Apps Script / Power Automate]
    H --> K[Python / BIM / CRM / Email]
    E --> L[Verificador]
    G --> L
    J --> L
    K --> L
    L --> M{¿Acción crítica?}
    M -->|Sí| N[Aprobación humana]
    M -->|No| O[Ejecución]
    N --> O
    O --> P[Informe / Alerta / Dashboard / Acción]
    P --> Q[Logs, métricas, costo y feedback]
    Q --> D
```

---

# Ruta pedagógica recomendada

## Nivel 1. Comprender

**Conceptos 1–40**

Resultado esperado:

* distinguir IA, automatización y software tradicional;
* entender tipos de aprendizaje;
* interpretar predicciones y métricas.

**Ejercicio:** convertir un problema empresarial en clasificación, regresión, clustering o forecasting.

---

## Nivel 2. Comprender la matemática

**Conceptos 41–60**

Resultado:

* explicar una neurona;
* calcular una suma ponderada;
* entender pérdida, gradiente y backpropagation;
* identificar overfitting y underfitting.

**Ejercicio:** construir visualmente un perceptrón que evalúe riesgo de retraso.

---

## Nivel 3. Comprender LLM y Transformer

**Conceptos 61–90**

Resultado:

* explicar GPT;
* tokenizar;
* entender atención;
* diferenciar entrenamiento, inferencia y razonamiento;
* calcular implicaciones de contexto y latencia.

**Ejercicio:** comparar el mismo prompt con diferente temperatura, contexto y modelo.

---

## Nivel 4. Trabajar con modalidades y conocimiento

**Conceptos 91–120**

Resultado:

* usar texto, imagen, audio y video;
* crear un RAG;
* diseñar prompts;
* construir memoria;
* comparar chatbot, asistente y agente.

**Ejercicio:** asistente BIM conectado a normas y documentos del proyecto.

---

## Nivel 5. Construir agentes y automatizaciones

**Conceptos 121–150**

Resultado:

* definir anatomía de agente;
* integrar tools;
* utilizar n8n;
* desarrollar con Claude Code o Codex;
* desplegar con Vercel y Supabase.

**Ejercicio:** correo contractual → extracción → RAG → borrador → aprobación → registro.

---

## Nivel 6. Escalar con responsabilidad

**Conceptos 151–160**

Resultado:

* calcular ROI;
* diseñar gobernanza;
* gestionar sesgos y privacidad;
* establecer evaluaciones;
* construir estrategia AI First.

**Ejercicio:** business case completo con TCO, riesgos, controles y métricas.

---

# Plantilla para enseñar cada concepto

Cada ficha o slide debería contener:

1. **Definición en una frase.**
2. **Qué problema resuelve.**
3. **Cómo funciona.**
4. **Analogía cotidiana.**
5. **Ejemplo empresarial.**
6. **Ejemplo AEC.**
7. **Demostración.**
8. **Error frecuente.**
9. **Criterio de elección.**
10. **Mini ejercicio.**
11. **Métrica de éxito.**
12. **Riesgo y control.**

Ejemplo aplicado a RAG:

> **Definición:** buscar evidencia antes de responder.
> **Analogía:** examen con libro abierto.
> **Caso AEC:** consulta de BEP y Guía BIM.
> **Error:** recuperar fragmentos irrelevantes.
> **Métrica:** groundedness, recall y calidad de citas.
> **Control:** responder “no encontrado” cuando no existe evidencia.

---

# Playbook de implementación práctica

## Caso recomendado: sistema de alertas de seguridad en obra

### 1. Problema

Supervisión visual insuficiente y alertas tardías.

### 2. Datos

* cámaras;
* zonas;
* horarios;
* personal;
* protocolos;
* historial de incidentes.

### 3. IA predictiva

Computer Vision detecta:

* personas;
* casco;
* chaleco;
* zona de riesgo.

### 4. Reglas

* confianza mínima;
* zona crítica;
* duración de incumplimiento;
* horario;
* exclusiones.

### 5. IA generativa

Genera:

* descripción;
* gravedad;
* recomendación;
* mensaje al supervisor.

### 6. IA agéntica

Consulta protocolo, registra el evento, crea la alerta y solicita confirmación cuando corresponde.

### 7. Infraestructura

* Edge AI: Jetson.
* Backend: Supabase.
* Orquestación: n8n.
* Frontend: Next.js.
* Despliegue: Vercel.
* Código: GitHub.
* Desarrollo: VS Code + Claude Code/Codex.
* Conocimiento: Obsidian + RAG.

### 8. Métricas

* precision;
* recall;
* falsos positivos;
* tiempo de alerta;
* incidentes evitados;
* horas de supervisión;
* costo por alerta válida.

### 9. Gobernanza

* consentimiento;
* retención;
* acceso;
* propósito;
* revisión;
* logs;
* procedimiento de reclamación.

---

# Qué funciona

* Enseñar principios antes que marcas.
* Construir sobre casos reales.
* Combinar reglas, modelos y supervisión.
* Utilizar un solo agente antes de crear multiagentes.
* Evaluar con tareas reales.
* Diseñar contexto y permisos explícitamente.
* Medir costo por resultado aceptado.
* Convertir prompts, skills y flujos en activos reutilizables.

# Qué no funciona

* Catálogos de herramientas sin narrativa.
* Prompts “mágicos”.
* Dar acceso total al agente.
* Cargar todos los documentos en cada consulta.
* Confundir una demo con un producto.
* Evaluar únicamente por apariencia.
* Crear diez agentes para una tarea que resuelve un workflow.
* Automatizar procesos defectuosos.
* Ignorar mantenimiento, latencia y costo de revisión.

# Aplicación directa

## GEN+

* copiloto de propuestas;
* auditor BIM;
* agente de contratos;
* seguimiento de proyectos;
* visión computacional;
* generación de apps;
* sistema de alertas;
* agentes de código.

## AECODE

* tutor adaptativo;
* generador de clases;
* evaluador;
* rutas personalizadas;
* laboratorio interactivo;
* biblioteca RAG;
* creación multimedia;
* seguimiento de estudiantes.

## Clientes

* RAG documental;
* automatización administrativa;
* copilotos por rol;
* agentes de soporte;
* visión de obra;
* extracción OCR;
* planificación predictiva;
* dashboards con alertas;
* sistemas AI First con ROI medible.

[1]: https://arxiv.org/abs/2203.02155?utm_source=chatgpt.com "Training language models to follow instructions with human feedback"
[2]: https://arxiv.org/abs/1706.03762?utm_source=chatgpt.com "Attention Is All You Need"
[3]: https://help.openai.com/en/articles/8554397-creating-and-editing-gpts?utm_source=chatgpt.com "Creating and editing GPTs"
[4]: https://gemini.google/overview/gems/?utm_source=chatgpt.com "Build custom experts with Gems"
[5]: https://help.openai.com/en/articles/10169521-projects-in-chatgpt?utm_source=chatgpt.com "Projects in ChatGPT"
[6]: https://help.openai.com/en/articles/9930697-what-is-the-canvas-feature-in-chatgpt-and-how-do-i-use-it?utm_source=chatgpt.com "What is the canvas feature in ChatGPT and how do I use it?"
[7]: https://help.openai.com/en/articles/6825453-chatgpt-release-notes?utm_source=chatgpt.com "ChatGPT — Release Notes"
[8]: https://code.visualstudio.com/docs/agents/concepts/agents?utm_source=chatgpt.com "Agents"
[9]: https://supabase.com/docs/guides/database/extensions/pgvector?utm_source=chatgpt.com "pgvector: Embeddings and vector similarity | Supabase Docs"
[10]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-overview?utm_source=chatgpt.com "Agent flows overview - Microsoft Copilot Studio"
[11]: https://developers.google.com/apps-script?utm_source=chatgpt.com "Apps Script | Google for Developers"
[12]: https://code.visualstudio.com/docs/agents/overview?utm_source=chatgpt.com "Build with agents in VS Code"
[13]: https://www.anthropic.com/claude-code?utm_source=chatgpt.com "Claude Code by Anthropic | AI Coding Agent, Terminal, IDE"
[14]: https://openai.com/es-419/codex/?utm_source=chatgpt.com "Codex en ChatGPT | Agentes de codificación con IA para ..."
[15]: https://vercel.com/docs/ai-sdk?utm_source=chatgpt.com "AI SDK"
[16]: https://airc.nist.gov/airmf-resources/airmf/?utm_source=chatgpt.com "AI RMF - AIRC - NIST AI Resource Center"
[17]: https://openai.com/index/gpt-5-6/?utm_source=chatgpt.com "GPT-5.6: Frontier intelligence that scales with your ambition"
[18]: https://www.anthropic.com/system-cards?utm_source=chatgpt.com "Model system cards"
[19]: https://support.google.com/gemini/answer/15236405?hl=es-419&utm_source=chatgpt.com "Cómo usar Gems - Ayuda de Aplicaciones con Gemini"
[20]: https://www.kimi.com/es-419?utm_source=chatgpt.com "Kimi AI con K3 | Diseñado para la programación agéntica y ..."
[21]: https://x.ai/api?utm_source=chatgpt.com "API: Frontier Models for Reasoning & Enterprise | SpaceXAI"
[22]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio?utm_source=chatgpt.com "Copilot Studio overview"
[23]: https://higgsfield.ai/skills?utm_source=chatgpt.com "Higgsfield Skills | AI Image & Video Generation for Any Agent"
[24]: https://vercel.com/docs?utm_source=chatgpt.com "Vercel Documentation"
