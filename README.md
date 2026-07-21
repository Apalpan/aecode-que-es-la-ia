# AECODE · IA: de patrones a decisiones

Masterclass interactiva de 70 escenas para la Sesión 0 del Diplomado de IA aplicada al sector AEC. La misma fuente editorial alimenta la experiencia web y el video programático en Remotion.

## Experiencia

- Presentación web directa, a pantalla completa, sin cabecera, pie ni reproductor incrustado.
- Navegación por teclado, clic lateral, swipe, índice buscable y deep links.
- Notas del presentador con `N`; índice con `G`; pantalla completa con `F`.
- Sistema visual AECODE light: logo transparente, Manrope, violeta/azul/verde y malla tecnológica sutil.
- 12 escenas pedagógicas de movimiento: tokens, regresión, split de datos, perceptrón, red neuronal, embeddings, atención, difusión, RAG, ReAct, MCP y caso AEC.
- Laboratorio de flashcards preservado en `#/flashcards`.

No incluye biografía del instructor, textos internos de producción ni cuadrículas repetitivas de tarjetas.

## Contenido

El recorrido conecta:

`problema → datos → modelo → sistema → agente → decisión humana`

Incluye IA, ML, deep learning, LLM, transformers, IA generativa, pipelines, APIs, RAG, bases vectoriales, fine-tuning, evals, MLOps, prompt/context engineering, agentes, MCP, HITL, vibe coding y casos AEC.

- [Outline completo](docs/OUTLINE.md)
- [Notas del presentador](docs/SPEAKER_NOTES.md)
- [Activos y fuentes](docs/ASSETS.md)

## Ejecutar

```bash
npm ci
npm run dev
```

Abrir `http://localhost:5173/aecode-que-es-la-ia/` o la ruta que muestre Vite.

## Validar

```bash
npm run check
npm run docs:export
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
```

Composiciones principales:

- `AECODE-Diplomado-IA-Sesion0` · master completo · 1920×1080 · 30 fps.
- `AECODE-IA-Tokens`.
- `AECODE-IA-Self-Attention`.
- `AECODE-IA-RAG`.
- `AECODE-IA-Caso-AEC`.

## Arquitectura

```text
src/masterclass/
  data.ts                 contenido, notas, duraciones y fuentes
  MasterclassScene.tsx    renderer visual compartido web/video
  MasterclassDeck.tsx     interacción web
  masterclass.css         experiencia fullscreen y responsive
src/video/Masterclass/
  MasterclassVideo.tsx    master y clips Remotion
docs/
  OUTLINE.md
  SPEAKER_NOTES.md
  ASSETS.md
```

## Publicación

El workflow de GitHub Pages compila `dist/` y publica la presentación. No se requieren credenciales en el repositorio.
