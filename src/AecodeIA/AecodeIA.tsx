import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { DURATION_IN_FRAMES, SCENES } from "./data";
import { Glyph } from "./Glyph";
import { fontFamily, gradientText, palette, shadow } from "./theme";

type AecodeIAPresentationProps = {
  assetBasePath?: string;
};

type SceneProps = {
  duration: number;
  index: number;
};

const AssetBaseContext = React.createContext<string | undefined>(undefined);

const usePresentationAsset = (path: string) => {
  const basePath = React.useContext(AssetBaseContext);
  if (!basePath) return staticFile(path);
  return `${basePath.endsWith("/") ? basePath : `${basePath}/`}${path}`;
};

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const ease = Easing.bezier(0.22, 1, 0.36, 1);

const reveal = (frame: number, delay = 0, duration = 24) =>
  interpolate(frame, [delay, delay + duration], [0, 1], {
    ...clamp,
    easing: ease,
  });

const rise = (
  frame: number,
  delay = 0,
  distance = 34,
): React.CSSProperties => {
  const progress = reveal(frame, delay, 26);
  return {
    opacity: progress,
    transform: `translateY(${(1 - progress) * distance}px)`,
  };
};

const scaleIn = (frame: number, delay = 0, from = 0.86) => {
  const progress = reveal(frame, delay, 26);
  return {
    opacity: progress,
    transform: `scale(${from + (1 - from) * progress})`,
  } satisfies React.CSSProperties;
};

const Kicker: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      color: palette.violet,
      fontSize: 24,
      fontWeight: 800,
      letterSpacing: "0.13em",
      textTransform: "uppercase",
    }}
  >
    {children}
  </div>
);

const GradientText: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span
    style={{
      color: "transparent",
      backgroundImage: gradientText,
      backgroundClip: "text",
      WebkitBackgroundClip: "text",
    }}
  >
    {children}
  </span>
);

const MicroPill: React.FC<{
  children: React.ReactNode;
  tone?: "violet" | "blue" | "green" | "navy";
}> = ({ children, tone = "violet" }) => {
  const tones = {
    violet: { bg: "#EEEAFE", color: palette.violet, border: "#D8D1F8" },
    blue: { bg: palette.blueSoft, color: palette.blue, border: "#CAD4FF" },
    green: { bg: palette.mint, color: "#0B7B32", border: "#B9EBC9" },
    navy: { bg: "#E8E9EF", color: palette.text, border: "#D1D4DE" },
  } as const;
  const active = tones[tone];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        minHeight: 42,
        padding: "8px 16px",
        border: `1px solid ${active.border}`,
        borderRadius: 999,
        background: active.bg,
        color: active.color,
        fontSize: 22,
        fontWeight: 750,
        letterSpacing: "0.01em",
      }}
    >
      {children}
    </span>
  );
};

const Background: React.FC<{ frame: number }> = ({ frame }) => {
  const drift = Math.sin(frame / 42) * 18;
  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        background:
          "linear-gradient(135deg, #F8F8FA 0%, #F1F3F8 55%, #EEF3F8 100%)",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.34,
          backgroundImage:
            "linear-gradient(rgba(68,101,238,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(68,101,238,.08) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,.8), transparent 88%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 720,
          height: 720,
          right: -280 + drift,
          top: -330,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(166,167,255,.28), rgba(166,167,255,0) 68%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 620,
          height: 620,
          left: -300 - drift,
          bottom: -350,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(23,177,78,.12), rgba(23,177,78,0) 68%)",
        }}
      />
    </AbsoluteFill>
  );
};

