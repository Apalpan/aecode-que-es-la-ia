# Guía de edición

## Contenido

Editar `src/masterclass/data.ts`. Cada slide define título, visual, notas, items, fuente y duración. Mantener exactamente 100 slides y una idea dominante por escena.

Las notas deben conservar cinco campos: objetivo, qué señalar, pregunta para la audiencia, riesgo de interpretación y transición.

## Visuales

Reutilizar los visuales de `MasterclassScene.tsx` cuando la relación conceptual sea equivalente. Crear uno nuevo solo si explica una transformación distinta. Evitar repetir tarjetas como estructura dominante.

## Duración

Las duraciones se expresan en frames a 30 fps. Los bloques y el master se recalculan desde los slides; no ajustar duraciones totales a mano.

## Salida

Después de editar:

```bash
npm run docs:export
npm run check
npx remotion compositions src/video/index.ts
```
