import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { DURATION_IN_FRAMES, SCENES } from "./data";
import { SLIDES, type Accent, type Metric, type SlideDefinition } from "./slides";
import { fontFamily, gradientText, palette, shadow } from "./theme";

type AecodeIAPresentationProps = { assetBasePath?: string };
type SceneProps = { slide: SlideDefinition; duration: number; index: number };

const AssetBaseContext = React.createContext<string | undefined>(undefined);
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const ease = Easing.bezier(0.22, 1, 0.36, 1);

const usePresentationAsset = (path: string) => {
  const basePath = React.useContext(AssetBaseContext);
  if (!basePath) return staticFile(path);
  return `${basePath.endsWith("/") ? basePath : `${basePath}/`}${path}`;
};

const appear = (frame: number, delay = 0, duration = 24) =>
  interpolate(frame, [delay, delay + duration], [0, 1], { ...clamp, easing: ease });

const enter = (frame: number, delay = 0, y = 30): React.CSSProperties => {
  const progress = appear(frame, delay);
  return { opacity: progress, translate: `0 ${(1 - progress) * y}px` };
};

const accentMap: Record<Accent, { color: string; soft: string }> = {
  violet: { color: palette.violet, soft: "#EEEAFE" },
  blue: { color: palette.blue, soft: palette.blueSoft },
  green: { color: palette.green, soft: palette.mint },
  navy: { color: palette.text, soft: "#E9EBF1" },
  amber: { color: "#B96800", soft: "#FFF0D5" },
};

const Tag: React.FC<{ children: React.ReactNode; accent?: Accent }> = ({ children, accent = "violet" }) => {
  const tone = accentMap[accent];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", minHeight: 40, padding: "8px 16px", borderRadius: 999, background: tone.soft, color: tone.color, fontSize: 20, fontWeight: 800 }}>
      {children}
    </span>
  );
};

const MetricCard: React.FC<{ metric: Metric; frame: number; delay?: number; compact?: boolean }> = ({ metric, frame, delay = 0, compact = false }) => {
  const tone = accentMap[metric.accent ?? "violet"];
  return (
    <div style={{ ...enter(frame, delay), minHeight: compact ? 150 : 190, padding: compact ? "22px 24px" : "28px 30px", border: `1px solid ${tone.color}26`, borderRadius: 24, background: "rgba(255,255,255,.88)", boxShadow: "0 18px 50px rgba(32,34,49,.08)", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <strong style={{ color: tone.color, fontSize: compact ? 54 : 68, lineHeight: 1, letterSpacing: "-0.055em" }}>{metric.value}</strong>
      <span style={{ maxWidth: 330, color: palette.muted, fontSize: compact ? 20 : 23, fontWeight: 700, lineHeight: 1.3 }}>{metric.label}</span>
    </div>
  );
};

const Flow: React.FC<{ items: readonly string[]; frame: number; accent?: Accent; compact?: boolean }> = ({ items, frame, accent = "blue", compact = false }) => {
  const tone = accentMap[accent];
  return (
    <div style={{ display: "flex", alignItems: "stretch", gap: compact ? 12 : 16 }}>
      {items.map((item, index) => (
        <React.Fragment key={item}>
          <div style={{ ...enter(frame, 10 + index * 7, 22), flex: 1, minWidth: 0, padding: compact ? "20px 14px" : "26px 18px", border: `1px solid ${index === items.length - 1 ? tone.color : palette.border}`, borderRadius: 20, background: index === items.length - 1 ? tone.soft : "rgba(255,255,255,.9)", color: index === items.length - 1 ? tone.color : palette.text, textAlign: "center", fontSize: compact ? 20 : 23, fontWeight: 800, textTransform: "capitalize" }}>
            <div style={{ marginBottom: 10, color: palette.borderStrong, fontSize: 16, fontVariantNumeric: "tabular-nums" }}>{String(index + 1).padStart(2, "0")}</div>
            {item}
          </div>
          {index < items.length - 1 ? <div style={{ alignSelf: "center", color: palette.lavender, fontSize: 28, fontWeight: 900 }}>→</div> : null}
        </React.Fragment>
      ))}
    </div>
  );
};

const Background: React.FC<{ frame: number }> = ({ frame }) => {
  const drift = Math.sin(frame / 46) * 14;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "linear-gradient(135deg,#FAFAFB 0%,#F5F5F7 53%,#EEF3F8 100%)" }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.28, backgroundImage: "linear-gradient(rgba(74,58,193,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(74,58,193,.09) 1px,transparent 1px)", backgroundSize: "80px 80px", maskImage: "linear-gradient(105deg,rgba(0,0,0,.9),rgba(0,0,0,.25) 72%,transparent)" }} />
      <div style={{ position: "absolute", width: 680, height: 680, top: -360, right: -220 + drift, borderRadius: "50%", background: "radial-gradient(circle,rgba(166,167,255,.28),rgba(166,167,255,0) 70%)" }} />
      <div style={{ position: "absolute", width: 520, height: 520, bottom: -330, left: -180 - drift, borderRadius: "50%", background: "radial-gradient(circle,rgba(23,177,78,.11),rgba(23,177,78,0) 70%)" }} />
      <div style={{ position: "absolute", inset: 40, border: "1px solid rgba(74,58,193,.06)", borderRadius: 32 }} />
    </AbsoluteFill>
  );
};

