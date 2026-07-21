# AECODE · Sesión 0 · Diplomado IA aplicada a Ingeniería y Construcción

Experiencia web interactiva de la Sesión 0 del Diplomado de IA aplicada al sector AEC:
47 pantallas narrativas, flashes interactivos, juego de auditoría, prompt profesional
copiable y un laboratorio autocorregible de 20 conceptos. Incluye modo presentador,
tema dark/light AECODE y piezas cinematográficas construidas con Remotion.

**Sitio público:** https://apalpan.github.io/aecode-que-es-la-ia/

## Laboratorio · 20 conceptos clave de IA

Experiencia autocorregible y offline-first para participantes del diplomado. Incluye cuatro niveles, práctica individual, modo aula, análisis de distractores, confianza, diagnóstico, repaso de conceptos débiles y guía imprimible.

- Inicio: `#/flashcards`
- Práctica: `#/flashcards/practice/basico` (también `intermedio`, `avanzado`, `experto` o `all`)
- Aula: `#/flashcards/classroom/basico`
- Resultado: `#/flashcards/results`
- Progreso anónimo local: `aecode.flashcards.v1`

## Experiencia web

- Deck editorial modular con navegación por teclado, índice, búsqueda y deep-links.
- Laboratorio light-first con práctica individual y modo aula 16:9.
- Diagnóstico por nivel, confianza declarada y repaso dirigido de conceptos débiles.
- Carga diferida de Remotion Player con poster y fallback para reduced motion.
- Persistencia local tolerante a datos corruptos y sin servicios externos en runtime.
- Diseño responsive validado desde 320 px hasta 1920×1080.

## Qué contiene la sesión

- **Apertura** — quién enseña, el ecosistema real (GEN+ · AECODE · THESIA · VisionPro · ICEBOT · AgentFlow) y el mercado en números.
- **01 · Quiénes están aquí** — dinámica de presentación, dolores del sector y la brecha 75→12.
- **02 · Tu diagnóstico** — escalera de madurez N0–N4, 6 habilidades medibles y rúbrica 1–4.
- **03 · IA como habilidad** — qué es IA, tres modos de valor, la jugada 37 y el loop del criterio.
- **04 · Metodología** — aprender haciendo, evidencia verificable, soporte always-on y certificación.
- **05 · El temario** — malla real de 9 bloques (86 h lectivas; ~100 h de experiencia total) con casos de desarrollo.
- **06 · El ecosistema vivo** — el segundo cerebro, agentes en producción y números reales.
- **07 · Manos a la obra** — primer prompt profesional + juego «¿dónde se equivocó la IA?» + caso Skanska.
- **Cierre** — compromiso de salida, fuentes con nivel de confianza.

## Estructura del repo

```
src/
  deck/       → motor del deck AECODE (navegación, presentador, flashes, tema)
  flashcards/ → contenido, sesión, persistencia y UI del laboratorio
  slides/     → los 9 módulos de la Sesión 0 + flashes + ensamblador
  styles/     → tokens OKLCH + capas CSS del sistema de diseño
  video/      → composiciones Remotion del deck, intro y recap del laboratorio
scripts/
  validate-flashcards.mjs    → contrato editorial y estructural de las 20 tarjetas
  qa-flashcards-browser.mjs  → regresión funcional y visual en Chromium
```

## Experiencia web

- Presentación inmersiva a pantalla completa, sin cabecera, pie ni marco de video.
- Navegación directa con flechas laterales, teclado, swipe e índice contextual.
- Recorrido organizado en seis actos narrativos y 30 ideas.
- Fuentes originales disponibles bajo demanda.
- Composición responsive nativa para lectura en móvil vertical.

## Ejecutar

```bash
npm install
npm run dev        # deck web (Vite)
npm run studio     # Remotion Studio (lado video)
```

## Validar y construir

```bash
npm run check      # contenido flashcards + eslint + tsc + build web
npm run build      # build web → dist/
npm run video:render   # render mp4 maestro
npm run video:still    # still de portada
npm run flashcards:render:intro
npm run flashcards:render:recap
```

## Atajos del deck

`←/→` navegar · `G` índice con búsqueda · `N` modo presentador (teleprompter + cronómetro) ·
`F` pantalla completa · botón ☀/☾ tema dark/light · select de módulos en la barra · deep-link `#/ia/N`.

## Publicación

Cada push a `main` ejecuta el workflow de GitHub Pages: valida, compila el deck y despliega `dist/`.

## Derechos

Código y activos AECODE reservados. Este repositorio no autoriza la reutilización de la marca ni de sus recursos gráficos.
