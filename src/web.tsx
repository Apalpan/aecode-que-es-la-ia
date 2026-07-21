import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Player, type PlayerRef } from "@remotion/player";
import { AecodeIAPresentation } from "./AecodeIA/AecodeIA";
import { DURATION_IN_FRAMES, FPS, HEIGHT, SCENES, WIDTH } from "./AecodeIA/data";
import { SLIDES, SOURCES } from "./AecodeIA/slides";
import aecodeLogo from "./assets/aecode-logo-light.png";
import "./index.css";
import "./web.css";

const INITIAL_PREVIEW_FRAME = 52;
const ENTRY_PREVIEW_FRAMES = 105;

const ACTS = [
  {
    id: "why-now",
    number: "01",
    label: "Por qué ahora",
    description: "Mercado, talento, Perú y transformación AECO.",
    from: 0,
    to: 4,
  },
  {
    id: "mental-model",
    number: "02",
    label: "Cómo pensar la IA",
    description: "Fundamentos, posibilidades y criterio profesional.",
    from: 5,
    to: 9,
  },
  {
    id: "builder-stack",
    number: "03",
    label: "De usuario a builder",
    description: "Prompts, asistentes, conocimiento, producto y automatización.",
    from: 10,
    to: 17,
  },
  {
    id: "aec-application",
    number: "04",
    label: "Aplicación AEC",
    description: "Negocio, proyectos, datos y visión computacional.",
    from: 18,
    to: 23,
  },
  {
    id: "intelligent-systems",
    number: "05",
    label: "Sistemas inteligentes",
    description: "Agentes, equipos multiagente y madurez organizacional.",
    from: 24,
    to: 26,
  },
  {
    id: "evidence",
    number: "06",
    label: "Experiencia y evidencia",
    description: "Aprendizaje aplicado, soporte continuo y portafolio.",
    from: 27,
    to: 29,
  },
] as const;

const clampSceneIndex = (index: number) => Math.min(SCENES.length - 1, Math.max(0, index));

