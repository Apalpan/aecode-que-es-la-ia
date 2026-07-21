import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Player, type PlayerRef } from "@remotion/player";
import { AecodeIAPresentation } from "./AecodeIA/AecodeIA";
import aecodeLogo from "./assets/aecode-logo-light.png";
import { DURATION_IN_FRAMES, FPS, HEIGHT, SCENES, WIDTH } from "./AecodeIA/data";
import { SOURCES } from "./AecodeIA/slides";
import "./index.css";
import "./web.css";

const INITIAL_PREVIEW_FRAME = 52;

const formatTime = (frame: number) => {
  const seconds = Math.max(0, Math.floor(frame / FPS));
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
};

const App: React.FC = () => {
  const playerRef = useRef<PlayerRef>(null);
  const [playing, setPlaying] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(INITIAL_PREVIEW_FRAME);
  const assetBasePath = new URL(".", window.location.href).pathname;

  const currentSceneIndex = useMemo(() => {
    const index = SCENES.findIndex((scene) => currentFrame >= scene.start && currentFrame < scene.start + scene.duration);
    return index === -1 ? SCENES.length - 1 : index;
  }, [currentFrame]);

  const groupedScenes = useMemo(() => {
    const groups = new Map<string, typeof SCENES>();
    for (const scene of SCENES) groups.set(scene.section, [...(groups.get(scene.section) ?? []), scene]);
    return [...groups.entries()];
  }, []);

  const seekToScene = (index: number) => {
    const safeIndex = Math.min(SCENES.length - 1, Math.max(0, index));
    playerRef.current?.seekTo(SCENES[safeIndex].start + 2);
  };

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onFrame = (event: { detail: { frame: number } }) => setCurrentFrame(event.detail.frame);
    const onEnded = () => {
      setPlaying(false);
      player.seekTo(INITIAL_PREVIEW_FRAME);
      setCurrentFrame(INITIAL_PREVIEW_FRAME);
    };
    player.addEventListener("play", onPlay);
    player.addEventListener("pause", onPause);
    player.addEventListener("frameupdate", onFrame);
    player.addEventListener("ended", onEnded);
    return () => {
      player.removeEventListener("play", onPlay);
      player.removeEventListener("pause", onPause);
      player.removeEventListener("frameupdate", onFrame);
      player.removeEventListener("ended", onEnded);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.matches("input, textarea, select")) return;
      const player = playerRef.current;
      if (!player) return;
      if (event.code === "Space") {
        event.preventDefault();
        player.toggle();
      } else if (event.code === "ArrowRight") {
        event.preventDefault();
        seekToScene(currentSceneIndex + 1);
      } else if (event.code === "ArrowLeft") {
        event.preventDefault();
        seekToScene(currentSceneIndex - 1);
      } else if (event.code === "Home") {
        event.preventDefault();
        seekToScene(0);
      } else if (event.code === "End") {
        event.preventDefault();
        seekToScene(SCENES.length - 1);
      } else if (event.key.toLowerCase() === "f") {
        event.preventDefault();
        player.requestFullscreen();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentSceneIndex]);

  const currentScene = SCENES[currentSceneIndex];

  return (
    <>
      <a className="skip-link" href="#recorrido">Ir al recorrido</a>
      <main className="web-shell">
        <nav className="brand-nav" aria-label="AECODE">
          {/* eslint-disable-next-line @remotion/warn-native-media-tag */}
          <img className="brand-logo" src={aecodeLogo} width="232" height="70" alt="AECODE — Ingeniería y Construcción Moderna" />
          <div className="program-name">
            <strong>Diplomado IA aplicada a Ingeniería y Construcción</strong>
            <span>Sesión 0 · Recorrido general</span>
          </div>
          <div className="brand-meta" aria-label="Resumen del recorrido">
            <span>100 h</span>
            <span>30 ideas</span>
          </div>
          <div className="header-actions">
            <button className="primary-control" type="button" onClick={() => playerRef.current?.toggle()} aria-pressed={playing}>
              <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>{playing ? "Pausar" : "Iniciar"}
            </button>
            <a className="secondary-control" href="./media/aecode-que-es-la-ia.mp4" download>Descargar video</a>
          </div>
        </nav>

        <section id="recorrido" className="presentation-console" aria-label="Sesión introductoria del diplomado">
          <div className="player-stage">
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
              style={{ width: "100%", aspectRatio: "16 / 9" }}
            />
          </div>

          <div className="console-controls">
            <div className="transport" aria-label="Controles de reproducción">
              <button className="icon-control" type="button" onClick={() => seekToScene(currentSceneIndex - 1)} disabled={currentSceneIndex === 0} aria-label="Slide anterior">←</button>
              <button className="play-control" type="button" onClick={() => playerRef.current?.toggle()} aria-label={playing ? "Pausar" : "Reproducir"}><span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span></button>
              <button className="icon-control" type="button" onClick={() => seekToScene(currentSceneIndex + 1)} disabled={currentSceneIndex === SCENES.length - 1} aria-label="Siguiente slide">→</button>
            </div>

            <div className="now-playing" aria-live="polite">
              <span>{String(currentSceneIndex + 1).padStart(2, "0")} / 30</span>
              <strong>{currentScene.label}</strong>
            </div>

            <label className="timeline">
              <span className="sr-only">Progreso del recorrido</span>
              <input type="range" min="0" max={DURATION_IN_FRAMES - 1} value={currentFrame} onChange={(event) => playerRef.current?.seekTo(Number(event.target.value))} aria-label="Buscar en el recorrido" />
              <span>{formatTime(currentFrame)} / {formatTime(DURATION_IN_FRAMES)}</span>
            </label>

            <button className="fullscreen-control" type="button" onClick={() => playerRef.current?.requestFullscreen()}>Pantalla completa <span aria-hidden="true">↗</span></button>
          </div>
        </section>

        <section className="chapter-section" aria-labelledby="chapter-title">
          <div className="section-heading">
            <div><span className="section-eyebrow">Recorrido</span><h2 id="chapter-title">30 puntos clave</h2></div>
            <p>Usa ← →, espacio o F para avanzar, pausar y entrar en pantalla completa.</p>
          </div>
          <div className="chapter-groups">
            {groupedScenes.map(([section, scenes]) => (
              <div className="chapter-group" key={section}>
                <h3>{section}</h3>
                <nav className="chapters" aria-label={`Slides de ${section}`}>
                  {scenes.map((scene) => {
                    const index = scene.index;
                    return (
                      <button key={scene.id} type="button" className={index === currentSceneIndex ? "is-active" : undefined} onClick={() => seekToScene(index)} aria-current={index === currentSceneIndex ? "step" : undefined} aria-label={`Ir al slide ${index + 1}: ${scene.label}`}>
                        <span>{String(index + 1).padStart(2, "0")}</span><strong>{scene.label}</strong><i aria-hidden="true" />
                      </button>
                    );
                  })}
                </nav>
              </div>
            ))}
          </div>
        </section>

        <section className="sources-section" aria-labelledby="sources-title">
          <div className="section-heading"><div><span className="section-eyebrow">Referencias</span><h2 id="sources-title">Datos y casos</h2></div></div>
          <div className="sources-grid">
            {SOURCES.map(({ source, sourceUrl }) => <a key={sourceUrl} href={sourceUrl} target="_blank" rel="noreferrer">{source}<span aria-hidden="true">↗</span></a>)}
          </div>
        </section>

        <footer className="web-footer"><span>AECODE · Ingeniería y Construcción Moderna</span><span>Aprende · aplica · demuestra</span></footer>
      </main>
    </>
  );
};

createRoot(document.getElementById("root")!).render(<App />);