const BrandChrome: React.FC<SceneProps> = ({ duration, index }) => {
  const frame = useCurrentFrame();
  const logo = usePresentationAsset("aecode/logo-white.png");
  const sceneProgress = interpolate(frame, [0, duration - 1], [0, 1], clamp);
  const progress = ((index + sceneProgress) / SCENES.length) * 100;
  return (
    <>
      <div
        style={{
          position: "absolute",
          top: 54,
          left: 76,
          right: 76,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 22,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              height: 58,
              padding: "8px 20px",
              borderRadius: 18,
              background: palette.bgDeep,
              boxShadow: "0 12px 30px rgba(13,15,31,.18)",
            }}
          >
            <Img src={logo} style={{ width: 164, height: "auto" }} />
          </div>
          <span
            style={{
              color: palette.muted,
              fontSize: 21,
              fontWeight: 700,
              letterSpacing: "0.04em",
            }}
          >
            FUNDAMENTOS · IA SIN COMPLICACIONES
          </span>
        </div>
        <span
          style={{
            color: palette.text,
            fontSize: 25,
            fontWeight: 800,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {String(index + 1).padStart(2, "0")}
          <span style={{ color: palette.borderStrong }}> / 10</span>
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 76,
          right: 76,
          bottom: 48,
          height: 4,
          borderRadius: 999,
          overflow: "hidden",
          background: "#D9DCE8",
          zIndex: 20,
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${palette.violet}, ${palette.blue}, ${palette.green})`,
          }}
        />
      </div>
    </>
  );
};

const Scene: React.FC<SceneProps & { children: React.ReactNode }> = ({
  duration,
  index,
  children,
}) => {
  const frame = useCurrentFrame();
  const sceneOpacity = interpolate(
    frame,
    [duration - 14, duration],
    [1, 0],
    clamp,
  );
  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        color: palette.text,
        fontFamily,
      }}
    >
      <Background frame={frame} />
      <BrandChrome duration={duration} index={index} />
      <div
        style={{
          position: "absolute",
          inset: "158px 76px 82px",
          zIndex: 5,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

const PatternOrb: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();
  const orb = spring({ frame: frame - 12, fps, config: { damping: 16, mass: 0.8 } });
  const nodes = [
    [24, 25],
    [50, 16],
    [77, 28],
    [19, 54],
    [51, 49],
    [82, 57],
    [30, 80],
    [62, 78],
  ];
  const lines = [
    [0, 1],
    [1, 2],
    [0, 3],
    [1, 4],
    [2, 5],
    [3, 4],
    [4, 5],
    [3, 6],
    [4, 7],
    [6, 7],
  ];
  return (
    <div
      style={{
        position: "relative",
        width: 600,
        height: 600,
        borderRadius: "50%",
        border: `1px solid ${palette.border}`,
        background:
          "radial-gradient(circle at 42% 38%, #FFFFFF 0%, #F5F6FD 48%, #ECEFFD 100%)",
        boxShadow: shadow,
        transform: `scale(${0.78 + orb * 0.22}) rotate(${Math.sin(frame / 80) * 2}deg)`,
        opacity: orb,
      }}
    >
      <svg
        viewBox="0 0 100 100"
        style={{ position: "absolute", inset: 42, width: 516, height: 516 }}
      >
        {lines.map(([a, b], i) => {
          const lineProgress = reveal(frame, 24 + i * 3, 28);
          return (
            <line
              key={`${a}-${b}`}
              x1={nodes[a][0]}
              y1={nodes[a][1]}
              x2={nodes[b][0]}
              y2={nodes[b][1]}
              stroke={i % 3 === 0 ? palette.green : palette.lavender}
              strokeWidth="0.65"
              strokeDasharray="120"
              strokeDashoffset={120 * (1 - lineProgress)}
              opacity="0.72"
            />
          );
        })}
      </svg>
      {nodes.map(([x, y], i) => {
        const pulse = 1 + Math.sin((frame + i * 11) / 18) * 0.08;
        const delay = 18 + i * 3;
        return (
          <div
            key={`${x}-${y}`}
            style={{
              position: "absolute",
              left: `${x}%`,
              top: `${y}%`,
              width: i === 4 ? 72 : 28,
              height: i === 4 ? 72 : 28,
              marginLeft: i === 4 ? -36 : -14,
              marginTop: i === 4 ? -36 : -14,
              border: `5px solid ${palette.white}`,
              borderRadius: "50%",
              background:
                i === 4
                  ? `linear-gradient(135deg, ${palette.violet}, ${palette.blue})`
                  : i % 3 === 0
                    ? palette.green
                    : palette.blue,
              boxShadow: "0 8px 20px rgba(68,101,238,.22)",
              opacity: reveal(frame, delay, 18),
              transform: `scale(${pulse})`,
            }}
          />
        );
      })}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 54,
          transform: "translateX(-50%)",
          padding: "12px 20px",
          borderRadius: 999,
          background: palette.bgDeep,
          color: palette.white,
          fontSize: 19,
          fontWeight: 800,
          letterSpacing: "0.08em",
        }}
      >
        DETECTAR · COMPARAR · RESPONDER
      </div>
    </div>
  );
};

const CoverScene: React.FC<SceneProps> = (props) => {
  const frame = useCurrentFrame();
  return (
    <Scene {...props}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.12fr 0.88fr",
          alignItems: "center",
          height: "100%",
          gap: 72,
        }}
      >
        <div>
          <div style={rise(frame, 8)}>
            <Kicker>01 · La idea clave</Kicker>
          </div>
          <h1
            style={{
              ...rise(frame, 16, 46),
              maxWidth: 1040,
              margin: "28px 0 30px",
              fontSize: 108,
              fontWeight: 720,
              lineHeight: 0.98,
              letterSpacing: "-0.06em",
            }}
          >
            La IA no piensa
            <br />
            como tú. <GradientText>Aprende patrones.</GradientText>
          </h1>
          <div
            style={{
              ...rise(frame, 34),
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <MicroPill tone="navy">desbloquea tu rostro</MicroPill>
            <MicroPill tone="blue">recomienda una serie</MicroPill>
            <MicroPill tone="green">calcula una ruta</MicroPill>
          </div>
        </div>
        <PatternOrb frame={frame} />
      </div>
    </Scene>
  );
};

const DefinitionScene: React.FC<SceneProps> = (props) => {
  const frame = useCurrentFrame();
  const items = [
    { label: "DATOS", caption: "ejemplos", icon: "data" as const, tone: palette.violet },
    { label: "PATRONES", caption: "relaciones", icon: "pattern" as const, tone: palette.blue },
    { label: "META", caption: "una tarea", icon: "result" as const, tone: palette.green },
  ];
  return (
    <Scene {...props}>
      <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
        <div style={rise(frame, 6)}>
          <Kicker>02 · Qué es</Kicker>
        </div>
        <h2
          style={{
            ...rise(frame, 14),
            margin: "20px 0 0",
            fontSize: 82,
            fontWeight: 720,
            letterSpacing: "-0.055em",
            lineHeight: 1.02,
          }}
        >
          IA = datos + patrones + una meta
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 70px 1fr 70px 1fr 70px 1.1fr",
            alignItems: "center",
            gap: 18,
            marginTop: 74,
          }}
        >
          {items.map((item, i) => (
            <React.Fragment key={item.label}>
              <div
                style={{
                  ...scaleIn(frame, 26 + i * 12),
                  display: "flex",
                  minHeight: 260,
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 20,
                  border: `1px solid ${palette.border}`,
                  borderRadius: 28,
                  background: palette.surface,
                  boxShadow: shadow,
                }}
              >
                <div
                  style={{
                    display: "grid",
                    placeItems: "center",
                    width: 86,
                    height: 86,
                    borderRadius: 24,
                    background: `${item.tone}16`,
                    color: item.tone,
                  }}
                >
                  <Glyph name={item.icon} size={48} />
                </div>
                <strong style={{ fontSize: 32, letterSpacing: "0.04em" }}>
                  {item.label}
                </strong>
                <span style={{ color: palette.muted, fontSize: 24 }}>{item.caption}</span>
              </div>
              <div
                style={{
                  opacity: reveal(frame, 34 + i * 12, 18),
                  color: palette.borderStrong,
                  fontSize: 48,
                  fontWeight: 400,
                  textAlign: "center",
                }}
              >
                +
              </div>
            </React.Fragment>
          ))}
          <div
            style={{
              ...scaleIn(frame, 66),
              display: "flex",
              minHeight: 260,
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 18,
              borderRadius: 30,
              color: palette.white,
              background: `linear-gradient(140deg, ${palette.bgDeep}, #262A50)`,
              boxShadow: "0 28px 70px rgba(13,15,31,.22)",
            }}
          >
            <span style={{ color: palette.lavender, fontSize: 21, fontWeight: 800 }}>
              RESULTADO
            </span>
            <strong style={{ fontSize: 52, letterSpacing: "-0.04em" }}>
              una decisión
            </strong>
            <span style={{ color: "#C7CCE2", fontSize: 22 }}>o una creación</span>
          </div>
        </div>
        <div
          style={{
            ...rise(frame, 82),
            marginTop: "auto",
            color: palette.muted,
            fontSize: 30,
            fontWeight: 650,
          }}
        >
          No magia. <span style={{ color: palette.text }}>Matemática entrenada para una tarea.</span>
        </div>
      </div>
    </Scene>
  );
};