const BrandChrome: React.FC<SceneProps> = ({ slide, duration, index }) => {
  const frame = useCurrentFrame();
  const logo = usePresentationAsset("aecode/logo-light.png");
  const sceneProgress = interpolate(frame, [0, duration - 1], [0, 1], clamp);
  const progress = ((index + sceneProgress) / SLIDES.length) * 100;
  return (
    <>
      <div style={{ position: "absolute", top: 48, left: 70, right: 70, zIndex: 30, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <Img src={logo} style={{ width: 184, height: "auto", objectFit: "contain" }} />
          <span style={{ width: 1, height: 30, background: palette.border }} />
          <span style={{ color: palette.muted, fontSize: 19, fontWeight: 800, letterSpacing: ".08em", textTransform: "uppercase" }}>{slide.section}</span>
        </div>
        <span style={{ color: palette.text, fontSize: 24, fontWeight: 850, fontVariantNumeric: "tabular-nums" }}>{String(index + 1).padStart(2, "0")} <span style={{ color: palette.borderStrong }}>/ 30</span></span>
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, bottom: 38, height: 4, overflow: "hidden", borderRadius: 999, background: "#DDE0EA", zIndex: 30 }}>
        <div style={{ width: `${progress}%`, height: "100%", borderRadius: 999, background: `linear-gradient(90deg,${palette.violet},${palette.blue},${palette.green})` }} />
      </div>
    </>
  );
};

const Source: React.FC<{ slide: SlideDefinition }> = ({ slide }) =>
  slide.source ? <div style={{ position: "absolute", left: 70, bottom: 58, color: palette.muted, fontSize: 17, fontWeight: 650 }}>Fuente: {slide.source}</div> : null;

const SlideTitle: React.FC<{ slide: SlideDefinition; frame: number; wide?: boolean }> = ({ slide, frame, wide = false }) => (
  <div style={{ maxWidth: wide ? 1510 : 1180, ...enter(frame, 2, 26) }}>
    <div style={{ marginBottom: 16, color: palette.violet, fontSize: 21, fontWeight: 850, letterSpacing: ".12em" }}>{slide.eyebrow}</div>
    <h1 style={{ margin: 0, color: palette.text, fontSize: wide ? 70 : 66, fontWeight: 760, lineHeight: 1.04, letterSpacing: "-0.045em", textWrap: "balance" }}>{slide.title}</h1>
    {slide.subtitle ? <p style={{ maxWidth: 1220, margin: "20px 0 0", color: palette.muted, fontSize: 27, fontWeight: 600, lineHeight: 1.42, textWrap: "balance" }}>{slide.subtitle}</p> : null}
  </div>
);

const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ border: `1px solid ${palette.border}`, borderRadius: 26, background: "rgba(255,255,255,.9)", boxShadow: shadow, ...style }}>{children}</div>
);

const AdoptionVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  const metrics = slide.metrics ?? [];
  return (
    <div style={{ marginTop: 42, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", alignItems: "end", gap: 28, height: 450 }}>
      {metrics.map((metric, index) => {
        const target = [0.55, 0.78, 0.88][index] ?? 0.5;
        const progress = appear(frame, 16 + index * 9, 34);
        const tone = accentMap[metric.accent ?? "blue"];
        return <div key={metric.value} style={{ ...enter(frame, 10 + index * 8), height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 14 }}>
          <strong style={{ color: tone.color, fontSize: 64, lineHeight: 1, letterSpacing: "-.05em" }}>{metric.value}</strong>
          <div style={{ height: `${target * 330 * progress}px`, minHeight: 8, borderRadius: "22px 22px 8px 8px", background: `linear-gradient(180deg,${tone.color},${tone.color}AA)`, boxShadow: `0 20px 40px ${tone.color}28` }} />
          <span style={{ color: palette.muted, fontSize: 22, fontWeight: 750 }}>{metric.label}</span>
        </div>;
      })}
    </div>
  );
};

const MetricsVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  return <div style={{ marginTop: 46, display: "grid", gridTemplateColumns: `repeat(${slide.metrics?.length ?? 3},1fr)`, gap: 22 }}>{slide.metrics?.map((metric, index) => <MetricCard key={metric.value} metric={metric} frame={frame} delay={12 + index * 8} />)}</div>;
};

const AecVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  const items = slide.items ?? [];
  return (
    <div style={{ marginTop: 32, display: "grid", gridTemplateColumns: ".72fr 1.28fr", gap: 30 }}>
      <MetricCard metric={slide.metrics?.[0] ?? { value: "68%", label: "líderes AECO" }} frame={frame} delay={12} />
      <Card style={{ position: "relative", minHeight: 330, padding: 28, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
        {items.map((item, index) => <div key={item} style={{ ...enter(frame, 15 + index * 5), display: "grid", placeItems: "center", border: `1px solid ${index === items.length - 1 ? palette.green : palette.border}`, borderRadius: 20, color: index === items.length - 1 ? palette.green : palette.text, background: index === items.length - 1 ? palette.mint : palette.surfaceRaised, fontSize: 22, fontWeight: 800, textTransform: "capitalize" }}>{item}</div>)}
        <div style={{ position: "absolute", inset: "50% auto auto 50%", translate: "-50% -50%", width: 76, height: 76, display: "grid", placeItems: "center", borderRadius: "50%", background: gradientText, color: palette.white, boxShadow: "0 18px 40px rgba(74,58,193,.28)", fontSize: 24, fontWeight: 900 }}>IA</div>
      </Card>
    </div>
  );
};

const DefinitionVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  return <div style={{ marginTop: 58 }}><Flow items={slide.items ?? []} frame={frame} accent="green" /></div>;
};

const TaxonomyVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  const rings = [540, 420, 300, 180];
  const tones = [palette.text, palette.blue, palette.violet, palette.green];
  return (
    <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "1.15fr .85fr", alignItems: "center", gap: 52 }}>
      <div style={{ position: "relative", height: 470 }}>
        {rings.map((size, index) => <div key={size} style={{ position: "absolute", inset: "50% auto auto 50%", translate: "-50% -50%", width: size * appear(frame, 8 + index * 7, 28), height: size * appear(frame, 8 + index * 7, 28), border: `2px solid ${tones[index]}55`, borderRadius: "50%", background: `${tones[index]}0B` }} />)}
        <div style={{ position: "absolute", inset: "50% auto auto 50%", translate: "-50% -50%", color: palette.green, fontSize: 27, fontWeight: 900 }}>GEN IA</div>
      </div>
      <div style={{ display: "grid", gap: 14 }}>{slide.items?.map((item, index) => <div key={item} style={{ ...enter(frame, 12 + index * 7), display: "flex", alignItems: "center", gap: 16, padding: "18px 20px", borderRadius: 18, background: "rgba(255,255,255,.85)", border: `1px solid ${tones[index]}35`, color: tones[index], fontSize: 22, fontWeight: 800 }}><span style={{ width: 14, height: 14, borderRadius: "50%", background: tones[index] }} />{item}</div>)}</div>
    </div>
  );
};

const ModesVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  const symbols = ["↗", "✦", "◎"];
  const accents: Accent[] = ["blue", "violet", "green"];
  return <div style={{ marginTop: 52, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>{slide.items?.map((item, index) => { const [name, example] = item.split(" · "); const tone = accentMap[accents[index]]; return <Card key={item} style={{ ...enter(frame, 12 + index * 9), minHeight: 280, padding: 30, display: "flex", flexDirection: "column", justifyContent: "space-between", background: `linear-gradient(145deg,#fff,${tone.soft})` }}><span style={{ width: 58, height: 58, display: "grid", placeItems: "center", borderRadius: 18, background: tone.color, color: "white", fontSize: 31, fontWeight: 900 }}>{symbols[index]}</span><div><strong style={{ display: "block", color: tone.color, fontSize: 32 }}>{name}</strong><span style={{ display: "block", marginTop: 10, color: palette.muted, fontSize: 22, lineHeight: 1.35 }}>{example}</span></div></Card>; })}</div>;
};

const GoBoard: React.FC<{ frame: number }> = ({ frame }) => {
  const stones = [{ x: 2, y: 2, c: "#202231" }, { x: 5, y: 2, c: "#fff" }, { x: 3, y: 5, c: "#202231" }, { x: 6, y: 6, c: "#fff" }, { x: 4, y: 4, c: palette.violet }];
  return <div style={{ position: "relative", width: 400, height: 400, padding: 25, borderRadius: 28, background: "#E9C98D", boxShadow: shadow, opacity: appear(frame, 8) }}>
    <div style={{ position: "absolute", inset: 25, backgroundImage: "linear-gradient(#765B35 1px,transparent 1px),linear-gradient(90deg,#765B35 1px,transparent 1px)", backgroundSize: "43.75px 43.75px", borderRight: "1px solid #765B35", borderBottom: "1px solid #765B35" }} />
    {stones.map((stone, index) => <div key={`${stone.x}-${stone.y}`} style={{ position: "absolute", left: 25 + stone.x * 43.75 - 15, top: 25 + stone.y * 43.75 - 15, width: 31, height: 31, scale: appear(frame, 18 + index * 6), display: "grid", placeItems: "center", borderRadius: "50%", border: stone.c === "#fff" ? "1px solid #B5A17E" : "none", background: stone.c, color: "white", boxShadow: "0 5px 10px rgba(32,34,49,.25)", fontSize: 12, fontWeight: 900 }}>{index === 4 ? "37" : ""}</div>)}
  </div>;
};

const ChessVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  return <div style={{ marginTop: 26, display: "grid", gridTemplateColumns: ".85fr 1.15fr", alignItems: "center", gap: 44 }}><GoBoard frame={frame} /><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>{slide.metrics?.map((metric, index) => <MetricCard compact key={metric.value} metric={metric} frame={frame} delay={18 + index * 8} />)}<div style={{ gridColumn: "1 / -1", ...enter(frame, 34), padding: "22px 26px", borderLeft: `4px solid ${palette.violet}`, color: palette.text, background: "rgba(255,255,255,.74)", borderRadius: "0 18px 18px 0", fontSize: 24, fontWeight: 750 }}>La sorpresa no fue ganar. Fue descubrir otra manera de jugar.</div></div></div>;
};

const OpportunityVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  const dots = [{ x: 18, y: 70, l: "automatizar actas" }, { x: 62, y: 28, l: "detectar riesgos" }, { x: 76, y: 56, l: "asistente BIM" }, { x: 42, y: 82, l: "generar renders" }];
  return <div style={{ marginTop: 34, display: "grid", gridTemplateColumns: "1fr .7fr", gap: 30 }}><Card style={{ position: "relative", height: 360, padding: 28 }}><span style={{ position: "absolute", left: 24, top: 16, color: palette.muted, fontSize: 18, fontWeight: 800 }}>IMPACTO ↑</span><span style={{ position: "absolute", right: 24, bottom: 16, color: palette.muted, fontSize: 18, fontWeight: 800 }}>FACTIBILIDAD →</span><div style={{ position: "absolute", inset: "55px 36px 44px 60px", borderLeft: `2px solid ${palette.borderStrong}`, borderBottom: `2px solid ${palette.borderStrong}`, backgroundImage: "linear-gradient(rgba(74,58,193,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(74,58,193,.07) 1px,transparent 1px)", backgroundSize: "25% 25%" }}>{dots.map((dot, index) => <div key={dot.l} style={{ position: "absolute", left: `${dot.x}%`, bottom: `${dot.y}%`, translate: "-50% 50%", opacity: appear(frame, 12 + index * 7), display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap", color: palette.text, fontSize: 17, fontWeight: 800 }}><span style={{ width: 16, height: 16, borderRadius: "50%", background: index === 2 ? palette.green : palette.violet, boxShadow: "0 0 0 7px rgba(74,58,193,.10)" }} />{dot.l}</div>)}</div></Card><div style={{ display: "grid", gap: 12 }}>{slide.items?.map((item, index) => <div key={item} style={{ ...enter(frame, 12 + index * 5), padding: "16px 20px", borderRadius: 16, background: index === 0 ? palette.text : "rgba(255,255,255,.84)", color: index === 0 ? "white" : palette.text, border: `1px solid ${index === 0 ? palette.text : palette.border}`, fontSize: 21, fontWeight: 800, textTransform: "capitalize" }}>{String(index + 1).padStart(2, "0")} · {item}</div>)}</div></div>;
};

const PromptVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  const accents: Accent[] = ["navy", "blue", "violet", "green", "amber", "navy"];
  return <div style={{ marginTop: 56, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>{slide.items?.map((item, index) => { const tone = accentMap[accents[index]]; return <div key={item} style={{ ...enter(frame, 10 + index * 5), minHeight: 118, padding: "22px 24px", borderRadius: 20, background: tone.soft, border: `1px solid ${tone.color}28` }}><span style={{ color: tone.color, fontSize: 16, fontWeight: 900 }}>{String(index + 1).padStart(2, "0")}</span><strong style={{ display: "block", marginTop: 14, color: tone.color, fontSize: 28, textTransform: "capitalize" }}>{item}</strong></div>})}<div style={{ gridColumn: "1 / -1", textAlign: "center", color: palette.muted, fontSize: 22, fontWeight: 750 }}>Prompt profesional = intención + contexto + criterio de salida</div></div>;
};

const AssistantsVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  const strengths = ["síntesis + acción", "contexto largo", "multimodalidad", "búsqueda web", "fuentes propias"];
  return <div style={{ marginTop: 44, display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 16 }}>{slide.tags?.map((tool, index) => <Card key={tool} style={{ ...enter(frame, 10 + index * 6), minHeight: 240, padding: 22, boxShadow: "0 14px 34px rgba(32,34,49,.07)" }}><span style={{ display: "grid", placeItems: "center", width: 46, height: 46, borderRadius: 15, color: "white", background: [palette.text,palette.violet,palette.blue,"#0C8A6A",palette.green][index], fontSize: 18, fontWeight: 900 }}>{tool.slice(0,2).toUpperCase()}</span><strong style={{ display: "block", marginTop: 30, color: palette.text, fontSize: 25 }}>{tool}</strong><span style={{ display: "block", marginTop: 10, color: palette.muted, fontSize: 19, lineHeight: 1.35 }}>{strengths[index]}</span></Card>)}</div>;
};

const KnowledgeVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  const positions = [[8,12],[38,3],[72,13],[5,62],[40,72],[74,60]];
  return <div style={{ position: "relative", marginTop: 30, height: 400 }}><div style={{ position: "absolute", inset: "50% auto auto 50%", translate: "-50% -50%", width: 190, height: 190, display: "grid", placeItems: "center", borderRadius: "50%", background: gradientText, color: "white", boxShadow: "0 26px 60px rgba(74,58,193,.28)", fontSize: 26, fontWeight: 900 }}>HUB<br/>IA</div>{slide.items?.map((item,index)=><div key={item} style={{ position:"absolute", left:`${positions[index][0]}%`, top:`${positions[index][1]}%`, width:230, minHeight:92, ...enter(frame,10+index*6), display:"grid", placeItems:"center", border:`1px solid ${palette.border}`, borderRadius:20, background:"rgba(255,255,255,.9)", color:palette.text, boxShadow:"0 14px 34px rgba(32,34,49,.07)", fontSize:21, fontWeight:800, textAlign:"center" }}>{item}</div>)}</div>;
};

const ResearchVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  return <div style={{ marginTop: 62 }}><Flow items={slide.items ?? []} frame={frame} accent="violet" /><div style={{ ...enter(frame, 48), marginTop: 28, display: "flex", justifyContent: "center", gap: 12 }}>{["fuente", "fecha", "evidencia", "límite"].map((item)=><Tag key={item} accent="green">✓ {item}</Tag>)}</div></div>;
};

const VibeVisual: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  return <div style={{ marginTop: 34, display: "grid", gridTemplateColumns: ".8fr 80px 1.2fr", alignItems: "center", gap: 20 }}><Card style={{ ...enter(frame, 10), minHeight: 320, padding: 28, background: palette.text, color: "white" }}><span style={{ color: palette.lavender, fontSize: 18, fontWeight: 850 }}>INTENCIÓN</span><p style={{ margin: "42px 0 0", fontSize: 31, fontWeight: 700, lineHeight: 1.38 }}>“Crea un dashboard que detecte riesgos de atraso y explique qué acción tomar.”</p></Card><div style={{ color: palette.violet, fontSize: 44, fontWeight: 900, textAlign: "center" }}>→</div><Card style={{ ...enter(frame, 22), minHeight: 320, padding: 24 }}><div style={{ display: "flex", gap: 8, marginBottom: 24 }}>{[palette.danger,"#F2B84B",palette.green].map((c)=><span key={c} style={{width:12,height:12,borderRadius:"50%",background:c}} />)}</div><div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>{["SPI 0.89","4 riesgos","2 acciones"].map((x,i)=><div key={x} style={{padding:"20px 14px",borderRadius:16,background:i===1?"#FFF0D5":palette.surfaceRaised,color:i===1?"#B96800":palette.text,fontSize:21,fontWeight:850}}>{x}</div>)}</div><div style={{ marginTop: 18, height: 130, borderRadius: 18, background: "linear-gradient(180deg,#E9EDFF,#F7F8FC)", position: "relative", overflow: "hidden" }}><div style={{ position:"absolute",left:24,right:24,bottom:24,height:3,background:palette.border }}/>{[28,64,44,90,72].map((h,i)=><span key={i} style={{position:"absolute",left:45+i*85,bottom:24,width:28,height:h,background:i===3?palette.green:palette.blue,borderRadius:"8px 8px 0 0"}} />)}</div></Card></div>;
};

const LoopVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  const positions = [[50,0],[86,34],[72,78],[28,78],[14,34]];
  return <div style={{ position:"relative", margin:"32px auto 0", width:760, height:420 }}><div style={{position:"absolute",inset:"50% auto auto 50%",translate:"-50% -50%",width:190,height:190,borderRadius:"50%",border:`2px dashed ${palette.lavender}`,display:"grid",placeItems:"center",color:palette.violet,fontSize:30,fontWeight:900}}>LOOP</div>{slide.items?.map((item,index)=><div key={item} style={{position:"absolute",left:`${positions[index][0]}%`,top:`${positions[index][1]}%`,translate:"-50% 0",...enter(frame,10+index*7),width:170,minHeight:82,borderRadius:20,display:"grid",placeItems:"center",textAlign:"center",background:index===4?palette.mint:"white",border:`1px solid ${index===4?palette.green:palette.border}`,color:index===4?palette.green:palette.text,fontSize:21,fontWeight:850,textTransform:"capitalize",boxShadow:"0 14px 32px rgba(32,34,49,.08)"}}>{item}</div>)}</div>;
};

const AutomationVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  return <div style={{ marginTop: 58 }}><Flow items={slide.items ?? []} frame={frame} accent="green" compact /></div>;
};

const ToolCardsVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  const colors = ["#6D12E3", "#F05A28", "#4465EE"];
  return <div style={{ marginTop: 48, display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:24 }}>{slide.items?.map((item,index)=>{const [name,value]=item.split(" · ");return <Card key={item} style={{...enter(frame,10+index*9),minHeight:270,padding:30,borderTop:`5px solid ${colors[index]}`}}><span style={{display:"grid",placeItems:"center",width:54,height:54,borderRadius:17,background:`${colors[index]}16`,color:colors[index],fontSize:24,fontWeight:900}}>{name.slice(0,1)}</span><strong style={{display:"block",marginTop:42,color:palette.text,fontSize:32}}>{name}</strong><span style={{display:"block",marginTop:12,color:palette.muted,fontSize:22,lineHeight:1.35}}>{value}</span></Card>})}</div>;
};

const BusinessVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  const widths = [100,88,72,58,44];
  return <div style={{margin:"34px auto 0",width:1180,display:"grid",gap:12}}>{slide.items?.map((item,index)=><div key={item} style={{...enter(frame,10+index*6),margin:"0 auto",width:`${widths[index]}%`,minHeight:62,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 26px",borderRadius:16,background:index===4?palette.mint:`linear-gradient(90deg,#fff,${index%2?"#EEEAFE":"#E8ECFF"})`,border:`1px solid ${index===4?palette.green:palette.border}`,color:index===4?palette.green:palette.text,fontSize:22,fontWeight:850,textTransform:"capitalize"}}><span>{String(index+1).padStart(2,"0")}</span><span>{item}</span></div>)}</div>;
};

const ProjectsVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  return <div style={{marginTop:32,display:"grid",gridTemplateColumns:".7fr 1.3fr",gap:26}}><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>{slide.items?.map((item,index)=><div key={item} style={{...enter(frame,10+index*5),minHeight:96,display:"grid",placeItems:"center",borderRadius:18,background:index===5?palette.mint:"white",border:`1px solid ${index===5?palette.green:palette.border}`,color:index===5?palette.green:palette.text,fontSize:22,fontWeight:850}}>{item}</div>)}</div><Card style={{position:"relative",minHeight:330,overflow:"hidden",background:"linear-gradient(145deg,#F7F9FF,#EEF3F8)"}}><div style={{position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(68,101,238,.11) 1px,transparent 1px),linear-gradient(90deg,rgba(68,101,238,.11) 1px,transparent 1px)",backgroundSize:"34px 34px"}}/><div style={{position:"absolute",left:80,top:66,width:460,height:210,border:`3px solid ${palette.blue}`,clipPath:"polygon(15% 20%,70% 0,95% 30%,95% 82%,42% 100%,15% 75%)",opacity:appear(frame,18)}}/><div style={{position:"absolute",left:226,top:95,width:220,height:150,border:`2px solid ${palette.violet}`,rotate:"-8deg",opacity:appear(frame,28)}}/><Tag accent="green">BIM → decisión</Tag></Card></div>;
};

const SkanskaVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  return <div style={{marginTop:34,display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:22}}>{slide.metrics?.map((metric,index)=><MetricCard key={metric.value} metric={metric} frame={frame} delay={10+index*8}/>) }<div style={{gridColumn:"1 / -1",...enter(frame,40),display:"grid",gridTemplateColumns:"1fr auto 1fr",alignItems:"center",gap:24,padding:"20px 28px",borderRadius:20,background:"rgba(255,255,255,.82)",border:`1px solid ${palette.border}`}}><span style={{color:palette.muted,fontSize:22,fontWeight:800}}>abrir cientos de facturas</span><span style={{color:palette.violet,fontSize:32,fontWeight:900}}>→ IA →</span><span style={{color:palette.green,fontSize:22,fontWeight:850,textAlign:"right"}}>revisar solo excepciones</span></div></div>;
};

const MlVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  return <div style={{marginTop:42}}><Flow items={slide.items ?? []} frame={frame} accent="blue" compact/><div style={{...enter(frame,50),marginTop:26,display:"flex",justifyContent:"center",gap:14}}><Tag accent="green">adelantado</Tag><Tag accent="blue">normal</Tag><Tag accent="amber">retrasado</Tag></div></div>;
};

const VisionVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  return <div style={{marginTop:30,display:"grid",gridTemplateColumns:"1.25fr .75fr",gap:28}}><Card style={{position:"relative",height:350,overflow:"hidden",background:"linear-gradient(180deg,#DDEAFF 0 52%,#C7C1B2 52%)"}}><div style={{position:"absolute",left:110,bottom:70,width:170,height:160,background:"#B5BBC7",clipPath:"polygon(0 35%,50% 0,100% 35%,100% 100%,0 100%)"}}/><div style={{position:"absolute",left:360,bottom:70,width:250,height:210,background:"#AAB3C4",clipPath:"polygon(0 25%,55% 0,100% 28%,100% 100%,0 100%)"}}/><div style={{position:"absolute",left:392,top:88,width:108,height:126,border:`4px solid ${palette.green}`,opacity:appear(frame,20)}}><span style={{position:"absolute",left:-4,top:-31,padding:"4px 9px",background:palette.green,color:"white",fontSize:14,fontWeight:900}}>CASCO 96%</span></div><div style={{position:"absolute",left:190,top:156,width:96,height:116,border:`4px solid ${palette.violet}`,opacity:appear(frame,28)}}><span style={{position:"absolute",left:-4,top:-31,padding:"4px 9px",background:palette.violet,color:"white",fontSize:14,fontWeight:900}}>PERSONA</span></div></Card><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>{slide.items?.map((item,index)=><div key={item} style={{...enter(frame,12+index*7),display:"grid",placeItems:"center",borderRadius:18,background:index===1?palette.mint:"white",border:`1px solid ${index===1?palette.green:palette.border}`,color:index===1?palette.green:palette.text,fontSize:21,fontWeight:850,textTransform:"capitalize"}}>{item}</div>)}</div></div>;
};

const GuacamayaVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  return <div style={{marginTop:28,display:"grid",gridTemplateColumns:"1.1fr .9fr",gap:28}}><Card style={{position:"relative",height:350,overflow:"hidden",background:"linear-gradient(145deg,#0E4E45,#1C8A63 55%,#86C76F)"}}><div style={{position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(255,255,255,.13) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.13) 1px,transparent 1px)",backgroundSize:"44px 44px"}}/>{[[22,28],[58,18],[74,62],[32,72]].map((p,index)=><div key={index} style={{position:"absolute",left:`${p[0]}%`,top:`${p[1]}%`,width:18,height:18,borderRadius:"50%",background:index===2?"#F4C64D":"white",boxShadow:`0 0 0 ${10+index*5}px rgba(255,255,255,.12)`,opacity:appear(frame,12+index*7)}}/>)}<div style={{position:"absolute",left:32,bottom:28,color:"white",fontSize:19,fontWeight:850}}>SATÉLITE · AUDIO · CÁMARAS</div></Card><div style={{display:"grid",gap:18}}>{slide.metrics?.map((metric,index)=><MetricCard compact key={metric.value} metric={metric} frame={frame} delay={16+index*9}/>)}</div></div>;
};

const AgentLadderVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  const widths=[68,84,100]; const tones:Accent[]=["navy","blue","green"];
  return <div style={{marginTop:34,display:"grid",gap:16,alignItems:"end"}}>{slide.items?.map((item,index)=>{const [name,detail]=item.split(" · ");const tone=accentMap[tones[index]];return <div key={item} style={{...enter(frame,10+index*9),width:`${widths[index]}%`,margin:"0 auto",padding:"22px 28px",display:"flex",alignItems:"center",justifyContent:"space-between",borderRadius:20,background:tone.soft,border:`1px solid ${tone.color}35`,color:tone.color}}><strong style={{fontSize:28}}>{name}</strong><span style={{fontSize:21,fontWeight:750}}>{detail}</span></div>})}</div>;
};

const MultiagentVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame = useCurrentFrame();
  const positions = [[50, 0], [85, 36], [68, 78], [32, 78], [15, 36]];
  return (
    <div style={{ position: "relative", margin: "28px auto 0", width: 900, height: 410 }}>
      {slide.items?.map((item, index) => (
        <div
          key={item}
          style={{
            position: "absolute",
            left: `${positions[index][0]}%`,
            top: `${positions[index][1]}%`,
            translate: "-50% 0",
            ...enter(frame, 10 + index * 7),
            width: index === 0 ? 210 : 185,
            minHeight: index === 0 ? 100 : 82,
            display: "grid",
            placeItems: "center",
            borderRadius: 22,
            background: index === 0 ? gradientText : "white",
            color: index === 0 ? "white" : palette.text,
            border: index === 0 ? "none" : `1px solid ${palette.border}`,
            boxShadow: shadow,
            fontSize: index === 0 ? 24 : 20,
            fontWeight: 850,
            textTransform: "capitalize",
          }}
        >
          {item}
        </div>
      ))}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "48%",
          translate: "-50% -50%",
          width: 410,
          height: 210,
          border: `2px dashed ${palette.lavender}`,
          borderRadius: "50%",
          opacity: appear(frame, 22),
        }}
      />
    </div>
  );
};

const MaturityVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame=useCurrentFrame(); const widths=[62,80,100]; const accents:Accent[]=["navy","blue","green"];
  return <div style={{marginTop:38,display:"flex",alignItems:"end",justifyContent:"center",gap:18,height:330}}>{slide.items?.map((item,index)=>{const [name,detail]=item.split(" · ");const tone=accentMap[accents[index]];return <div key={item} style={{...enter(frame,10+index*9),width:`${widths[index]/3}%`,height:170+index*70,padding:26,borderRadius:"24px 24px 8px 8px",background:tone.soft,border:`1px solid ${tone.color}35`,display:"flex",flexDirection:"column",justifyContent:"space-between"}}><strong style={{color:tone.color,fontSize:28}}>{name}</strong><span style={{color:palette.muted,fontSize:19,lineHeight:1.35,fontWeight:700}}>{detail}</span></div>})}</div>;
};

const LearningVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame=useCurrentFrame(); const icons=["◫","⌁","◎","↗"];
  return <div style={{marginTop:40,display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:18}}>{slide.items?.map((item,index)=><Card key={item} style={{...enter(frame,10+index*7),minHeight:260,padding:26,display:"flex",flexDirection:"column",justifyContent:"space-between",background:index===3?palette.mint:"rgba(255,255,255,.9)"}}><span style={{color:index===3?palette.green:palette.violet,fontSize:42,fontWeight:900}}>{icons[index]}</span><strong style={{color:index===3?palette.green:palette.text,fontSize:24,lineHeight:1.25,textTransform:"capitalize"}}>{item}</strong></Card>)}</div>;
};

const SupportVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame=useCurrentFrame(); const accents:Accent[]=["violet","green","blue","navy","amber","green"];
  return <div style={{marginTop:36,display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>{slide.items?.map((item,index)=>{const tone=accentMap[accents[index]];return <div key={item} style={{...enter(frame,10+index*5),minHeight:116,padding:"22px 24px",borderRadius:20,background:tone.soft,border:`1px solid ${tone.color}28`,color:tone.color,display:"flex",alignItems:"center",gap:16,fontSize:21,fontWeight:850}}><span style={{width:34,height:34,display:"grid",placeItems:"center",borderRadius:"50%",background:tone.color,color:"white",fontSize:15}}>{String(index+1).padStart(2,"0")}</span>{item}</div>})}</div>;
};

const OutcomesVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame=useCurrentFrame();
  return <div style={{marginTop:28,display:"grid",gridTemplateColumns:".8fr 1.2fr",gap:28}}><Card style={{...enter(frame,10),padding:28,minHeight:350,background:palette.text,color:"white"}}><span style={{color:palette.lavender,fontSize:18,fontWeight:850}}>SKILL PASSPORT</span><div style={{marginTop:34,display:"flex",gap:14,flexWrap:"wrap"}}>{["Prompt","Automation","Agents","BIM + IA"].map((x,i)=><span key={x} style={{padding:"14px 18px",borderRadius:999,background:i===3?palette.green:"rgba(255,255,255,.10)",border:"1px solid rgba(255,255,255,.16)",fontSize:19,fontWeight:850}}>{x} ✓</span>)}</div><div style={{marginTop:42,height:12,borderRadius:999,background:"rgba(255,255,255,.14)",overflow:"hidden"}}><div style={{width:`${82*appear(frame,26,38)}%`,height:"100%",background:`linear-gradient(90deg,${palette.blue},${palette.green})`}}/></div><div style={{marginTop:12,color:"#C8CDE0",fontSize:18,fontWeight:750}}>Nivel 6 · 4 insignias verificadas</div></Card><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>{slide.items?.map((item,index)=><div key={item} style={{...enter(frame,14+index*5),padding:"20px 22px",borderRadius:18,background:index===5?palette.mint:"white",border:`1px solid ${index===5?palette.green:palette.border}`,color:index===5?palette.green:palette.text,fontSize:20,fontWeight:850}}><span style={{color:index===5?palette.green:palette.lavender,marginRight:10}}>✓</span>{item}</div>)}</div></div>;
};