const App: React.FC = () => {
  const playerRef = useRef<PlayerRef>(null);
  const outlineRef = useRef<HTMLDialogElement>(null);
  const sourcesRef = useRef<HTMLDialogElement>(null);
  const portraitRef = useRef<HTMLElement>(null);
  const stopAtFrameRef = useRef<number | null>(null);
  const previewTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(INITIAL_PREVIEW_FRAME);
  const assetBasePath = new URL(".", window.location.href).pathname;

  const currentSceneIndex = useMemo(() => {
    const index = SCENES.findIndex(
      (scene) => currentFrame >= scene.start && currentFrame < scene.start + scene.duration,
    );
    return index === -1 ? SCENES.length - 1 : index;
  }, [currentFrame]);

  const currentActIndex = ACTS.findIndex(
    (act) => currentSceneIndex >= act.from && currentSceneIndex <= act.to,
  );
  const currentScene = SCENES[currentSceneIndex];
  const currentAct = ACTS[Math.max(0, currentActIndex)];
  const currentSlide = SLIDES[currentSceneIndex];
  const activeSource = "sourceUrl" in currentSlide
    ? { source: currentSlide.source, sourceUrl: currentSlide.sourceUrl }
    : undefined;
  const currentMetrics = "metrics" in currentSlide ? currentSlide.metrics : undefined;
  const currentItems = "items" in currentSlide ? currentSlide.items : undefined;
  const currentTags = "tags" in currentSlide ? currentSlide.tags : undefined;
  const currentSubtitle = "subtitle" in currentSlide ? currentSlide.subtitle : undefined;

  const clearPreviewTimer = useCallback(() => {
    if (previewTimerRef.current !== null) {
      window.clearTimeout(previewTimerRef.current);
      previewTimerRef.current = null;
    }
  }, []);

  const pause = useCallback(() => {
    clearPreviewTimer();
    stopAtFrameRef.current = null;
    playerRef.current?.pause();
  }, [clearPreviewTimer]);

  const previewScene = useCallback((index: number) => {
    const safeIndex = clampSceneIndex(index);
    const scene = SCENES[safeIndex];
    const player = playerRef.current;
    if (!player) return;
    player.pause();
    player.seekTo(scene.start);
    const stopAt = Math.min(
      scene.start + ENTRY_PREVIEW_FRAMES,
      scene.start + scene.duration - 3,
    );
    stopAtFrameRef.current = stopAt;
    player.play();
    clearPreviewTimer();
    previewTimerRef.current = window.setTimeout(() => {
      stopAtFrameRef.current = null;
      previewTimerRef.current = null;
      player.pause();
      player.seekTo(stopAt);
    }, (ENTRY_PREVIEW_FRAMES / FPS) * 1000 + 180);
  }, [clearPreviewTimer]);

  const showSettledScene = useCallback((index: number) => {
    const safeIndex = clampSceneIndex(index);
    const scene = SCENES[safeIndex];
    clearPreviewTimer();
    stopAtFrameRef.current = null;
    playerRef.current?.pause();
    playerRef.current?.seekTo(
      Math.min(scene.start + INITIAL_PREVIEW_FRAME, scene.start + scene.duration - 3),
    );
  }, [clearPreviewTimer]);

  const togglePlayback = useCallback(() => {
    clearPreviewTimer();
    stopAtFrameRef.current = null;
    playerRef.current?.toggle();
  }, [clearPreviewTimer]);

  const openOutline = useCallback(() => {
    pause();
    outlineRef.current?.showModal();
  }, [pause]);

  const openSources = useCallback(() => {
    pause();
    sourcesRef.current?.showModal();
  }, [pause]);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onFrame = (event: { detail: { frame: number } }) => {
      const nextFrame = event.detail.frame;
      setCurrentFrame(nextFrame);
      const stopAt = stopAtFrameRef.current;
      if (stopAt !== null && nextFrame >= stopAt) {
        clearPreviewTimer();
        stopAtFrameRef.current = null;
        player.pause();
        player.seekTo(stopAt);
      }
    };
    const onEnded = () => {
      setPlaying(false);
      showSettledScene(SCENES.length - 1);
    };

    player.addEventListener("play", onPlay);
    player.addEventListener("pause", onPause);
    player.addEventListener("frameupdate", onFrame);
    player.addEventListener("ended", onEnded);
    return () => {
      clearPreviewTimer();
      player.removeEventListener("play", onPlay);
      player.removeEventListener("pause", onPause);
      player.removeEventListener("frameupdate", onFrame);
      player.removeEventListener("ended", onEnded);
    };
  }, [clearPreviewTimer, showSettledScene]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.matches("input, textarea, select, a, button")) return;
      if (event.code === "Space") {
        event.preventDefault();
        togglePlayback();
      } else if (event.code === "ArrowRight" || event.code === "PageDown") {
        event.preventDefault();
        previewScene(currentSceneIndex + 1);
      } else if (event.code === "ArrowLeft" || event.code === "PageUp") {
        event.preventDefault();
        previewScene(currentSceneIndex - 1);
      } else if (event.code === "Home") {
        event.preventDefault();
        previewScene(0);
      } else if (event.code === "End") {
        event.preventDefault();
        previewScene(SCENES.length - 1);
      } else if (event.key.toLowerCase() === "i") {
        event.preventDefault();
        openOutline();
      } else if (event.key.toLowerCase() === "f") {
        event.preventDefault();
        playerRef.current?.requestFullscreen();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentSceneIndex, openOutline, previewScene, togglePlayback]);

  useEffect(() => {
    if (portraitRef.current) portraitRef.current.scrollTop = 0;
  }, [currentSceneIndex]);

  const onTouchStart = (event: React.TouchEvent) => {
    const touch = event.changedTouches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    const start = touchStartRef.current;
    const touch = event.changedTouches[0];
    touchStartRef.current = null;
    if (!start) return;
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) < 52 || Math.abs(deltaX) < Math.abs(deltaY) * 1.3) return;
    previewScene(currentSceneIndex + (deltaX < 0 ? 1 : -1));
  };

  return (
    <main
      className="immersive-deck"
      tabIndex={-1}
      aria-label="Sesión 0 del Diplomado de IA aplicada al sector AEC"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <a className="skip-link" href="#deck-controls">Ir a los controles</a>

      <section className="deck-stage" aria-label={`Slide ${currentSceneIndex + 1}: ${currentScene.label}`}>
        <Player
          ref={playerRef}
          component={AecodeIAPresentation}
          durationInFrames={DURATION_IN_FRAMES}
          compositionWidth={WIDTH}
          compositionHeight={HEIGHT}
          fps={FPS}
          initialFrame={INITIAL_PREVIEW_FRAME}
          controls={false}
          autoPlay={false}
          loop={false}
          inputProps={{ assetBasePath }}
          acknowledgeRemotionLicense
          style={{ width: "100%", height: "100%" }}
        />

        <article ref={portraitRef} className="portrait-slide" key={currentSlide.id}>
          <header>
            {/* eslint-disable-next-line @remotion/warn-native-media-tag */}
            <img src={aecodeLogo} width="184" height="54" alt="AECODE — Ingeniería y Construcción Moderna" />
            <span>{String(currentSceneIndex + 1).padStart(2, "0")} / 30</span>
          </header>
          <div className="portrait-copy">
            <span>{currentSlide.eyebrow}</span>
            <h1>{currentSlide.title}</h1>
            {currentSubtitle ? <p>{currentSubtitle}</p> : null}
          </div>
          {currentMetrics?.length ? (
            <div className="portrait-metrics">
              {currentMetrics.map((metric) => (
                <div key={`${metric.value}-${metric.label}`}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          ) : currentItems?.length ? (
            <div className="portrait-items">
              {currentItems.map((item, index) => (
                <div key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item}</strong>
                </div>
              ))}
            </div>
          ) : currentTags?.length ? (
            <div className="portrait-tags">
              {currentTags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          ) : null}
          {activeSource ? <span className="portrait-source">{activeSource.source}</span> : null}
        </article>
      </section>

      <button
        className="edge-nav edge-nav--previous"
        type="button"
        onClick={() => previewScene(currentSceneIndex - 1)}
        disabled={currentSceneIndex === 0}
        aria-label="Slide anterior"
      >
        <span aria-hidden="true">←</span>
      </button>

      <button
        className="edge-nav edge-nav--next"
        type="button"
        onClick={() => previewScene(currentSceneIndex + 1)}
        disabled={currentSceneIndex === SCENES.length - 1}
        aria-label="Siguiente slide"
      >
        <span aria-hidden="true">→</span>
      </button>

      <nav id="deck-controls" className="floating-dock" aria-label="Controles de la presentación">
        <button type="button" onClick={openOutline} aria-label="Abrir estructura de 30 slides">
          <span className="dock-icon" aria-hidden="true">⌘</span>
          <span className="dock-label">Índice</span>
        </button>
        <span className="dock-divider" aria-hidden="true" />
        <button type="button" onClick={togglePlayback} aria-label={playing ? "Pausar recorrido" : "Reproducir recorrido"} aria-pressed={playing}>
          <span className="dock-icon" aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
          <span className="sr-only">{playing ? "Pausar" : "Reproducir"}</span>
        </button>
        <button type="button" onClick={openSources} aria-label="Abrir fuentes y casos">
          <span className="dock-icon" aria-hidden="true">↗</span>
          <span className="sr-only">Fuentes</span>
        </button>
        <button type="button" onClick={() => playerRef.current?.requestFullscreen()} aria-label="Ver en pantalla completa">
          <span className="dock-icon dock-icon--expand" aria-hidden="true">⌜</span>
          <span className="sr-only">Pantalla completa</span>
        </button>
      </nav>

      <div className="act-indicator" aria-live="polite">
        <span>{currentAct.number}</span>
        <strong>{currentAct.label}</strong>
      </div>

      <div className="deck-progress" aria-label={`Progreso: slide ${currentSceneIndex + 1} de ${SCENES.length}`}>
        {ACTS.map((act, index) => {
          const completed = currentSceneIndex > act.to;
          const active = index === currentActIndex;
          const actLength = act.to - act.from + 1;
          const activeProgress = active ? (currentSceneIndex - act.from + 1) / actLength : 0;
          return (
            <button
              key={act.id}
              type="button"
              className={active ? "is-active" : completed ? "is-complete" : undefined}
              onClick={() => previewScene(act.from)}
              aria-label={`Ir al acto ${act.number}: ${act.label}`}
              style={{ "--act-progress": completed ? 1 : activeProgress } as React.CSSProperties}
            />
          );
        })}
      </div>

      {activeSource ? (
        <a className="active-source" href={activeSource.sourceUrl} target="_blank" rel="noreferrer">
          Fuente <span aria-hidden="true">↗</span>
        </a>
      ) : null}

      <dialog
        ref={outlineRef}
        className="outline-dialog"
        aria-labelledby="outline-title"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            outlineRef.current?.close();
          }
        }}
      >
        <div className="dialog-heading">
          <div>
            <span>Sesión 0</span>
            <h1 id="outline-title">El recorrido completo</h1>
            <p>Seis actos. Treinta ideas. Un criterio: convertir problemas reales en sistemas útiles.</p>
          </div>
          <form method="dialog">
            <button className="dialog-close" type="submit" aria-label="Cerrar índice">×</button>
          </form>
        </div>

        <div className="act-list">
          {ACTS.map((act, actIndex) => (
            <section key={act.id} className={actIndex === currentActIndex ? "is-current" : undefined}>
              <div className="act-copy">
                <span>{act.number}</span>
                <div>
                  <h2>{act.label}</h2>
                  <p>{act.description}</p>
                </div>
              </div>
              <nav aria-label={`Slides de ${act.label}`}>
                {SCENES.slice(act.from, act.to + 1).map((scene) => (
                  <button
                    key={scene.id}
                    type="button"
                    className={scene.index === currentSceneIndex ? "is-active" : undefined}
                    aria-current={scene.index === currentSceneIndex ? "step" : undefined}
                    onClick={() => {
                      outlineRef.current?.close();
                      previewScene(scene.index);
                    }}
                  >
                    <span>{String(scene.index + 1).padStart(2, "0")}</span>
                    <strong>{scene.label}</strong>
                  </button>
                ))}
              </nav>
            </section>
          ))}
        </div>
      </dialog>

      <dialog
        ref={sourcesRef}
        className="sources-dialog"
        aria-labelledby="sources-title"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            sourcesRef.current?.close();
          }
        }}
      >
        <div className="dialog-heading">
          <div>
            <span>Evidencia</span>
            <h1 id="sources-title">Fuentes y casos</h1>
            <p>Los datos de mercado y los casos se abren en su fuente original.</p>
          </div>
          <form method="dialog">
            <button className="dialog-close" type="submit" aria-label="Cerrar fuentes">×</button>
          </form>
        </div>
        <div className="source-list">
          {SOURCES.map(({ source, sourceUrl }, index) => (
            <a key={sourceUrl} href={sourceUrl} target="_blank" rel="noreferrer">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{source}</strong>
              <i aria-hidden="true">↗</i>
            </a>
          ))}
        </div>
        <a className="download-link" href="./media/aecode-que-es-la-ia.mp4" download>
          Descargar versión MP4 <span aria-hidden="true">↓</span>
        </a>
      </dialog>
    </main>
  );
};

createRoot(document.getElementById("root")!).render(<App />);