const LearningScene: React.FC<SceneProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cards = Array.from({ length: 12 }, (_, i) => ({
    shape: i % 3 === 0 ? "triangle" : i % 2 === 0 ? "circle" : "square",
    color: i % 3 === 0 ? palette.green : i % 2 === 0 ? palette.blue : palette.violet,
  }));
  const loop = interpolate(frame, [38, 150], [0, 360], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  return (
    <Scene {...props}>
      <div style={rise(frame, 4)}>
        <Kicker>03 · Cómo aprende</Kicker>
      </div>
      <h2
        style={{
          ...rise(frame, 12),
          maxWidth: 1200,
          margin: "20px 0 50px",
          fontSize: 78,
          fontWeight: 720,
          letterSpacing: "-0.052em",
          lineHeight: 1.02,
        }}
      >
        Aprende como un aprendiz: <GradientText>viendo ejemplos.</GradientText>
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: 34,
          height: 500,
        }}
      >
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            border: `1px solid ${palette.border}`,
            borderRadius: 34,
            background: palette.surface,
            boxShadow: shadow,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 26,
              left: 30,
              color: palette.muted,
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: "0.1em",
            }}
          >
            12 EJEMPLOS
          </div>
          <div
            style={{
              position: "absolute",
              left: 42,
              right: 270,
              top: 82,
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 16,
            }}
          >
            {cards.map((card, i) => {
              const drop = spring({
                frame: frame - 20 - i * 3,
                fps,
                config: { damping: 18, mass: 0.65 },
              });
              return (
                <div
                  key={i}
                  style={{
                    display: "grid",
                    placeItems: "center",
                    height: 106,
                    border: `1px solid ${palette.border}`,
                    borderRadius: 22,
                    background: palette.surfaceRaised,
                    opacity: drop,
                    transform: `translateY(${(1 - drop) * -30}px) scale(${0.8 + drop * 0.2})`,
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: card.shape === "circle" ? "50%" : card.shape === "square" ? 10 : 4,
                      background: card.color,
                      clipPath:
                        card.shape === "triangle"
                          ? "polygon(50% 0%, 0% 100%, 100% 100%)"
                          : undefined,
                    }}
                  />
                </div>
              );
            })}
          </div>
          <div
            style={{
              position: "absolute",
              right: 44,
              top: 128,
              width: 180,
              height: 180,
              display: "grid",
              placeItems: "center",
              borderRadius: "50%",
              color: palette.white,
              background: `linear-gradient(145deg, ${palette.violet}, ${palette.blue})`,
              boxShadow: "0 20px 50px rgba(74,58,193,.28)",
              transform: `rotate(${loop}deg) scale(${0.86 + reveal(frame, 42) * 0.14})`,
            }}
          >
            <div style={{ transform: `rotate(${-loop}deg)`, textAlign: "center" }}>
              <Glyph name="model" size={58} />
              <div style={{ marginTop: 6, fontSize: 21, fontWeight: 800 }}>MODELO</div>
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              right: 74,
              bottom: 72,
              color: palette.green,
              fontSize: 26,
              fontWeight: 800,
              opacity: reveal(frame, 84),
            }}
          >
            patrón aprendido ✓
          </div>
        </div>
        <div style={{ display: "grid", gap: 14 }}>
          {["Mira ejemplos", "Compara su respuesta", "Ajusta el error", "Lo intenta otra vez"].map(
            (label, i) => (
              <div
                key={label}
                style={{
                  ...rise(frame, 28 + i * 12, 24),
                  display: "grid",
                  gridTemplateColumns: "64px 1fr",
                  alignItems: "center",
                  minHeight: 108,
                  padding: "0 28px",
                  border: `1px solid ${i === 3 ? "#B9EBC9" : palette.border}`,
                  borderRadius: 24,
                  background: i === 3 ? palette.mint : palette.surface,
                }}
              >
                <span
                  style={{
                    color: i === 3 ? palette.green : palette.violet,
                    fontSize: 28,
                    fontWeight: 850,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  0{i + 1}
                </span>
                <strong style={{ fontSize: 28 }}>{label}</strong>
              </div>
            ),
          )}
        </div>
      </div>
    </Scene>
  );
};

