# AECODE · ¿Qué es la Inteligencia Artificial?

Presentación programática educativa construida con React y Remotion. Explica en 97 segundos qué es la IA y sus conceptos esenciales con lenguaje simple, metáforas visuales y una idea principal por slide.

**Sitio público:** https://apalpan.github.io/aecode-que-es-la-ia/

## Experiencia

- Reproductor HTML interactivo con controles propios, progreso y navegación por 10 slides.
- Atajos: espacio para reproducir, flechas para avanzar, Home/End y `F` para pantalla completa.
- Composición Remotion `AECODE-QueEsIA` en 1920×1080, 30 fps y 97 segundos.
- MP4 H.264 optimizado para web, sin recomprimir el render maestro.
- Diseño AECODE light responsive: Manrope, marfil, navy, violeta, azul y verde.
- Contenido fundamentado en AP Knowledge OS y explicado para personas sin base técnica.
- Anécdota AlphaGo contrastada con Google DeepMind: partida 2, jugada 37.

## Ejecutar localmente

```bash
npm install
npm run html
```

Remotion Studio:

```bash
npm run dev
```

## Validar y construir

```bash
npm run check
npm run render:ia
```

La salida web se genera en `html-dist/`; el video maestro y la portada se generan en `out/`.

## Publicación

Cada actualización de `main` ejecuta el workflow de GitHub Pages: instala dependencias, valida TypeScript/ESLint, compila la presentación HTML y despliega el resultado.

## Derechos

Código y activos AECODE reservados. Este repositorio no autoriza la reutilización de la marca ni de sus recursos gráficos.
