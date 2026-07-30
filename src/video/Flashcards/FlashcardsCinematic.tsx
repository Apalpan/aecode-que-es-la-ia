import '@fontsource-variable/inter'
import '@fontsource-variable/manrope'
import { createContext, useContext } from 'react'
import type { ReactNode } from 'react'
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
} from 'remotion'
import { z } from 'zod'

export const FLASHCARDS_FPS = 30
export const FLASHCARDS_WIDTH = 1920
export const FLASHCARDS_HEIGHT = 1080
export const FLASHCARDS_INTRO_DURATION = 24 * FLASHCARDS_FPS
export const FLASHCARDS_RECAP_DURATION = 12 * FLASHCARDS_FPS

export const cinematicSchema = z.object({
  variant: z.enum(['intro', 'recap']),
  score: z.number().min(0).max(100),
  assetBasePath: z.string().optional(),
  levelScores: z.object({
    basico: z.number().min(0).max(100),
    intermedio: z.number().min(0).max(100),
    avanzado: z.number().min(0).max(100),
    experto: z.number().min(0).max(100),
  }),
  levelCoverage: z.object({
    basico: z.boolean(),
    intermedio: z.boolean(),
    avanzado: z.boolean(),
    experto: z.boolean(),
  }),
})

export type CinematicProps = z.infer<typeof cinematicSchema>

const COLORS = {
  paper: '#f6f6f8',
  surface: '#ffffff',
  ink: '#202231',
  soft: '#525a78',
  muted: '#737b9a',
  line: '#d8d8e8',
  violet: '#4a3ac1',
  violetSoft: '#ebe9fb',
  green: '#17b14e',
  danger: '#c9444c',
  navy: '#17192e',
}

const FONT = 'Inter Variable, Inter, Arial, sans-serif'
const DISPLAY = 'Manrope Variable, Manrope, Arial, sans-serif'
const AssetBaseContext = createContext<string | undefined>(undefined)

function useCinematicAsset(path: string): string {
  const basePath = useContext(AssetBaseContext)
  if (!basePath) return staticFile(path)
  return `${basePath.endsWith('/') ? basePath : `${basePath}/`}${path}`
}

function eased(frame: number, input: [number, number], output: [number, number]): number {
  return interpolate(frame, input, output, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  })
}

function enter(frame: number, delay = 0): number {
  return spring({ frame: frame - delay, fps: FLASHCARDS_FPS, config: { damping: 18, stiffness: 120, mass: 0.75 } })
}

function Scene({ children, noExit = false }: { children: ReactNode; noExit?: boolean }) {
  const frame = useCurrentFrame()
  const opacity = noExit
    ? eased(frame, [0, 18], [0, 1])
    : interpolate(frame, [0, 16, 164, 180], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>
}

function PaperBackground() {
  const frame = useCurrentFrame()
  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: COLORS.paper }}>
      <AbsoluteFill
        style={{
          opacity: 0.54,
          backgroundImage: `linear-gradient(${COLORS.line}66 1px, transparent 1px), linear-gradient(90deg, ${COLORS.line}66 1px, transparent 1px)`,
          backgroundSize: '72px 72px',
          translate: `${eased(frame, [0, 720], [0, -30])}px ${eased(frame, [0, 720], [0, -18])}px`,
        }}
      />
      <div style={{ position: 'absolute', top: -360, right: -220, width: 980, height: 980, borderRadius: '50%', opacity: 0.14, scale: eased(frame, [0, 720], [0.9, 1.08]), background: `radial-gradient(circle, ${COLORS.violet} 0%, transparent 68%)` }} />
      <div style={{ position: 'absolute', inset: 42, border: `1px solid ${COLORS.line}`, borderRadius: 34 }} />
    </AbsoluteFill>
  )
}