const TaxonomyScene: React.FC<SceneProps> = (props) => {
  const frame = useCurrentFrame();
  const rings = [
    { label: "IA", size: 560, color: palette.text, delay: 18 },
    { label: "ML", size: 430, color: palette.violet, delay: 34 },
    { label: "DL", size: 300, color: palette.blue, delay: 50 },
    { label: "GenAI", size: 170, color: palette.green, delay: 66 },
  ];
  const definitions = [
    ["IA", "el campo completo"],
    ["ML", "aprende de datos"],
    ["DL", "usa redes profundas"],
    ["GenAI", "crea contenido nuevo"],
  ];
  return (
    <Scene {...props}>
      <div style={rise(frame, 4)}>
        <Kicker>04 · El mapa</Kicker>
      </div>
      <h2
        style={{
          ...rise(frame, 12),
          margin: "20px 0 0",
          fontSize: 78,
          fontWeight: 720,
          letterSpacing: "-0.052em",
        }}
      >
        Son capas, <GradientText>no sinónimos.</GradientText>
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "0.98fr 1.02fr",
          alignItems: "center",
          gap: 80,
          height: 580,
          marginTop: 24,
        }}
      >
        <div style={{ position: "relative", width: 620, height: 580, margin: "0 auto" }}>
          {rings.map((ring, i) => {
            const progress = reveal(frame, ring.delay, 24);
            return (
              <div
                key={ring.label}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: ring.size,
                  height: ring.size,
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "center",
                  paddingTop: 24,
                  border: `3px solid ${ring.color}`,
                  borderRadius: "50%",
                  color: ring.color,
                  background: i === 3 ? palette.mint : `${ring.color}08`,
                  fontSize: i === 3 ? 26 : 24,
                  fontWeight: 850,
                  opacity: progress,
                  transform: `translate(-50%, -50%) scale(${0.78 + progress * 0.22})`,
                  boxShadow: i === 3 ? "0 16px 44px rgba(23,177,78,.16)" : undefined,
                }}
              >
                {ring.label}
              </div>
            );
          })}
        </div>
        <div style={{ display: "grid", gap: 16 }}>
          {definitions.map(([label, text], i) => (
            <div
              key={label}
              style={{
                ...rise(frame, 26 + i * 14),
                display: "grid",
                gridTemplateColumns: "140px 1fr",
                alignItems: "center",
                minHeight: 102,
                padding: "0 28px",
                border: `1px solid ${palette.border}`,
                borderRadius: 22,
                background: palette.surface,
                boxShadow: i === 3 ? "0 16px 42px rgba(23,177,78,.1)" : undefined,
              }}
            >
              <strong
                style={{
                  color: [palette.text, palette.violet, palette.blue, palette.green][i],
                  fontSize: 32,
                }}
              >
                {label}
              </strong>
              <span style={{ color: palette.muted, fontSize: 28 }}>{text}</span>
            </div>
          ))}
          <div
            style={{
              ...rise(frame, 92),
              paddingLeft: 8,
              color: palette.muted,
              fontSize: 24,
              fontWeight: 650,
            }}
          >
            Toda GenAI es IA. No toda IA genera contenido.
          </div>
        </div>
      </div>
    </Scene>
  );
};

