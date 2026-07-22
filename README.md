# AECODE · De patrones a sistemas que actúan

Masterclass interactiva de 100 escenas para la Sesión 0 del Diplomado de Inteligencia Artificial aplicada al sector AEC. Una sola fuente editorial alimenta la presentación web, las notas del expositor y el video programático.

## Experiencia

- Presentación directa a pantalla completa, sin cabecera, pie ni reproductor incrustado.
- Navegación por teclado, clic lateral, swipe, índice buscable y enlaces por slide.
- Notas del presentador con `N`; índice con `G`; pantalla completa con `F`.
- Repetir la animación con `R`; pausar o activar movimiento con `P`.
- Sistema visual AECODE light: logo transparente, Manrope, violeta/azul/verde y malla tecnológica sutil.
- 18 escenas pedagógicas principales y visualizaciones originales para explicar clasificación, pérdida, embeddings, atención, difusión, RAG, agentes, routing y flujos AEC.
- Laboratorio de flashcards preservado en `#/flashcards`.

No incluye biografía del instructor, etiquetas internas de producción ni mensajes promocionales genéricos.

## Recorrido

La secuencia prioriza comprensión antes que exhaustividad:

`mercado → mapa mental → ML → deep learning → IA generativa → LLM → modelos → prompting → sistemas → AEC`

El contenido conecta los 100 conceptos del vault con el temario vigente del diplomado, casos AEC y el loop de aprendizaje verificable de AECODE.

- [Outline completo](docs/OUTLINE.md)
- [Notas del presentador](docs/SPEAKER_NOTES.md)
- [Mapa editorial](research/content-map.md)
- [Índice de fuentes del vault](research/vault-index.md)
- [Fact ledger](research/facts.md)
- [Guía de edición](docs/EDITING.md)
- [Guía de actualización de datos](docs/DATA_UPDATES.md)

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

- `AECODE-Diplomado-IA-Sesion0` · master completo · 1920×1080 · 30 fps · 11:40.
- `AECODE-IA-Bloque-01` a `AECODE-IA-Bloque-10` · recorrido modular.
- Clips independientes: tokens, clasificación, loss, self-attention, RAG, model routing y caso AEC.

## Arquitectura

```text
src/masterclass/
  data.ts                 contenido, notas, bloques, duraciones y fuentes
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
  slide-001.md … slide-100.md
```

## Publicación

El workflow de GitHub Pages compila `dist/` y publica la presentación. No se requieren credenciales dentro del repositorio.