function BrandBar({ section, current, total }: { section: string; current: number; total: number }) {
  const assetBasePath = useContext(AssetBaseContext)
  const logo = useCinematicAsset('aecode/logo-light.webp')
  return (
    <div style={{ position: 'absolute', top: 68, left: 82, right: 82, zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
        {assetBasePath ? (
          // Player web: evita el warning de decode de <Img>; el renderer mantiene <Img> y espera el asset.
          // eslint-disable-next-line @remotion/warn-native-media-tag
          <img src={logo} alt="AECODE" width={238} height={56} decoding="async" draggable={false} style={{ width: 238, height: 'auto' }} />
        ) : (
          <Img src={logo} style={{ width: 238, height: 'auto' }} />
        )}
        <span style={{ width: 1, height: 34, background: COLORS.line }} />
        <span style={{ fontFamily: DISPLAY, fontSize: 21, fontWeight: 750, letterSpacing: '0.13em', textTransform: 'uppercase', color: COLORS.soft }}>{section}</span>
      </div>
      <span style={{ fontFamily: DISPLAY, fontSize: 27, fontWeight: 780, color: COLORS.ink, fontVariantNumeric: 'tabular-nums' }}>{String(current).padStart(2, '0')} <b style={{ color: COLORS.line }}>/ {String(total).padStart(2, '0')}</b></span>
    </div>
  )
}

function EditorialLabel({ children }: { children: ReactNode }) {
  return <span style={{ display: 'block', fontFamily: DISPLAY, fontSize: 23, fontWeight: 780, letterSpacing: '0.17em', textTransform: 'uppercase', color: COLORS.violet }}>{children}</span>
}

const ARCHITECTURE = [
  { name: 'IA', note: 'campo amplio' },
  { name: 'ML', note: 'aprende patrones' },
  { name: 'DL', note: 'redes profundas' },
  { name: 'GenAI', note: 'crea contenido' },
  { name: 'LLM', note: 'lenguaje' },
]

function ArchitectureStack() {
  const frame = useCurrentFrame()
  return (
    <div style={{ position: 'relative', width: 690, height: 690 }}>
      {ARCHITECTURE.map((item, index) => {
        const progress = enter(frame, 18 + index * 10)
        const inset = index * 57
        return (
          <div
            key={item.name}
            style={{
              position: 'absolute',
              inset,
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'flex-end',
              padding: 22,
              opacity: progress,
              scale: 0.9 + progress * 0.1,
              border: `${index === ARCHITECTURE.length - 1 ? 3 : 1}px solid ${index === ARCHITECTURE.length - 1 ? COLORS.violet : COLORS.line}`,
              borderRadius: 72 - index * 10,
              background: index === ARCHITECTURE.length - 1 ? COLORS.violet : `${COLORS.surface}${index === 0 ? '88' : 'E8'}`,
              boxShadow: index === ARCHITECTURE.length - 1 ? '0 32px 80px -44px rgba(74,58,193,.8)' : undefined,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'flex-end', gap: 10 }}>
              <strong style={{ fontFamily: DISPLAY, fontSize: index === ARCHITECTURE.length - 1 ? 42 : 31, color: index === ARCHITECTURE.length - 1 ? COLORS.surface : COLORS.ink }}>{item.name}</strong>
              <span style={{ maxWidth: 130, fontFamily: FONT, fontSize: 16, lineHeight: 1.1, color: index === ARCHITECTURE.length - 1 ? COLORS.violetSoft : COLORS.muted }}>{item.note}</span>
            </div>
          </div>
        )
      })}
      <div style={{ position: 'absolute', left: 52, bottom: 48, display: 'flex', alignItems: 'center', gap: 12, opacity: enter(frame, 78) }}>
        <span style={{ width: 42, height: 1, background: COLORS.violet }} />
        <span style={{ fontFamily: FONT, fontSize: 19, color: COLORS.soft }}>Cada capa agrega capacidad, no magia.</span>
      </div>
    </div>
  )
}

function IntroArchitecture() {
  const frame = useCurrentFrame()
  return (
    <Scene>
      <BrandBar section="Arquitectura de comprensión" current={1} total={4} />
      <div style={{ position: 'absolute', left: 88, top: 250, width: 870 }}>
        <div style={{ opacity: enter(frame, 4), translate: `0 ${(1 - enter(frame, 4)) * 28}px` }}><EditorialLabel>20 conceptos conectados</EditorialLabel></div>
        <h1 style={{ margin: '28px 0 0', opacity: enter(frame, 12), translate: `0 ${(1 - enter(frame, 12)) * 46}px`, fontFamily: DISPLAY, fontSize: 108, lineHeight: 0.94, letterSpacing: '-0.058em', color: COLORS.ink }}>
          No memorices<br />siglas. <span style={{ color: COLORS.violet }}>Entiende<br />el sistema.</span>
        </h1>
        <p style={{ maxWidth: 690, margin: '34px 0 0', opacity: enter(frame, 36), fontFamily: FONT, fontSize: 30, lineHeight: 1.46, color: COLORS.soft }}>De inteligencia artificial a modelos de lenguaje: primero ubica cada concepto en el mapa.</p>
      </div>
      <div style={{ position: 'absolute', right: 102, top: 218 }}><ArchitectureStack /></div>
    </Scene>
  )
}

const SYSTEM_LAYERS = [
  { number: '01', name: 'Modelo', note: 'aprende' },
  { number: '02', name: 'Contexto', note: 'interpreta' },
  { number: '03', name: 'Evidencia', note: 'respalda' },
  { number: '04', name: 'Herramientas', note: 'actúan' },
  { number: '05', name: 'Control', note: 'verifica' },
]

function IntroSystem() {
  const frame = useCurrentFrame()
  const line = eased(frame, [30, 136], [0, 100])
  return (
    <Scene>
      <BrandBar section="Mapa del sistema" current={2} total={4} />
      <div style={{ position: 'absolute', left: 88, right: 88, top: 220 }}>
        <EditorialLabel>Del modelo aislado al sistema que decide</EditorialLabel>
        <h2 style={{ maxWidth: 1420, margin: '22px 0 0', fontFamily: DISPLAY, fontSize: 79, lineHeight: 1, letterSpacing: '-0.048em', color: COLORS.ink }}>La confiabilidad aparece en las conexiones.</h2>
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 18, marginTop: 92 }}>
          <div style={{ position: 'absolute', left: 86, right: 86, top: 72, height: 3, borderRadius: 3, background: COLORS.line, overflow: 'hidden' }}><span style={{ display: 'block', width: `${line}%`, height: '100%', background: COLORS.violet }} /></div>
          {SYSTEM_LAYERS.map((layer, index) => {
            const progress = enter(frame, 22 + index * 15)
            const active = line >= index * 24
            return (
              <div key={layer.name} style={{ position: 'relative', zIndex: 1, minHeight: 330, padding: '28px 25px', opacity: progress, translate: `0 ${(1 - progress) * 46}px`, border: `1px solid ${active ? COLORS.violet : COLORS.line}`, borderRadius: 24, background: active ? COLORS.violetSoft : COLORS.surface }}>
                <span style={{ fontFamily: FONT, fontSize: 16, fontWeight: 780, letterSpacing: '0.13em', color: COLORS.violet }}>{layer.number}</span>
                <div style={{ display: 'grid', placeItems: 'center', width: 42, height: 42, marginTop: 24, border: `2px solid ${active ? COLORS.violet : COLORS.line}`, borderRadius: '50%', background: COLORS.surface }}><i style={{ width: 12, height: 12, borderRadius: '50%', background: active ? COLORS.violet : COLORS.line }} /></div>
                <strong style={{ display: 'block', marginTop: 82, fontFamily: DISPLAY, fontSize: 36, letterSpacing: '-0.025em', color: COLORS.ink }}>{layer.name}</strong>
                <span style={{ display: 'block', marginTop: 8, fontFamily: FONT, fontSize: 21, color: COLORS.soft }}>{layer.note}</span>
              </div>
            )
          })}
        </div>
        <p style={{ marginTop: 32, fontFamily: FONT, fontSize: 24, color: COLORS.soft }}>Sin evidencia y control, una respuesta convincente sigue siendo solo una hipótesis.</p>
      </div>
    </Scene>
  )
}