const PredictiveScene: React.FC<SceneProps> = (props) => {
  const frame = useCurrentFrame();
  const line = reveal(frame, 44, 54);
  const canvas = reveal(frame, 58, 36);
  return (
    <Scene {...props}>
      <div style={rise(frame, 4)}>
        <Kicker>05 · Dos trabajos distintos</Kicker>
      </div>
      <h2
        style={{
          ...rise(frame, 12),
          margin: "20px 0 44px",
          fontSize: 78,
          fontWeight: 720,
          letterSpacing: "-0.052em",
        }}
      >
        Una anticipa. <GradientText>La otra crea.</GradientText>
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
        <div
          style={{
            ...scaleIn(frame, 24),
            minHeight: 530,
            padding: 42,
            border: `1px solid #CAD4FF`,
            borderRadius: 34,
            background: `linear-gradient(145deg, ${palette.surface}, ${palette.blueSoft})`,
            boxShadow: shadow,
          }}
        >
          <MicroPill tone="blue">IA predictiva</MicroPill>
          <div style={{ marginTop: 22, fontSize: 60, fontWeight: 760, letterSpacing: "-0.045em" }}>
            ¿Qué puede pasar?
          </div>
          <svg viewBox="0 0 640 210" style={{ width: "100%", marginTop: 30 }}>
            <path d="M20 180H620M20 20V180" stroke="#C7CEE7" strokeWidth="3" />
            <path
              d="M20 160 C120 158 110 118 200 128 C285 138 310 72 394 92 C480 113 500 52 620 38"
              fill="none"
              stroke={palette.blue}
              strokeWidth="10"
              strokeLinecap="round"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset={1 - line}
            />
            <circle cx="620" cy="38" r={14 * line} fill={palette.green} />
          </svg>
          <div style={{ display: "flex", gap: 10 }}>
            <MicroPill tone="navy">riesgo</MicroPill>
            <MicroPill tone="navy">demanda</MicroPill>
            <MicroPill tone="navy">fallas</MicroPill>
          </div>
        </div>
        <div
          style={{
            ...scaleIn(frame, 34),
            minHeight: 530,
            padding: 42,
            border: `1px solid #D8D1F8`,
            borderRadius: 34,
            background: "linear-gradient(145deg, #FFFFFF, #F1EDFF)",
            boxShadow: shadow,
          }}
        >
          <MicroPill tone="violet">IA generativa</MicroPill>
          <div style={{ marginTop: 22, fontSize: 60, fontWeight: 760, letterSpacing: "-0.045em" }}>
            ¿Qué podemos crear?
          </div>
          <div
            style={{
              position: "relative",
              height: 230,
              marginTop: 24,
              overflow: "hidden",
              border: `1px solid ${palette.border}`,
              borderRadius: 24,
              background: palette.white,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 42,
                bottom: 34,
                width: 176,
                height: 132,
                borderRadius: 18,
                background: `linear-gradient(145deg, ${palette.violet}, ${palette.blue})`,
                opacity: canvas,
                transform: `translateY(${(1 - canvas) * 70}px) rotate(-5deg)`,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 245,
                top: 46,
                width: 164,
                height: 164,
                borderRadius: "50%",
                background: palette.mint,
                opacity: reveal(frame, 72),
                transform: `scale(${0.7 + reveal(frame, 72) * 0.3})`,
              }}
            />
            <div
              style={{
                position: "absolute",
                right: 42,
                top: 36,
                color: palette.violet,
                opacity: reveal(frame, 86),
              }}
            >
              <Glyph name="generate" size={108} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
            <MicroPill tone="navy">texto</MicroPill>
            <MicroPill tone="navy">imagen</MicroPill>
            <MicroPill tone="navy">código</MicroPill>
          </div>
        </div>
      </div>
    </Scene>
  );
};

const LlmScene: React.FC<SceneProps> = (props) => {
  const frame = useCurrentFrame();
  const tokens = ["La", "IA", "aprende", "con", "muchos", "datos"];
  return (
    <Scene {...props}>
      <div style={rise(frame, 4)}>
        <Kicker>06 · Cómo habla un LLM</Kicker>
      </div>
      <h2
        style={{
          ...rise(frame, 12),
          maxWidth: 1350,
          margin: "20px 0 20px",
          fontSize: 78,
          fontWeight: 720,
          letterSpacing: "-0.052em",
          lineHeight: 1.04,
        }}
      >
        Completa el siguiente fragmento, <GradientText>uno a la vez.</GradientText>
      </h2>
      <p
        style={{
          ...rise(frame, 22),
          margin: 0,
          color: palette.muted,
          fontSize: 30,
          fontWeight: 600,
        }}
      >
        Como el autocompletado del teléfono, pero a una escala enorme.
      </p>
      <div
        style={{
          marginTop: 70,
          padding: "54px 48px 44px",
          border: `1px solid ${palette.border}`,
          borderRadius: 34,
          background: palette.surface,
          boxShadow: shadow,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {tokens.map((token, i) => {
            const progress = reveal(frame, 28 + i * 14, 18);
            const isLast = i === tokens.length - 1;
            return (
              <React.Fragment key={token}>
                <div
                  style={{
                    minWidth: token.length > 6 ? 212 : 128,
                    padding: "24px 28px",
                    border: `2px solid ${isLast ? palette.green : palette.border}`,
                    borderRadius: 22,
                    background: isLast ? palette.mint : palette.surfaceRaised,
                    color: isLast ? "#0B7B32" : palette.text,
                    fontSize: 34,
                    fontWeight: 800,
                    textAlign: "center",
                    opacity: progress,
                    transform: `translateX(${(1 - progress) * 34}px) scale(${0.86 + progress * 0.14})`,
                  }}
                >
                  {token}
                </div>
                {i < tokens.length - 1 ? (
                  <div
                    style={{
                      width: 24,
                      height: 3,
                      borderRadius: 999,
                      background: palette.borderStrong,
                      opacity: reveal(frame, 38 + i * 14),
                    }}
                  />
                ) : null}
              </React.Fragment>
            );
          })}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            alignItems: "center",
            gap: 24,
            marginTop: 46,
            paddingTop: 30,
            borderTop: `1px solid ${palette.border}`,
          }}
        >
          <div style={{ color: palette.muted, fontSize: 26 }}>
            Elige la continuación <strong style={{ color: palette.text }}>más probable según el contexto.</strong>
          </div>
          <MicroPill tone="violet">token ≠ siempre una palabra</MicroPill>
        </div>
      </div>
      <div
        style={{
          ...rise(frame, 120),
          marginTop: 26,
          color: palette.muted,
          fontSize: 24,
          textAlign: "right",
        }}
      >
        Fluidez no significa comprensión humana.
      </div>
    </Scene>
  );
};