const CoverVisual: React.FC<SceneProps> = ({ slide }) => {
  const frame=useCurrentFrame();
  return <div style={{marginTop:40,display:"grid",gridTemplateColumns:"1.1fr .9fr",alignItems:"center",gap:50}}><div style={{...enter(frame,8)}}><div style={{display:"flex",gap:12,flexWrap:"wrap"}}>{slide.tags?.map((tag,index)=><Tag key={tag} accent={index===2?"green":index===1?"blue":"violet"}>{tag}</Tag>)}</div></div><div style={{position:"relative",height:340}}>{[300,220,140].map((size,index)=><div key={size} style={{position:"absolute",inset:"50% auto auto 50%",translate:"-50% -50%",width:size*appear(frame,15+index*8),height:size*appear(frame,15+index*8),borderRadius:"50%",border:`2px solid ${[palette.lavender,palette.blue,palette.green][index]}88`,background:`${[palette.lavender,palette.blue,palette.green][index]}12`}}/>)}<div style={{position:"absolute",inset:"50% auto auto 50%",translate:"-50% -50%",color:palette.text,fontSize:56,fontWeight:900,letterSpacing:"-.06em"}}>IA</div>{["mercado","profesión","empresa"].map((x,i)=><span key={x} style={{position:"absolute",left:58+i*120,top:48+i*98,color:[palette.violet,palette.blue,palette.green][i],fontSize:18,fontWeight:850,textTransform:"uppercase"}}>{x}</span>)}</div></div>;
};

const Visual: React.FC<SceneProps> = (props) => {
  switch (props.slide.visual) {
    case "cover": return <CoverVisual {...props} />;
    case "adoption": return <AdoptionVisual {...props} />;
    case "skills": case "peru": return <MetricsVisual {...props} />;
    case "aec": return <AecVisual {...props} />;
    case "definition": return <DefinitionVisual {...props} />;
    case "taxonomy": return <TaxonomyVisual {...props} />;
    case "modes": return <ModesVisual {...props} />;
    case "chess": return <ChessVisual {...props} />;
    case "opportunities": return <OpportunityVisual {...props} />;
    case "prompt": return <PromptVisual {...props} />;
    case "assistants": return <AssistantsVisual {...props} />;
    case "knowledge": return <KnowledgeVisual {...props} />;
    case "research": return <ResearchVisual {...props} />;
    case "vibe": return <VibeVisual {...props} />;
    case "loop": return <LoopVisual {...props} />;
    case "automation": return <AutomationVisual {...props} />;
    case "automation-tools": return <ToolCardsVisual {...props} />;
    case "business": return <BusinessVisual {...props} />;
    case "projects": return <ProjectsVisual {...props} />;
    case "skanska": return <SkanskaVisual {...props} />;
    case "ml": return <MlVisual {...props} />;
    case "vision": return <VisionVisual {...props} />;
    case "guacamaya": return <GuacamayaVisual {...props} />;
    case "agent-ladder": return <AgentLadderVisual {...props} />;
    case "multiagent": return <MultiagentVisual {...props} />;
    case "maturity": return <MaturityVisual {...props} />;
    case "learning": return <LearningVisual {...props} />;
    case "support": return <SupportVisual {...props} />;
    case "outcomes": return <OutcomesVisual {...props} />;
  }
};

const Scene: React.FC<SceneProps> = (props) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily, color: palette.text }}>
      <Background frame={frame} />
      <BrandChrome {...props} />
      <div style={{ position: "absolute", left: 88, right: 88, top: 142, bottom: 86 }}>
        <SlideTitle slide={props.slide} frame={frame} wide={props.slide.visual === "cover" || props.slide.visual === "skills"} />
        <Visual {...props} />
      </div>
      <Source slide={props.slide} />
    </AbsoluteFill>
  );
};

export const AecodeIAPresentation: React.FC<AecodeIAPresentationProps> = ({ assetBasePath }) => (
  <AssetBaseContext.Provider value={assetBasePath}>
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      {SCENES.map((scene, index) => (
        <Sequence key={scene.id} name={`${String(index + 1).padStart(2, "0")} · ${scene.label}`} from={scene.start} durationInFrames={scene.duration}>
          <Scene slide={SLIDES[index]} duration={scene.duration} index={index} />
        </Sequence>
      ))}
    </AbsoluteFill>
  </AssetBaseContext.Provider>
);

export { DURATION_IN_FRAMES };