const RAG_STEPS = [
  { label: 'Pregunta', detail: '¿Qué exige la norma?' },
  { label: 'Embeddings', detail: 'buscar por significado' },
  { label: 'Fragmentos', detail: 'sección 4.2 · 7.1' },
  { label: 'Respuesta', detail: 'síntesis + citas' },
]

function IntroRag() {
  const frame = useCurrentFrame()
  return (
    <Scene>
      <BrandBar section="Conocimiento verificable" current={3} total={4} />
      <div style={{ position: 'absolute', left: 88, top: 228, width: 610 }}>
        <EditorialLabel>RAG · buscar antes de redactar</EditorialLabel>
        <h2 style={{ margin: '24px 0 0', fontFamily: DISPLAY, fontSize: 82, lineHeight: 0.98, letterSpacing: '-0.05em', color: COLORS.ink }}>Una buena respuesta muestra de dónde viene.</h2>
        <p style={{ margin: '28px 0 0', fontFamily: FONT, fontSize: 29, lineHeight: 1.5, color: COLORS.soft }}>Tokens representan. Embeddings localizan. El modelo conecta. Las citas permiten verificar.</p>
      </div>
      <div style={{ position: 'absolute', right: 88, top: 218, width: 1050, height: 706, padding: 38, border: `1px solid ${COLORS.line}`, borderRadius: 32, background: `${COLORS.surface}EE`, boxShadow: '0 36px 90px -56px rgba(32,34,49,.45)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: FONT, fontSize: 17, fontWeight: 780, letterSpacing: '0.13em', textTransform: 'uppercase', color: COLORS.muted }}>Flujo de evidencia</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, fontFamily: FONT, fontSize: 17, color: COLORS.green }}><i style={{ width: 9, height: 9, borderRadius: '50%', background: COLORS.green }} /> grounded</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginTop: 78 }}>
          {RAG_STEPS.map((step, index) => {
            const progress = enter(frame, 18 + index * 24)
            return (
              <div key={step.label} style={{ position: 'relative', minHeight: 310, padding: 22, opacity: progress, translate: `${(1 - progress) * 30}px 0`, border: `1px solid ${index === 3 ? COLORS.violet : COLORS.line}`, borderRadius: 20, background: index === 3 ? COLORS.violetSoft : COLORS.paper }}>
                <span style={{ fontFamily: DISPLAY, fontSize: 17, fontWeight: 780, color: COLORS.violet }}>{String(index + 1).padStart(2, '0')}</span>
                <strong style={{ display: 'block', marginTop: 90, fontFamily: DISPLAY, fontSize: 31, color: COLORS.ink }}>{step.label}</strong>
                <span style={{ display: 'block', marginTop: 10, fontFamily: FONT, fontSize: 18, lineHeight: 1.42, color: COLORS.soft }}>{step.detail}</span>
                {index < RAG_STEPS.length - 1 && <span style={{ position: 'absolute', zIndex: 2, top: 144, right: -22, display: 'grid', placeItems: 'center', width: 30, height: 30, border: `1px solid ${COLORS.violet}`, borderRadius: '50%', color: COLORS.violet, background: COLORS.surface, fontFamily: FONT }}>→</span>}
              </div>
            )
          })}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', gap: 24, marginTop: 24, padding: '18px 22px', opacity: enter(frame, 116), borderLeft: `4px solid ${COLORS.green}`, borderRadius: 14, background: '#eaf7ee' }}>
          <span style={{ fontFamily: FONT, fontSize: 21, color: COLORS.ink }}>“La sección 4.2 exige registro trazable…”</span>
          <b style={{ fontFamily: FONT, fontSize: 17, color: COLORS.green }}>[Norma · p. 18]</b>
        </div>
      </div>
    </Scene>
  )
}

const AGENT_STEPS = ['Observar', 'Razonar', 'Actuar', 'Verificar', 'Memoria']

function AgentLoop() {
  const frame = useCurrentFrame()
  const rotation = eased(frame, [0, 180], [0, 28])
  return (
    <div style={{ position: 'relative', width: 620, height: 620 }}>
      <div style={{ position: 'absolute', inset: 104, border: `2px dashed ${COLORS.violet}`, borderRadius: '50%', rotate: `${rotation}deg` }} />
      <div style={{ position: 'absolute', inset: 188, display: 'grid', placeItems: 'center', borderRadius: '50%', background: COLORS.navy, boxShadow: '0 34px 80px -45px rgba(23,25,46,.8)' }}>
        <div style={{ textAlign: 'center' }}><strong style={{ display: 'block', fontFamily: DISPLAY, fontSize: 43, color: COLORS.surface }}>Agente</strong><span style={{ fontFamily: FONT, fontSize: 18, color: COLORS.violetSoft }}>objetivo + estado</span></div>
      </div>
      {AGENT_STEPS.map((step, index) => {
        const angle = -90 + index * 72
        const radius = 250
        const x = 310 + Math.cos((angle * Math.PI) / 180) * radius
        const y = 310 + Math.sin((angle * Math.PI) / 180) * radius
        const progress = enter(frame, 12 + index * 13)
        return (
          <div key={step} style={{ position: 'absolute', left: x - 72, top: y - 35, display: 'grid', placeItems: 'center', width: 144, height: 70, opacity: progress, scale: 0.85 + progress * 0.15, border: `1px solid ${index === 3 ? COLORS.green : COLORS.line}`, borderRadius: 999, color: index === 3 ? COLORS.green : COLORS.ink, background: COLORS.surface, fontFamily: DISPLAY, fontSize: 20, fontWeight: 720 }}>{step}</div>
        )
      })}
    </div>
  )
}

function IntroAgent() {
  const frame = useCurrentFrame()
  return (
    <Scene noExit>
      <BrandBar section="Activación" current={4} total={4} />
      <div style={{ position: 'absolute', left: 98, top: 218 }}><AgentLoop /></div>
      <div style={{ position: 'absolute', right: 108, top: 252, width: 915 }}>
        <EditorialLabel>Modelo + contexto + herramientas + control</EditorialLabel>
        <h2 style={{ margin: '28px 0 0', opacity: enter(frame, 10), fontFamily: DISPLAY, fontSize: 96, lineHeight: 0.96, letterSpacing: '-0.056em', color: COLORS.ink }}>Comprender IA es saber <span style={{ color: COLORS.violet }}>cuándo confiar.</span></h2>
        <p style={{ maxWidth: 760, margin: '34px 0 0', opacity: enter(frame, 36), fontFamily: FONT, fontSize: 29, lineHeight: 1.5, color: COLORS.soft }}>Responde, visualiza el modelo mental, analiza el error y transfiere el concepto a una decisión AEC.</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 50, opacity: enter(frame, 70) }}>
          <span style={{ padding: '19px 32px', borderRadius: 999, color: COLORS.surface, background: COLORS.violet, fontFamily: DISPLAY, fontSize: 23, fontWeight: 780 }}>Comenzar laboratorio →</span>
          <span style={{ fontFamily: FONT, fontSize: 20, color: COLORS.muted }}>20 conceptos · 4 niveles · 1 sistema</span>
        </div>
      </div>
    </Scene>
  )
}