const CapabilitiesScene: React.FC<SceneProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const capabilities = [
    { label: "VER", icon: "vision" as const, x: 14, y: 20, tone: palette.blue },
    { label: "OÍR", icon: "listen" as const, x: 14, y: 68, tone: palette.violet },
    { label: "LEER", icon: "read" as const, x: 72, y: 16, tone: palette.violet },
    { label: "CREAR", icon: "generate" as const, x: 78, y: 50, tone: palette.green },
    { label: "ACTUAR", icon: "act" as const, x: 69, y: 80, tone: palette.blue },
  ];
  return (
    <Scene {...props}>
      <div style={rise(frame, 4)}>
        <Kicker>07 · Qué puede hacer</Kicker>
      </div>
      <h2
        style={{
          ...rise(frame, 12),
          margin: "20px 0 6px",
          fontSize: 78,
          fontWeight: 720,
          letterSpacing: "-0.052em",
        }}
      >
        Cinco capacidades. <GradientText>Una sola pregunta: ¿para qué?</GradientText>
      </h2>
      <div style={{ position: "relative", height: 570, marginTop: 18 }}>
        <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          {capabilities.map((item, i) => {
            const p = reveal(frame, 28 + i * 10, 30);
            return (
              <line
                key={item.label}
                x1="50"
                y1="50"
                x2={item.x + 5}
                y2={item.y + 5}
                stroke={item.tone}
                strokeWidth="0.32"
                strokeDasharray="100"
                strokeDashoffset={100 * (1 - p)}
                opacity="0.55"
              />
            );
          })}
        </svg>
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 210,
            height: 210,
            display: "grid",
            placeItems: "center",
            border: "10px solid #FFFFFF",
            borderRadius: "50%",
            color: palette.white,
            background: `linear-gradient(145deg, ${palette.violet}, ${palette.blue})`,
            boxShadow: "0 28px 70px rgba(74,58,193,.3)",
            transform: `translate(-50%, -50%) scale(${0.78 + spring({ frame: frame - 18, fps, config: { damping: 16 } }) * 0.22})`,
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 70, fontWeight: 850, letterSpacing: "-0.06em" }}>IA</div>
            <div style={{ color: "#D9DCFF", fontSize: 18, fontWeight: 750 }}>MULTIMODAL</div>
          </div>
        </div>
        {capabilities.map((item, i) => {
          const pop = spring({
            frame: frame - 28 - i * 10,
            fps,
            config: { damping: 16, mass: 0.72 },
          });
          return (
            <div
              key={item.label}
              style={{
                position: "absolute",
                left: `${item.x}%`,
                top: `${item.y}%`,
                width: 210,
                minHeight: 112,
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "18px 22px",
                border: `1px solid ${palette.border}`,
                borderRadius: 24,
                background: palette.surface,
                boxShadow: "0 18px 50px rgba(32,34,49,.09)",
                opacity: pop,
                transform: `translate(-50%, -50%) scale(${0.78 + pop * 0.22})`,
              }}
            >
              <div
                style={{
                  display: "grid",
                  placeItems: "center",
                  width: 58,
                  height: 58,
                  flex: "0 0 auto",
                  borderRadius: 17,
                  color: item.tone,
                  background: `${item.tone}14`,
                }}
              >
                <Glyph name={item.icon} size={34} />
              </div>
              <strong style={{ fontSize: 25, letterSpacing: "0.06em" }}>{item.label}</strong>
            </div>
          );
        })}
        <div
          style={{
            ...rise(frame, 105),
            position: "absolute",
            left: "50%",
            bottom: 0,
            transform: "translateX(-50%)",
            display: "flex",
            gap: 14,
            alignItems: "center",
            minWidth: 780,
            justifyContent: "center",
          }}
        >
          <MicroPill tone="navy">En AEC</MicroPill>
          <span style={{ color: palette.muted, fontSize: 25, fontWeight: 650 }}>
            planos · avance de obra · reportes · coordinación
          </span>
        </div>
      </div>
    </Scene>
  );
};

