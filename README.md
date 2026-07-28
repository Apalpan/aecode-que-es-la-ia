# AECODE · De patrones a sistemas que actúan

Masterclass interactiva con 160 conceptos para la Sesión 0 del Diplomado de Inteligencia Artificial aplicada al sector AEC. Una sola fuente editorial alimenta la presentación web, las notas del expositor y el video programático.

## Experiencia

- Presentación directa a pantalla completa, sin cabecera, pie ni reproductor incrustado.
- Navegación por teclado, clic lateral, swipe, índice buscable y enlaces por slide.
- Notas del presentador con `N`; índice con `G`; pantalla completa con `F`.
- Repetir la animación con `R`; pausar o activar movimiento con `P`.
- Sistema visual AECODE light: logo transparente, Manrope, violeta/azul/verde y malla tecnológica sutil.
- 160 escenas conceptuales diagramadas, más portada y síntesis, con definición, criterio de decisión, aplicación AEC y notas didácticas.
- Ocho puentes interactivos cada veinte conceptos, con 32 microflashcards de recuperación, contraste, mecanismo y transferencia AEC.
- Respuesta con teclado o tacto, revelado explícito, análisis de distractores, confianza, progreso local y repaso de conceptos débiles.
- Edición directa de regiones clave en Remotion Studio: marca, título, diagrama, capa y banda de aplicación.
- Laboratorio de flashcards preservado en `#/flashcards`.

No incluye biografía del instructor, etiquetas internas de producción ni mensajes promocionales genéricos.

## Recorrido

La secuencia separa cuatro capas —principios, patrones, arquitectura y productos— y avanza en dieciséis bloques:

`qué es la IA → cómo aprende → matemática → generación → tokens y atención → inferencia → multimodalidad → contexto y RAG → agentes → aplicaciones → despliegue → ROI y gobernanza`

El contenido conecta los 160 conceptos aportados con casos AEC y el loop de aprendizaje verificable de AECODE.

- [Outline completo](docs/OUTLINE.md)
- [Notas del presentador](docs/SPEAKER_NOTES.md)
- [Mapa editorial](research/content-map.md)
- [Índice de fuentes del vault](research/vault-index.md)
- [Fact ledger](research/facts.md)
- [Guía de edición](docs/EDITING.md)
- [Guía de actualización de datos](docs/DATA_UPDATES.md)
- [Arquitectura de puentes interactivos](docs/PUENTES_INTERACTIVOS.md)

## Ejecutar

```bash
npm ci
npm run dev
```

Abrir `http://localhost:5173/aecode-que-es-la-ia/` o la ruta que muestre Vite.

## Validar

```bash
npm run docs:export
npm run check
npx remotion compositions src/video/index.ts
```

## Render

```bash
npm run studio
npm run video:still
npm run video:render
npm run video:render:attention
npm run video:render:rag
npm run video:render:aec
npm run video:render:classification
npm run video:render:routing
```

Composiciones:

- `AECODE-Diplomado-IA-Sesion0` · master completo · 1920×1080 · 30 fps · 16:32.
- `AECODE-Diplomado-IA-Con-Puentes` · versión extendida con checkpoints de aprendizaje.
- `AECODE-IA-Bloque-01` a `AECODE-IA-Bloque-16` · recorridos modulares de diez conceptos.
- Clips independientes: tokens, clasificación, loss, self-attention, RAG, model routing y caso AEC.

## Arquitectura

```text
src/masterclass/
  source/                 fuente editorial aportada por Alejandro
  concepts.generated.ts   catálogo normalizado de 160 conceptos
  data.ts                 narrativa, notas, bloques, capas y duraciones
  MasterclassScene.tsx    renderer visual compartido web/video
  MasterclassDeck.tsx     interacción web
  masterclass.css         experiencia fullscreen y responsive
src/video/Masterclass/
  MasterclassVideo.tsx    master, bloques y clips
src/data/
  model-comparison.json   corte verificable del ecosistema
research/
  source-manifest.json
  facts.json
  facts.md
  content-map.md
  vault-index.md
notes/
  slide-001.md … slide-162.md
```

## Publicación

El workflow de GitHub Pages compila `dist/` y publica la presentación. No se requieren credenciales dentro del repositorio.
