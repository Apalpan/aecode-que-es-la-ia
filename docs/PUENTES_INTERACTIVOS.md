# Puentes interactivos · Masterclass IA

La masterclass conserva como canon:

- 160 conceptos;
- 16 bloques de diez conceptos;
- portada y cierre;
- 162 escenas base;
- rutas profundas `#/ia/:slide`;
- laboratorio independiente en `#/flashcards`.

Los puentes son checkpoints de transferencia. No sustituyen conceptos ni
duplican el laboratorio.

## Arquitectura pedagógica

Se incorporan ocho puentes, uno cada veinte conceptos. Cada puente contiene
cuatro microflashcards:

1. Recuperación: recordar el concepto esencial.
2. Contraste: separar conceptos que suelen confundirse.
3. Mecanismo: reconstruir cómo funciona.
4. Transferencia AEC: decidir qué hacer en un escenario real.

Cada respuesta incluye:

- cuatro alternativas y la opción `No lo sé`;
- revelado explícito;
- explicación de la respuesta correcta;
- análisis de cada distractor;
- ejemplo o decisión AEC;
- regla para recordar;
- fuente;
- declaración de confianza.

## Distribución

| Puente | Después del concepto | Dominio |
| --- | ---: | --- |
| 01 | 20 | Fundamentos, tipos de IA y control humano |
| 02 | 40 | Datos, tareas de ML y costo del error |
| 03 | 60 | Redes, entrenamiento y generalización |
| 04 | 80 | Tokens, embeddings, Transformer y atención |
| 05 | 100 | Inferencia, routing y multimodalidad |
| 06 | 120 | Prompt, contexto, RAG y asistentes |
| 07 | 140 | Agentes, herramientas, MCP y aplicaciones |
| 08 | 160 | Despliegue, ROI, riesgo y gobernanza |

## Controles de aula

- `1–4`: elegir alternativa.
- `0`: declarar `No lo sé`.
- `Enter`: revelar el análisis.
- `S`, `D`, `A`: confianza `Seguro`, `Dudé`, `Adiviné`.
- `R`: reiniciar la microflashcard.
- Flecha derecha: avanzar únicamente después de analizar y declarar confianza.
- Flecha izquierda: retroceder sin revelar respuestas.
- El mapa general permite repasar respuestas débiles o reiniciar los ocho puentes.

El progreso se guarda de forma anónima en
`aecode.masterclass.bridges.v1`. No se mezcla con
`aecode.flashcards.v1`.

## Fuente narrativa

El archivo aportado
`IA_160_slides_narrativa_aprendizaje_AECODE_GENplus.pptx` se usó como fuente
de enfoque pedagógico, no como sistema visual. De allí se conservaron cuatro
principios:

- intuición antes que fórmula;
- analogía antes que abstracción;
- aplicación o demo por concepto;
- transferencia al trabajo al terminar cada tramo.

El diseño final continúa usando el sistema light editorial AECODE y el motor
Remotion del repositorio.