const AlphaGoScene: React.FC<SceneProps> = (props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stone = spring({ frame: frame - 56, fps, config: { damping: 14, mass: 0.7 } });
  const boardLines = Array.from({ length: 13 }, (_, i) => 28 + i * 32);
  return (
    <Scene {...props}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "0.92fr 1.08fr",
          alignItems: "center",
          gap: 76,
          height: "100%",
        }}
      >
        <div>
          <div style={rise(frame, 4)}>
            <Kicker>08 · Una anécdota real</Kicker>
          </div>
          <h2
            style={{
              ...rise(frame, 12),
              margin: "22px 0 8px",
              fontSize: 118,
              fontWeight: 780,
              letterSpacing: "-0.065em",
              lineHeight: 0.92,
            }}
          >
            La jugada <GradientText>37</GradientText>
          </h2>
          <p
            style={{
              ...rise(frame, 22),
              maxWidth: 720,
              margin: "30px 0 38px",
              color: palette.text,
              fontSize: 36,
              fontWeight: 650,
              lineHeight: 1.3,
            }}
          >
            En 2016, AlphaGo hizo una jugada tan extraña que los expertos pensaron que era un error.
          </p>
          <div style={{ ...rise(frame, 84), display: "flex", gap: 14, flexWrap: "wrap" }}>
            <MicroPill tone="blue">200 M+ espectadores</MicroPill>
            <MicroPill tone="violet">10¹⁷⁰ posiciones posibles</MicroPill>
          </div>
          <p
            style={{
              ...rise(frame, 112),
              margin: "30px 0 0",
              color: palette.muted,
              fontSize: 22,
              lineHeight: 1.45,
            }}
          >
            La jugada fue decisiva. No era conciencia: era una estrategia nueva encontrada con redes, búsqueda y aprendizaje por refuerzo.
          </p>
          <div
            style={{
              ...rise(frame, 142),
              marginTop: 24,
              color: palette.muted,
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            FUENTE · GOOGLE DEEPMIND · ALPHAGO AT 10
          </div>
        </div>
        <div
          style={{
            ...scaleIn(frame, 20),
            position: "relative",
            width: 610,
            height: 610,
            margin: "0 auto",
            border: `1px solid ${palette.border}`,
            borderRadius: 38,
            background: "linear-gradient(145deg, #FFFFFF, #EFF1F7)",
            boxShadow: shadow,
          }}
        >
          <svg viewBox="0 0 472 472" style={{ position: "absolute", inset: 69, width: 472, height: 472 }}>
            {boardLines.map((v) => (
              <React.Fragment key={v}>
                <line x1="28" y1={v} x2="412" y2={v} stroke="#B9BED0" strokeWidth="2" />
                <line x1={v} y1="28" x2={v} y2="412" stroke="#B9BED0" strokeWidth="2" />
              </React.Fragment>
            ))}
            {[88, 150, 214, 310, 342].map((x, i) => (
              <circle key={`${x}-${i}`} cx={x} cy={[118, 246, 310, 150, 342][i]} r="16" fill={i % 2 ? "#FFFFFF" : palette.text} stroke="#959BAF" strokeWidth="2" />
            ))}
            <circle
              cx="278"
              cy="214"
              r={23 * stone}
              fill={palette.green}
              stroke="#FFFFFF"
              strokeWidth="6"
              style={{ filter: "drop-shadow(0 10px 14px rgba(23,177,78,.35))" }}
            />
            <circle
              cx="278"
              cy="214"
              r={23 + reveal(frame, 68, 42) * 46}
              fill="none"
              stroke={palette.green}
              strokeWidth="4"
              opacity={1 - reveal(frame, 68, 42)}
            />
          </svg>
          <div
            style={{
              position: "absolute",
              right: 42,
              top: 38,
              width: 92,
              height: 92,
              display: "grid",
              placeItems: "center",
              borderRadius: "50%",
              color: palette.white,
              background: palette.bgDeep,
              fontSize: 34,
              fontWeight: 850,
              opacity: reveal(frame, 68),
            }}
          >
            37
          </div>
          <div
            style={{
              position: "absolute",
              left: 42,
              bottom: 34,
              color: palette.muted,
              fontSize: 20,
              fontWeight: 750,
            }}
          >
            ALPHAGO × LEE SEDOL · PARTIDA 2
          </div>
        </div>
      </div>
    </Scene>
  );
};

const RisksScene: React.FC<SceneProps> = (props) => {
  const frame = useCurrentFrame();
  const risks = [
    { title: "INVENTA", text: "datos falsos plausibles", icon: "warning" as const, tone: palette.danger },
    { title: "SESGA", text: "según sus ejemplos", icon: "pattern" as const, tone: palette.violet },
    { title: "EXPONE", text: "si compartes secretos", icon: "shield" as const, tone: palette.blue },
  ];
  const actions = ["PIDE", "VERIFICA", "DECIDE"];
  return (
    <Scene {...props}>
      <div style={rise(frame, 4)}>
        <Kicker>09 · Usarla con criterio</Kicker>
      </div>
      <h2
        style={{
          ...rise(frame, 12),
          margin: "20px 0 42px",
          fontSize: 78,
          fontWeight: 720,
          letterSpacing: "-0.052em",
        }}
      >
        Suena segura. <GradientText>Puede estar equivocada.</GradientText>
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }}>
        {risks.map((risk, i) => (
          <div
            key={risk.title}
            style={{
              ...rise(frame, 24 + i * 12),
              minHeight: 250,
              padding: 34,
              border: `1px solid ${i === 0 ? "#F2C8C4" : palette.border}`,
              borderRadius: 30,
              background: i === 0 ? palette.dangerSoft : palette.surface,
              boxShadow: "0 18px 48px rgba(32,34,49,.08)",
            }}
          >
            <div
              style={{
                display: "grid",
                placeItems: "center",
                width: 68,
                height: 68,
                borderRadius: 20,
                color: risk.tone,
                background: `${risk.tone}14`,
              }}
            >
              <Glyph name={risk.icon} size={38} />
            </div>
            <div style={{ marginTop: 28, color: risk.tone, fontSize: 26, fontWeight: 850, letterSpacing: "0.08em" }}>
              {risk.title}
            </div>
            <div style={{ marginTop: 8, color: palette.text, fontSize: 32, fontWeight: 700 }}>
              {risk.text}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          ...rise(frame, 72),
          display: "grid",
          gridTemplateColumns: "260px 1fr",
          alignItems: "center",
          gap: 34,
          marginTop: 28,
          padding: "30px 38px",
          borderRadius: 28,
          color: palette.white,
          background: palette.bgDeep,
          boxShadow: "0 24px 60px rgba(13,15,31,.22)",
        }}
      >
        <div>
          <div style={{ color: palette.lavender, fontSize: 20, fontWeight: 800, letterSpacing: "0.1em" }}>
            REGLA SIMPLE
          </div>
          <div style={{ marginTop: 8, fontSize: 32, fontWeight: 800 }}>Humano al mando</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 42px 1fr 42px 1fr", alignItems: "center", gap: 12 }}>
          {actions.map((action, i) => (
            <React.Fragment key={action}>
              <div
                style={{
                  padding: "18px 20px",
                  border: "1px solid rgba(166,167,255,.34)",
                  borderRadius: 18,
                  background: i === 1 ? "rgba(23,177,78,.16)" : "rgba(255,255,255,.06)",
                  color: i === 1 ? "#9AF1B8" : palette.white,
                  fontSize: 24,
                  fontWeight: 850,
                  letterSpacing: "0.08em",
                  textAlign: "center",
                  opacity: reveal(frame, 88 + i * 14),
                }}
              >
                {action}
              </div>
              {i < actions.length - 1 ? (
                <div style={{ color: palette.lavender, fontSize: 32, textAlign: "center", opacity: reveal(frame, 98 + i * 14) }}>→</div>
              ) : null}
            </React.Fragment>
          ))}
        </div>
      </div>
    </Scene>
  );
};

