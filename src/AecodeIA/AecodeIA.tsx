import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { DURATION_IN_FRAMES, SCENES, VAULT_SOURCES } from "./data";
import { Glyph } from "./Glyph";
import { fontFamily, gradientText, palette, shadow } from "./theme";

type AecodeIAPresentationProps = {
  assetBasePath?: string;
};

const AssetBaseContext = React.createContext<string | undefined>(undefined);

const usePresentationAsset = (path: string) => {
  const assetBasePath = React.useContext(AssetBaseContext);
  if (!assetBasePath) return staticFile(path);
  return `${assetBasePath.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
};

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const reveal = (frame: number, delay = 0, duration = 24) =>
  interpolate(frame, [delay, delay + duration], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.23, 1, 0.32, 1),
  });

const Kicker: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      color: palette.green,
      fontSize: 22,
      fontWeight: 700,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
    }}
  >
    {children}
  </div>
);

const GradientText: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <span
    style={{
      backgroundImage: gradientText,
      backgroundClip: "text",
      color: "transparent",
    }}
  >
    {children}
  </span>
);

const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, DURATION_IN_FRAMES], [-90, 120]);
  return (
    <AbsoluteFill
      style={{ backgroundColor: palette.bgDeep, overflow: "hidden" }}
    >
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${palette.border} 1px, transparent 1px), linear-gradient(90deg, ${palette.border} 1px, transparent 1px)`,
          backgroundSize: "72px 72px",
          opacity: 0.12,
          translate: `${drift}px 0px`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          left: -280 + drift * 0.3,
          top: -420,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${palette.violet}44 0%, transparent 68%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 840,
          height: 840,
          right: -340 - drift * 0.2,
          bottom: -380,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${palette.green}2e 0%, transparent 67%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 42%, transparent 0%, ${palette.bgDeep}bb 76%)`,
        }}
      />
    </AbsoluteFill>
  );
};

const BrandChrome: React.FC = () => {
  const frame = useCurrentFrame();
  const logoSource = usePresentationAsset("aecode/logo-white.png");
  const current =
    [...SCENES].reverse().find((scene) => frame >= scene.start) ?? SCENES[0];
  const progress = interpolate(
    frame,
    [0, DURATION_IN_FRAMES - 1],
    [0, 100],
    clamp,
  );
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 76,
          right: 76,
          top: 48,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 20,
        }}
      >
        <Img src={logoSource} style={{ width: 230, height: "auto" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ color: palette.muted, fontSize: 18 }}>
            Fundamentos · IA aplicada
          </span>
          <span
            style={{
              border: `1px solid ${palette.border}`,
              borderRadius: 999,
              padding: "10px 16px",
              color: palette.text,
              fontSize: 17,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {String(current.index + 1).padStart(2, "0")} /{" "}
            {String(SCENES.length).padStart(2, "0")}
          </span>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 76,
          right: 76,
          bottom: 42,
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 12,
          }}
        >
          <span style={{ color: palette.muted, fontSize: 16 }}>
            {current.label}
          </span>
          <span style={{ color: palette.muted, fontSize: 16 }}>
            Aprende · aplica · demuestra
          </span>
        </div>
        <div
          style={{
            height: 3,
            background: palette.border,
            borderRadius: 999,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              background: gradientText,
              borderRadius: 999,
            }}
          />
        </div>
      </div>
    </>
  );
};

const Scene: React.FC<{ duration: number; children: React.ReactNode }> = ({
  duration,
  children,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 18, duration - 18, duration],
    [0, 1, 1, 0],
    clamp,
  );
  const scale = interpolate(frame, [0, duration], [1.018, 1], clamp);
  return (
    <AbsoluteFill
      style={{
        opacity,
        scale,
        padding: "142px 98px 112px",
        color: palette.text,
        fontFamily,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const OrbitalCore: React.FC<{ frame: number }> = ({ frame }) => {
  const draw = reveal(frame, 8, 55);
  const rotate = interpolate(frame, [0, 180], [-12, 18]);
  const pulse = 0.96 + Math.sin(frame / 17) * 0.025;
  const nodes = [
    { x: 300, y: 62, color: palette.lavender },
    { x: 518, y: 210, color: palette.blue },
    { x: 468, y: 470, color: palette.green },
    { x: 150, y: 470, color: palette.violet },
    { x: 80, y: 215, color: palette.mint },
  ];
  return (
    <div
      style={{
        width: 600,
        height: 560,
        position: "relative",
        scale: pulse,
        rotate: `${rotate}deg`,
      }}
    >
      <svg viewBox="0 0 600 560" width="600" height="560">
        <defs>
          <linearGradient id="core-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={palette.lavender} />
            <stop offset="0.5" stopColor={palette.blue} />
            <stop offset="1" stopColor={palette.green} />
          </linearGradient>
        </defs>
        <circle
          cx="300"
          cy="280"
          r="210"
          fill="none"
          stroke={palette.border}
          strokeWidth="2"
          strokeDasharray="8 14"
          strokeDashoffset={frame * -0.7}
        />
        <circle
          cx="300"
          cy="280"
          r="146"
          fill="none"
          stroke={palette.border}
          strokeWidth="2"
          strokeDasharray="330 590"
          strokeDashoffset={frame * 0.9}
        />
        {nodes.map((node, index) => (
          <g key={`${node.x}-${node.y}`}>
            <path
              d={`M300 280 L${node.x} ${node.y}`}
              stroke={palette.border}
              strokeWidth="2"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset={1 - draw}
            />
            <circle
              cx={node.x}
              cy={node.y}
              r={9 + (index % 2) * 4}
              fill={node.color}
            />
          </g>
        ))}
        <circle
          cx="300"
          cy="280"
          r="86"
          fill="url(#core-gradient)"
          opacity="0.2"
        />
        <circle cx="300" cy="280" r="56" fill="url(#core-gradient)" />
        <circle cx="280" cy="260" r="12" fill={palette.white} opacity="0.76" />
      </svg>
    </div>
  );
};

const CoverScene: React.FC = () => {
  const frame = useCurrentFrame();
  const p1 = reveal(frame, 10, 34);
  const p2 = reveal(frame, 26, 42);
  return (
    <Scene duration={180}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.15fr 0.85fr",
          height: "100%",
          alignItems: "center",
          gap: 64,
        }}
      >
        <div
          style={{
            opacity: p1,
            translate: `${interpolate(p1, [0, 1], [0, 0])}px ${interpolate(p1, [0, 1], [36, 0])}px`,
          }}
        >
          <Kicker>AECODE · Fundamentos esenciales</Kicker>
          <h1
            style={{
              fontSize: 116,
              lineHeight: 0.93,
              letterSpacing: "-0.058em",
              margin: "32px 0 28px",
              fontWeight: 700,
              textWrap: "balance",
            }}
          >
            ¿Qué es la
            <br />
            <GradientText>Inteligencia</GradientText>
            <br />
            Artificial?
          </h1>
          <p
            style={{
              fontSize: 30,
              lineHeight: 1.45,
              color: palette.muted,
              margin: 0,
              maxWidth: 790,
            }}
          >
            Sin magia. Sin humo. Un sistema para convertir datos en patrones,
            predicciones y acciones.
          </p>
        </div>
        <div
          style={{
            opacity: p2,
            translate: `${interpolate(p2, [0, 1], [52, 0])}px 0px`,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <OrbitalCore frame={frame} />
        </div>
      </div>
    </Scene>
  );
};

const DefinitionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const line = reveal(frame, 12, 38);
  const card = reveal(frame, 48, 34);
  return (
    <Scene duration={180}>
      <div
        style={{
          height: "100%",
          display: "grid",
          gridTemplateRows: "1fr auto",
          alignItems: "center",
        }}
      >
        <div>
          <Kicker>01 · La idea central</Kicker>
          <div
            style={{
              marginTop: 42,
              opacity: line,
              translate: `0px ${interpolate(line, [0, 1], [38, 0])}px`,
            }}
          >
            <div
              style={{
                fontSize: 88,
                color: palette.muted,
                fontWeight: 600,
                letterSpacing: "-0.05em",
              }}
            >
              La IA no “piensa” como tú.
            </div>
            <div
              style={{
                fontSize: 112,
                fontWeight: 700,
                letterSpacing: "-0.06em",
                marginTop: 16,
              }}
            >
              <GradientText>Aprende patrones.</GradientText>
            </div>
          </div>
        </div>
        <div
          style={{
            opacity: card,
            translate: `0px ${interpolate(card, [0, 1], [26, 0])}px`,
            border: `1px solid ${palette.border}`,
            borderRadius: 28,
            background: `linear-gradient(135deg, ${palette.surface}ee, ${palette.bg}bb)`,
            boxShadow: shadow,
            padding: "30px 38px",
            display: "flex",
            alignItems: "center",
            gap: 28,
          }}
        >
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 20,
              display: "grid",
              placeItems: "center",
              color: palette.green,
              background: `${palette.green}20`,
            }}
          >
            <Glyph name="pattern" size={38} />
          </div>
          <p style={{ margin: 0, fontSize: 30, lineHeight: 1.35 }}>
            Reconoce relaciones en los datos y usa esas relaciones para{" "}
            <strong>predecir, clasificar, generar o decidir</strong>.
          </p>
        </div>
      </div>
    </Scene>
  );
};

const PipelineScene: React.FC = () => {
  const frame = useCurrentFrame();
  const items = [
    {
      label: "Datos",
      note: "Ejemplos, documentos, imágenes",
      icon: "data" as const,
      color: palette.lavender,
    },
    {
      label: "Patrones",
      note: "Relaciones que se repiten",
      icon: "pattern" as const,
      color: palette.blue,
    },
    {
      label: "Modelo",
      note: "Parámetros aprendidos",
      icon: "model" as const,
      color: palette.violet,
    },
    {
      label: "Resultado",
      note: "Predicción o contenido",
      icon: "result" as const,
      color: palette.green,
    },
  ];
  return (
    <Scene duration={240}>
      <Kicker>02 · Cómo funciona</Kicker>
      <h2
        style={{
          fontSize: 72,
          letterSpacing: "-0.045em",
          margin: "26px 0 68px",
          fontWeight: 650,
        }}
      >
        Un flujo, no un truco.
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 26,
          alignItems: "stretch",
        }}
      >
        {items.map((item, index) => {
          const p = reveal(frame, 24 + index * 24, 30);
          const arrow = reveal(frame, 48 + index * 24, 26);
          return (
            <React.Fragment key={item.label}>
              <div
                style={{
                  opacity: p,
                  translate: `0px ${interpolate(p, [0, 1], [42, 0])}px`,
                  minHeight: 330,
                  border: `1px solid ${palette.border}`,
                  borderRadius: 28,
                  padding: "34px 32px",
                  background: `linear-gradient(155deg, ${palette.surfaceRaised}dd, ${palette.surface}aa)`,
                  boxShadow: shadow,
                  position: "relative",
                }}
              >
                <div
                  style={{
                    fontSize: 18,
                    color: palette.muted,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  0{index + 1}
                </div>
                <div
                  style={{
                    width: 76,
                    height: 76,
                    borderRadius: 22,
                    display: "grid",
                    placeItems: "center",
                    color: item.color,
                    background: `${item.color}1d`,
                    margin: "46px 0 30px",
                  }}
                >
                  <Glyph name={item.icon} size={42} />
                </div>
                <h3
                  style={{ fontSize: 40, margin: 0, letterSpacing: "-0.035em" }}
                >
                  {item.label}
                </h3>
                <p
                  style={{
                    fontSize: 21,
                    lineHeight: 1.45,
                    color: palette.muted,
                    margin: "14px 0 0",
                  }}
                >
                  {item.note}
                </p>
                {index < items.length - 1 ? (
                  <div
                    style={{
                      position: "absolute",
                      right: -34,
                      top: "50%",
                      color: palette.lavender,
                      opacity: arrow,
                      zIndex: 4,
                      fontSize: 36,
                    }}
                  >
                    →
                  </div>
                ) : null}
              </div>
            </React.Fragment>
          );
        })}
      </div>
      <div
        style={{
          marginTop: 44,
          display: "flex",
          gap: 16,
          alignItems: "center",
          color: palette.muted,
          fontSize: 24,
        }}
      >
        <span style={{ color: palette.green }}>●</span> La calidad del resultado
        nunca supera la calidad del problema, los datos y la validación.
      </div>
    </Scene>
  );
};

const TaxonomyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const layers = [
    {
      label: "IA",
      sub: "El campo completo",
      size: 650,
      color: palette.lavender,
      delay: 8,
    },
    {
      label: "ML",
      sub: "Aprende de datos",
      size: 490,
      color: palette.blue,
      delay: 28,
    },
    {
      label: "DL",
      sub: "Redes profundas",
      size: 330,
      color: palette.violet,
      delay: 48,
    },
    {
      label: "GenAI",
      sub: "Crea contenido",
      size: 178,
      color: palette.green,
      delay: 68,
    },
  ];
  return (
    <Scene duration={240}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "0.72fr 1.28fr",
          height: "100%",
          alignItems: "center",
          gap: 44,
        }}
      >
        <div>
          <Kicker>03 · El mapa</Kicker>
          <h2
            style={{
              fontSize: 82,
              lineHeight: 1.02,
              letterSpacing: "-0.052em",
              margin: "30px 0 26px",
            }}
          >
            No toda IA
            <br />
            es <GradientText>generativa.</GradientText>
          </h2>
          <p
            style={{
              fontSize: 28,
              lineHeight: 1.48,
              color: palette.muted,
              maxWidth: 610,
            }}
          >
            IA es el territorio. Machine Learning aprende patrones. Deep
            Learning usa redes profundas. GenAI crea nuevas salidas.
          </p>
        </div>
        <div
          style={{
            height: 720,
            position: "relative",
            display: "grid",
            placeItems: "center",
          }}
        >
          {layers.map((layer) => {
            const p = reveal(frame, layer.delay, 34);
            return (
              <div
                key={layer.label}
                style={{
                  position: "absolute",
                  width: layer.size,
                  height: layer.size,
                  borderRadius: "50%",
                  border: `2px solid ${layer.color}`,
                  background: `${layer.color}0d`,
                  opacity: p,
                  scale: interpolate(p, [0, 1], [0.88, 1]),
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "center",
                  paddingTop: Math.max(22, layer.size * 0.045),
                  boxSizing: "border-box",
                  boxShadow: `0 0 60px ${layer.color}18 inset`,
                }}
              >
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontSize: layer.size < 200 ? 30 : 26,
                      color: layer.color,
                      fontWeight: 800,
                    }}
                  >
                    {layer.label}
                  </div>
                  {layer.size > 200 ? (
                    <div
                      style={{
                        fontSize: 16,
                        color: palette.muted,
                        marginTop: 4,
                      }}
                    >
                      {layer.sub}
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Scene>
  );
};

const LearningScene: React.FC = () => {
  const frame = useCurrentFrame();
  const steps = ["Ejemplos", "Predicción", "Error", "Ajuste"];
  const orbit = interpolate(frame, [0, 270], [0, 150]);
  return (
    <Scene duration={270}>
      <Kicker>04 · Cómo aprende</Kicker>
      <h2
        style={{
          fontSize: 74,
          letterSpacing: "-0.048em",
          margin: "28px 0 16px",
        }}
      >
        Aprender es <GradientText>ajustar.</GradientText>
      </h2>
      <p style={{ fontSize: 27, color: palette.muted, margin: 0 }}>
        El modelo repite el ciclo hasta reducir el error y generalizar mejor.
      </p>
      <div
        style={{
          height: 600,
          position: "relative",
          display: "grid",
          placeItems: "center",
          marginTop: 8,
        }}
      >
        <svg
          width="1000"
          height="590"
          viewBox="0 0 1000 590"
          style={{ position: "absolute" }}
        >
          <ellipse
            cx="500"
            cy="295"
            rx="380"
            ry="205"
            fill="none"
            stroke={palette.border}
            strokeWidth="3"
            strokeDasharray="14 20"
            strokeDashoffset={-orbit}
          />
          <path
            d="M820 164l42 5-18 38"
            fill="none"
            stroke={palette.green}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div
          style={{
            width: 250,
            height: 250,
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            textAlign: "center",
            background: `radial-gradient(circle at 35% 30%, ${palette.lavender}, ${palette.violet} 48%, ${palette.bgDeep} 100%)`,
            boxShadow: `0 0 100px ${palette.violet}42`,
          }}
        >
          <div>
            <Glyph name="model" size={58} />
            <div style={{ fontSize: 34, fontWeight: 750, marginTop: 14 }}>
              Modelo
            </div>
          </div>
        </div>
        {steps.map((step, index) => {
          const angle = ((-145 + index * 96) * Math.PI) / 180;
          const x = 500 + Math.cos(angle) * 400;
          const y = 295 + Math.sin(angle) * 226;
          const p = reveal(frame, 28 + index * 34, 30);
          return (
            <div
              key={step}
              style={{
                position: "absolute",
                left: `calc(50% + ${x - 500}px)`,
                top: `calc(50% + ${y - 295}px)`,
                translate: "-50% -50%",
                opacity: p,
                scale: interpolate(p, [0, 1], [0.88, 1]),
                minWidth: 190,
                padding: "22px 26px",
                borderRadius: 999,
                textAlign: "center",
                fontSize: 24,
                fontWeight: 650,
                color: index === 3 ? palette.green : palette.text,
                background: palette.surfaceRaised,
                border: `1px solid ${index === 3 ? palette.green : palette.border}`,
                boxShadow: shadow,
              }}
            >
              {String(index + 1).padStart(2, "0")} · {step}
            </div>
          );
        })}
      </div>
    </Scene>
  );
};

const CapabilitiesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const capabilities = [
    {
      title: "Predecir",
      text: "riesgos, demanda, desviaciones",
      icon: "predict" as const,
      color: palette.blue,
    },
    {
      title: "Generar",
      text: "texto, imagen, código, alternativas",
      icon: "generate" as const,
      color: palette.lavender,
    },
    {
      title: "Percibir",
      text: "objetos, defectos, patrones visuales",
      icon: "vision" as const,
      color: palette.green,
    },
    {
      title: "Automatizar",
      text: "flujos, decisiones y seguimiento",
      icon: "automate" as const,
      color: palette.violet,
    },
  ];
  return (
    <Scene duration={240}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "0.68fr 1.32fr",
          gap: 60,
          height: "100%",
          alignItems: "center",
        }}
      >
        <div>
          <Kicker>05 · Capacidades</Kicker>
          <h2
            style={{
              fontSize: 84,
              lineHeight: 1.02,
              letterSpacing: "-0.055em",
              margin: "30px 0 26px",
            }}
          >
            Cuatro verbos.
            <br />
            <GradientText>Una nueva capa.</GradientText>
          </h2>
          <p style={{ fontSize: 28, lineHeight: 1.5, color: palette.muted }}>
            La IA crea valor cuando una capacidad se conecta con un problema
            real.
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 24,
          }}
        >
          {capabilities.map((item, index) => {
            const p = reveal(frame, 18 + index * 20, 30);
            return (
              <div
                key={item.title}
                style={{
                  opacity: p,
                  translate: `0px ${interpolate(p, [0, 1], [34, 0])}px`,
                  minHeight: 245,
                  borderRadius: 28,
                  padding: "32px",
                  background: `linear-gradient(145deg, ${palette.surfaceRaised}, ${palette.surface})`,
                  border: `1px solid ${palette.border}`,
                  boxShadow: shadow,
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 20,
                    display: "grid",
                    placeItems: "center",
                    color: item.color,
                    background: `${item.color}1e`,
                  }}
                >
                  <Glyph name={item.icon} size={36} />
                </div>
                <h3
                  style={{
                    fontSize: 36,
                    margin: "28px 0 10px",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: 21,
                    color: palette.muted,
                    margin: 0,
                    lineHeight: 1.45,
                  }}
                >
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </Scene>
  );
};

const AecScene: React.FC = () => {
  const frame = useCurrentFrame();
  const useCases = [
    {
      eyebrow: "DOCUMENTOS",
      title: "RAG y búsqueda",
      text: "Especificaciones, RFIs y contratos con citas.",
      icon: "document" as const,
      color: palette.lavender,
    },
    {
      eyebrow: "OBRA",
      title: "Visión artificial",
      text: "Avance, seguridad, calidad y evidencia visual.",
      icon: "site" as const,
      color: palette.green,
    },
    {
      eyebrow: "GESTIÓN",
      title: "Copilotos y agentes",
      text: "Reportes, coordinación, riesgos y seguimiento.",
      icon: "copilot" as const,
      color: palette.blue,
    },
  ];
  return (
    <Scene duration={300}>
      <Kicker>06 · IA aplicada al sector AEC</Kicker>
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          margin: "24px 0 52px",
        }}
      >
        <h2
          style={{
            fontSize: 74,
            lineHeight: 1.04,
            letterSpacing: "-0.05em",
            margin: 0,
          }}
        >
          De información dispersa
          <br />a <GradientText>decisiones trazables.</GradientText>
        </h2>
        <div
          style={{
            fontSize: 23,
            color: palette.muted,
            maxWidth: 490,
            lineHeight: 1.45,
          }}
        >
          La IA no reemplaza el proceso AEC: conecta datos, conocimiento y
          acción.
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 28,
        }}
      >
        {useCases.map((item, index) => {
          const p = reveal(frame, 28 + index * 30, 34);
          const scan = interpolate(
            frame,
            [60 + index * 24, 220 + index * 24],
            [0, 100],
            clamp,
          );
          return (
            <div
              key={item.title}
              style={{
                opacity: p,
                translate: `0px ${interpolate(p, [0, 1], [42, 0])}px`,
                minHeight: 420,
                borderRadius: 30,
                padding: "36px",
                background: `linear-gradient(165deg, ${palette.surfaceRaised}f0, ${palette.bg}dd)`,
                border: `1px solid ${palette.border}`,
                boxShadow: shadow,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: `${scan}%`,
                  height: 2,
                  background: `linear-gradient(90deg, transparent, ${item.color}, transparent)`,
                  opacity: 0.75,
                }}
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    color: item.color,
                    fontSize: 17,
                    fontWeight: 750,
                    letterSpacing: "0.16em",
                  }}
                >
                  {item.eyebrow}
                </span>
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: 22,
                    display: "grid",
                    placeItems: "center",
                    color: item.color,
                    background: `${item.color}1e`,
                  }}
                >
                  <Glyph name={item.icon} size={42} />
                </div>
              </div>
              <h3
                style={{
                  fontSize: 42,
                  lineHeight: 1.05,
                  margin: "76px 0 20px",
                  letterSpacing: "-0.04em",
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  fontSize: 24,
                  color: palette.muted,
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                {item.text}
              </p>
              <div
                style={{
                  position: "absolute",
                  left: 36,
                  right: 36,
                  bottom: 34,
                  display: "flex",
                  gap: 8,
                }}
              >
                {[0, 1, 2, 3, 4, 5].map((bar) => (
                  <div
                    key={bar}
                    style={{
                      height: 4,
                      flex: 1,
                      background:
                        bar <= index + 2 ? item.color : palette.border,
                      borderRadius: 999,
                    }}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Scene>
  );
};

const LimitsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const risks = [
    { title: "Probabilística", text: "No entrega certeza automática." },
    {
      title: "Puede inventar",
      text: "Una respuesta convincente puede ser falsa.",
    },
    { title: "Amplifica sesgos", text: "Los datos y el contexto importan." },
  ];
  const gate = reveal(frame, 112, 38);
  return (
    <Scene duration={270}>
      <Kicker>07 · Lo que debes recordar</Kicker>
      <h2
        style={{
          fontSize: 78,
          letterSpacing: "-0.052em",
          margin: "26px 0 50px",
        }}
      >
        Potente no significa <GradientText>infalible.</GradientText>
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 24,
        }}
      >
        {risks.map((risk, index) => {
          const p = reveal(frame, 18 + index * 24, 30);
          return (
            <div
              key={risk.title}
              style={{
                opacity: p,
                minHeight: 220,
                padding: "32px",
                borderRadius: 26,
                background: `${palette.danger}10`,
                border: `1px solid ${palette.danger}55`,
              }}
            >
              <div
                style={{
                  fontSize: 17,
                  letterSpacing: "0.14em",
                  color: palette.danger,
                  fontWeight: 750,
                }}
              >
                RIESGO 0{index + 1}
              </div>
              <h3
                style={{
                  fontSize: 38,
                  margin: "30px 0 12px",
                  letterSpacing: "-0.035em",
                }}
              >
                {risk.title}
              </h3>
              <p
                style={{
                  fontSize: 22,
                  lineHeight: 1.45,
                  margin: 0,
                  color: palette.muted,
                }}
              >
                {risk.text}
              </p>
            </div>
          );
        })}
      </div>
      <div
        style={{
          opacity: gate,
          translate: `0px ${interpolate(gate, [0, 1], [28, 0])}px`,
          marginTop: 36,
          padding: "28px 36px",
          borderRadius: 24,
          display: "flex",
          alignItems: "center",
          gap: 24,
          color: palette.text,
          background: `linear-gradient(90deg, ${palette.green}24, ${palette.surface})`,
          border: `1px solid ${palette.green}66`,
        }}
      >
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            color: palette.green,
            background: `${palette.green}20`,
          }}
        >
          <Glyph name="check" size={34} />
        </div>
        <div>
          <strong style={{ fontSize: 30 }}>
            La decisión final sigue siendo humana.
          </strong>
          <div style={{ fontSize: 21, color: palette.muted, marginTop: 6 }}>
            Validar fuentes, contexto, privacidad y consecuencias no es
            opcional.
          </div>
        </div>
      </div>
    </Scene>
  );
};

const MethodScene: React.FC = () => {
  const frame = useCurrentFrame();
  const steps = [
    { title: "Define", sub: "el problema" },
    { title: "Contextualiza", sub: "con datos y criterios" },
    { title: "Experimenta", sub: "en pequeño" },
    { title: "Valida", sub: "con evidencia" },
  ];
  return (
    <Scene duration={240}>
      <Kicker>08 · La habilidad real</Kicker>
      <h2
        style={{
          fontSize: 78,
          lineHeight: 1.03,
          letterSpacing: "-0.052em",
          margin: "28px 0 62px",
        }}
      >
        Usar IA es diseñar un
        <br />
        <GradientText>sistema de colaboración.</GradientText>
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 20,
        }}
      >
        {steps.map((step, index) => {
          const p = reveal(frame, 20 + index * 24, 30);
          return (
            <div
              key={step.title}
              style={{
                opacity: p,
                translate: `0px ${interpolate(p, [0, 1], [36, 0])}px`,
                padding: "28px 26px",
                borderRadius: 26,
                minHeight: 240,
                background:
                  index === 3 ? `${palette.green}18` : palette.surface,
                border: `1px solid ${index === 3 ? palette.green : palette.border}`,
              }}
            >
              <div
                style={{
                  fontSize: 52,
                  color: index === 3 ? palette.green : palette.lavender,
                  fontWeight: 750,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                0{index + 1}
              </div>
              <div style={{ fontSize: 31, fontWeight: 700, marginTop: 38 }}>
                {step.title}
              </div>
              <div style={{ fontSize: 20, color: palette.muted, marginTop: 8 }}>
                {step.sub}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 42, color: palette.muted, fontSize: 24 }}>
        El valor no está en “usar una herramienta”. Está en convertir una tarea
        en una capacidad verificable.
      </div>
    </Scene>
  );
};

const CloseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const mascotSource = usePresentationAsset("aecode/aecodito.png");
  const copy = reveal(frame, 10, 38);
  const bot = reveal(frame, 34, 42);
  return (
    <Scene duration={180}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.25fr 0.75fr",
          gap: 30,
          height: "100%",
          alignItems: "center",
        }}
      >
        <div
          style={{
            opacity: copy,
            translate: `0px ${interpolate(copy, [0, 1], [34, 0])}px`,
          }}
        >
          <Kicker>La decisión</Kicker>
          <h2
            style={{
              fontSize: 88,
              lineHeight: 1.02,
              letterSpacing: "-0.056em",
              margin: "30px 0 28px",
            }}
          >
            La IA no reemplaza
            <br />
            tu criterio.
            <br />
            <GradientText>Lo amplifica.</GradientText>
          </h2>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 16,
              padding: "18px 24px",
              borderRadius: 999,
              background: gradientText,
              color: palette.bgDeep,
              fontSize: 23,
              fontWeight: 800,
            }}
          >
            APRENDE · APLICA · DEMUESTRA <span>→</span>
          </div>
          <div style={{ marginTop: 44, color: palette.muted, fontSize: 15 }}>
            {VAULT_SOURCES.join("  ·  ")}
          </div>
        </div>
        <div
          style={{
            opacity: bot,
            scale: interpolate(bot, [0, 1], [0.93, 1]),
            alignSelf: "end",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Img
            src={mascotSource}
            style={{
              height: 650,
              width: "auto",
              objectFit: "contain",
              filter: `drop-shadow(0 30px 70px ${palette.green}28)`,
            }}
          />
        </div>
      </div>
    </Scene>
  );
};

const sceneComponents = [
  CoverScene,
  DefinitionScene,
  PipelineScene,
  TaxonomyScene,
  LearningScene,
  CapabilitiesScene,
  AecScene,
  LimitsScene,
  MethodScene,
  CloseScene,
];

export const AecodeIAPresentation: React.FC<AecodeIAPresentationProps> = ({
  assetBasePath,
}) => (
  <AssetBaseContext.Provider value={assetBasePath}>
    <AbsoluteFill style={{ fontFamily, backgroundColor: palette.bgDeep }}>
      <Background />
      {SCENES.map((scene, index) => {
        const Component = sceneComponents[index];
        return (
          <Sequence
            key={scene.id}
            name={scene.label}
            from={scene.start}
            durationInFrames={scene.duration}
          >
            <Component />
          </Sequence>
        );
      })}
      <BrandChrome />
    </AbsoluteFill>
  </AssetBaseContext.Provider>
);
