import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Player, type PlayerRef } from "@remotion/player";
import { AecodeIAPresentation } from "./AecodeIA/AecodeIA";
import aecodeLogo from "./assets/aecode-logo-white.png";
import {
  DURATION_IN_FRAMES,
  FPS,
  HEIGHT,
  SCENES,
  WIDTH,
} from "./AecodeIA/data";
import "./index.css";
import "./web.css";

const App: React.FC = () => {
  const playerRef = useRef<PlayerRef>(null);
  const [playing, setPlaying] = useState(false);
  const assetBasePath = new URL(".", window.location.href).pathname;

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    player.addEventListener("play", onPlay);
    player.addEventListener("pause", onPause);
    return () => {
      player.removeEventListener("play", onPlay);
      player.removeEventListener("pause", onPause);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.matches("input, textarea, button, a")) return;
      const player = playerRef.current;
      if (!player) return;
      if (event.code === "Space") {
        event.preventDefault();
        player.toggle();
      }
      if (event.code === "ArrowRight") {
        player.seekTo(
          Math.min(DURATION_IN_FRAMES - 1, player.getCurrentFrame() + FPS * 5),
        );
      }
      if (event.code === "ArrowLeft") {
        player.seekTo(Math.max(0, player.getCurrentFrame() - FPS * 5));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <a className="skip-link" href="#presentacion">
        Ir a la presentación
      </a>
      <main className="web-shell">
        <nav className="brand-nav" aria-label="Identidad de la presentación">
          {/* The shell is outside Remotion's video context; native img is correct here. */}
          {/* eslint-disable-next-line @remotion/warn-native-media-tag */}
          <img
            className="brand-logo"
            src={aecodeLogo}
            width="232"
            height="70"
            alt="AECODE — Ingeniería y Construcción Moderna"
          />
          <div className="brand-meta">
            <span>Fundamentos</span>
            <span>IA aplicada</span>
            <span className="verified-pill">Experiencia AECODE</span>
          </div>
        </nav>

        <header className="web-header">
          <div>
            <div className="web-kicker">
              Presentación programática · Remotion
            </div>
            <h1>
              ¿Qué es la <span>Inteligencia Artificial?</span>
            </h1>
            <p>
              Un recorrido visual de 78 segundos para comprender sus
              fundamentos, aplicaciones en el sector AEC y el criterio humano
              que exige.
            </p>
          </div>
          <div className="header-actions" aria-label="Acciones principales">
            <button
              className="primary-control"
              type="button"
              onClick={() => playerRef.current?.toggle()}
              aria-pressed={playing}
              aria-label={
                playing ? "Pausar presentación" : "Reproducir presentación"
              }
            >
              <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
              {playing ? "Pausar" : "Reproducir"}
            </button>
            <a
              className="secondary-control"
              href="./media/aecode-que-es-la-ia.mp4"
              download
            >
              Descargar MP4
            </a>
          </div>
        </header>

        <section
          id="presentacion"
          className="player-stage"
          aria-label="Video de la presentación"
        >
          <Player
            ref={playerRef}
            component={AecodeIAPresentation}
            durationInFrames={DURATION_IN_FRAMES}
            compositionWidth={WIDTH}
            compositionHeight={HEIGHT}
            fps={FPS}
            controls
            autoPlay={false}
            loop={false}
            inputProps={{ assetBasePath }}
            acknowledgeRemotionLicense
            style={{ width: "100%", aspectRatio: "16 / 9" }}
          />
        </section>

        <section className="chapter-section" aria-labelledby="chapter-title">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">Ruta de aprendizaje</span>
              <h2 id="chapter-title">Explora por capítulos</h2>
            </div>
            <p>Selecciona una idea y la presentación saltará a ese momento.</p>
          </div>
          <nav className="chapters" aria-label="Capítulos de la presentación">
            {SCENES.map((scene) => (
              <button
                key={scene.id}
                type="button"
                onClick={() =>
                  playerRef.current?.seekTo(
                    scene.start + Math.min(30, scene.duration - 1),
                  )
                }
                aria-label={`Ir al capítulo ${scene.index + 1}: ${scene.label}`}
              >
                <span>{String(scene.index + 1).padStart(2, "0")}</span>
                {scene.label}
              </button>
            ))}
          </nav>
        </section>

        <footer className="web-footer">
          <span>Espacio: reproduce/pausa · Flechas: ±5 segundos</span>
          <span>Aprende · aplica · demuestra</span>
          <span>Fuente: AP Knowledge OS · AECODE</span>
        </footer>
      </main>
    </>
  );
};

createRoot(document.getElementById("root")!).render(<App />);