const CloseScene: React.FC<SceneProps> = (props) => {
  const frame = useCurrentFrame();
  const logo = usePresentationAsset("aecode/logo-white.png");
  const iso = usePresentationAsset("aecode/isotipo.png");
  return (
    <Scene {...props}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.15fr 0.85fr",
          gap: 48,
          alignItems: "stretch",
          height: "100%",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={rise(frame, 4)}>
            <Kicker>10 · La decisión</Kicker>
          </div>
          <h2
            style={{
              ...rise(frame, 14),
              margin: "28px 0 30px",
              fontSize: 100,
              fontWeight: 740,
              letterSpacing: "-0.062em",
              lineHeight: 0.98,
            }}
          >
            La IA amplifica.
            <br />
            <GradientText>Tu criterio dirige.</GradientText>
          </h2>
          <p
            style={{
              ...rise(frame, 30),
              maxWidth: 860,
              margin: 0,
              color: palette.muted,
              fontSize: 34,
              fontWeight: 600,
              lineHeight: 1.35,
            }}
          >
            Empieza con una tarea real, no con una herramienta.
          </p>
          <div
            style={{
              ...rise(frame, 48),
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginTop: 48,
            }}
          >
            <MicroPill tone="violet">ENTENDER</MicroPill>
            <span style={{ color: palette.borderStrong, fontSize: 30 }}>→</span>
            <MicroPill tone="blue">PRACTICAR</MicroPill>
            <span style={{ color: palette.borderStrong, fontSize: 30 }}>→</span>
            <MicroPill tone="green">VERIFICAR</MicroPill>
          </div>
        </div>
        <div
          style={{
            ...scaleIn(frame, 22),
            position: "relative",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 46,
            borderRadius: 38,
            color: palette.white,
            background: `linear-gradient(150deg, ${palette.bgDeep}, #242A5C)`,
            boxShadow: "0 34px 90px rgba(13,15,31,.28)",
          }}
        >
          <Img
            src={iso}
            style={{
              position: "absolute",
              width: 520,
              height: 520,
              right: -140,
              top: -100,
              opacity: 0.16,
              transform: `rotate(${Math.sin(frame / 70) * 4}deg)`,
            }}
          />
          <div style={{ position: "relative", zIndex: 2 }}>
            <div style={{ color: palette.lavender, fontSize: 21, fontWeight: 800, letterSpacing: "0.11em" }}>
              SIGUIENTE PASO
            </div>
            <div style={{ maxWidth: 520, marginTop: 20, fontSize: 48, fontWeight: 760, lineHeight: 1.08, letterSpacing: "-0.04em" }}>
              Elige una tarea de hoy y pruébala con IA.
            </div>
          </div>
          <div style={{ position: "relative", zIndex: 2 }}>
            <div style={{ height: 1, marginBottom: 30, background: "rgba(166,167,255,.26)" }} />
            <Img src={logo} style={{ width: 250, height: "auto" }} />
            <div style={{ marginTop: 12, color: "#BEC5DF", fontSize: 20 }}>Aprende · aplica · demuestra</div>
          </div>
        </div>
      </div>
    </Scene>
  );
};

const sceneComponents: Array<React.FC<SceneProps>> = [
  CoverScene,
  DefinitionScene,
  LearningScene,
  TaxonomyScene,
  PredictiveScene,
  LlmScene,
  CapabilitiesScene,
  AlphaGoScene,
  RisksScene,
  CloseScene,
];

export const AecodeIAPresentation: React.FC<AecodeIAPresentationProps> = ({
  assetBasePath,
}) => (
  <AssetBaseContext.Provider value={assetBasePath}>
    <AbsoluteFill style={{ background: palette.bg, fontFamily }}>
      {SCENES.map((scene, index) => {
        const Component = sceneComponents[index];
        return (
          <Sequence
            key={scene.id}
            from={scene.start}
            durationInFrames={scene.duration}
            name={scene.label}
            premountFor={20}
          >
            <Component duration={scene.duration} index={index} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  </AssetBaseContext.Provider>
);

export const AECODE_PRESENTATION_DURATION = DURATION_IN_FRAMES;