function IntroComposition() {
  return (
    <AbsoluteFill>
      <PaperBackground />
      <Sequence durationInFrames={180}><IntroArchitecture /></Sequence>
      <Sequence from={180} durationInFrames={180}><IntroSystem /></Sequence>
      <Sequence from={360} durationInFrames={180}><IntroRag /></Sequence>
      <Sequence from={540} durationInFrames={180}><IntroAgent /></Sequence>
    </AbsoluteFill>
  )
}

const SCORE_LABELS = [
  ['basico', 'Distinguir'],
  ['intermedio', 'Comprender'],
  ['avanzado', 'Conectar'],
  ['experto', 'Gobernar'],
] as const

function ScoreOrbit({ score }: { score: number }) {
  const frame = useCurrentFrame()
  const shownScore = Math.round(eased(frame, [10, 98], [0, score]))
  const circumference = 2 * Math.PI * 190
  const label = score >= 80 ? 'Dominado' : score >= 60 ? 'En progreso' : 'Reforzar'
  return (
    <div style={{ position: 'relative', display: 'grid', placeItems: 'center', width: 440, height: 440 }}>
      <svg width="440" height="440" viewBox="0 0 440 440" aria-label={`${shownScore} por ciento`}>
        <circle cx="220" cy="220" r="190" fill={COLORS.surface} stroke={COLORS.line} strokeWidth="16" />
        <circle cx="220" cy="220" r="190" fill="none" stroke={COLORS.violet} strokeWidth="16" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - shownScore / 100)} transform="rotate(-90 220 220)" />
      </svg>
      <div style={{ position: 'absolute', display: 'grid', placeItems: 'center' }}>
        <strong style={{ fontFamily: DISPLAY, fontSize: 104, letterSpacing: '-0.065em', color: COLORS.ink, fontVariantNumeric: 'tabular-nums' }}>{shownScore}%</strong>
        <span style={{ marginTop: -10, fontFamily: FONT, fontSize: 19, fontWeight: 780, letterSpacing: '0.14em', textTransform: 'uppercase', color: COLORS.violet }}>{label}</span>
      </div>
    </div>
  )
}

function RecapComposition({ score, levelScores, levelCoverage }: Omit<CinematicProps, 'variant'>) {
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  const ending = eased(frame, [durationInFrames - 86, durationInFrames - 24], [0, 1])
  const coveredScores = SCORE_LABELS.filter(([key]) => levelCoverage[key])
  const weakest = coveredScores.reduce((current, item) => levelScores[item[0]] < levelScores[current[0]] ? item : current, coveredScores[0] ?? SCORE_LABELS[0])
  return (
    <AbsoluteFill>
      <PaperBackground />
      <BrandBar section="Diagnóstico de criterio" current={20} total={20} />
      <div style={{ position: 'absolute', left: 92, right: 92, top: 230, display: 'grid', gridTemplateColumns: '470px 1fr', alignItems: 'center', gap: 92, opacity: 1 - ending, translate: `${-ending * 28}px 0` }}>
        <ScoreOrbit score={score} />
        <div>
          <EditorialLabel>Tu mapa no termina en una nota</EditorialLabel>
          <h2 style={{ maxWidth: 1040, margin: '20px 0 40px', fontFamily: DISPLAY, fontSize: 73, lineHeight: 1, letterSpacing: '-0.048em', color: COLORS.ink }}>Muestra dónde ya decides con criterio.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            {SCORE_LABELS.map(([key, name], index) => {
              const value = levelScores[key]
              const covered = levelCoverage[key]
              const height = covered ? eased(frame, [36 + index * 12, 108 + index * 12], [0, value]) : 0
              return (
                <div key={key} style={{ minHeight: 310, padding: 20, opacity: covered ? 1 : 0.5, border: `1px solid ${COLORS.line}`, borderRadius: 19, background: COLORS.surface }}>
                  <div style={{ position: 'relative', overflow: 'hidden', height: 150, borderRadius: 12, background: COLORS.paper }}><span style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: `${height}%`, background: `linear-gradient(${COLORS.violet}, ${COLORS.violetSoft})` }} /></div>
                  <span style={{ display: 'block', marginTop: 20, fontFamily: FONT, fontSize: 15, fontWeight: 780, letterSpacing: '0.12em', color: COLORS.muted }}>{String(index + 1).padStart(2, '0')}</span>
                  <strong style={{ display: 'block', marginTop: 6, fontFamily: DISPLAY, fontSize: 25, color: COLORS.ink }}>{name}</strong>
                  <b style={{ display: 'block', marginTop: 8, fontFamily: DISPLAY, fontSize: 26, color: covered ? COLORS.violet : COLORS.muted }}>{covered ? `${Math.round(height)}%` : 'No evaluado'}</b>
                </div>
              )
            })}
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', opacity: ending, scale: 0.96 + ending * 0.04, textAlign: 'center' }}>
        <div>
          <EditorialLabel>Siguiente mejor decisión</EditorialLabel>
          <h2 style={{ maxWidth: 1390, margin: '32px auto 0', fontFamily: DISPLAY, fontSize: 104, lineHeight: 0.98, letterSpacing: '-0.055em', color: COLORS.ink }}>Refuerza <span style={{ color: COLORS.violet }}>{weakest[1].toLowerCase()}</span>.<br />Aplica lo dominado.</h2>
          <p style={{ marginTop: 40, fontFamily: FONT, fontSize: 27, color: COLORS.soft }}>El progreso profesional empieza cuando puedes explicar por qué.</p>
        </div>
      </div>
    </AbsoluteFill>
  )
}

export function FlashcardsCinematic({ assetBasePath, ...props }: CinematicProps) {
  return (
    <AssetBaseContext.Provider value={assetBasePath}>
      {props.variant === 'recap'
        ? <RecapComposition score={props.score} levelScores={props.levelScores} levelCoverage={props.levelCoverage} />
        : <IntroComposition />}
    </AssetBaseContext.Provider>
  )
}
