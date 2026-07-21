import '@fontsource-variable/inter'
import '@fontsource-variable/manrope'
import { createContext, useContext } from 'react'
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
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

function Scene({ children }: { children: React.ReactNode }) {
  return <AbsoluteFill>{children}</AbsoluteFill>
}

function PaperBackground() {
  const frame = useCurrentFrame()
  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: COLORS.paper }}>
      <AbsoluteFill
        style={{
          opacity: 0.65,
          backgroundImage: `linear-gradient(${COLORS.line}55 1px, transparent 1px), linear-gradient(90deg, ${COLORS.line}55 1px, transparent 1px)`,
          backgroundSize: '72px 72px',
          translate: `${eased(frame, [0, 720], [0, -28])}px ${eased(frame, [0, 720], [0, -18])}px`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: -240,
          right: -160,
          width: 820,
          height: 820,
          borderRadius: '50%',
          opacity: 0.18,
          scale: eased(frame, [0, 720], [0.92, 1.08]),
          background: `radial-gradient(circle, ${COLORS.violet} 0%, transparent 68%)`,
        }}
      />
      <div style={{ position: 'absolute', inset: 42, border: `1px solid ${COLORS.line}`, borderRadius: 34 }} />
    </AbsoluteFill>
  )
}

function BrandBar({ section, current, total }: { section: string; current: number; total: number }) {
  const logo = useCinematicAsset('aecode/logo-light.png')
  return (
    <div style={{ position: 'absolute', top: 70, left: 82, right: 82, display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
        <Img src={logo} style={{ width: 238, height: 'auto' }} />
        <span style={{ width: 1, height: 34, background: COLORS.line }} />
        <span style={{ fontFamily: DISPLAY, fontSize: 22, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: COLORS.soft }}>{section}</span>
      </div>
      <span style={{ fontFamily: DISPLAY, fontSize: 28, fontWeight: 750, color: COLORS.ink, fontVariantNumeric: 'tabular-nums' }}>{String(current).padStart(2, '0')} <b style={{ color: COLORS.line }}>/ {String(total).padStart(2, '0')}</b></span>
    </div>
  )
}

function IntroHook() {
  const frame = useCurrentFrame()
  return (
    <Scene>
      <BrandBar section="Laboratorio IA" current={1} total={4} />
      <div style={{ position: 'absolute', left: 88, top: 245, width: 1180 }}>
        <span style={{ display: 'block', opacity: eased(frame, [4, 30], [0, 1]), translate: `0 ${eased(frame, [4, 30], [30, 0])}px`, fontFamily: DISPLAY, fontSize: 24, fontWeight: 750, letterSpacing: '0.18em', textTransform: 'uppercase', color: COLORS.violet }}>20 conceptos · una idea clara a la vez</span>
        <h1 style={{ margin: '28px 0 0', opacity: eased(frame, [12, 44], [0, 1]), translate: `0 ${eased(frame, [12, 44], [44, 0])}px`, fontFamily: DISPLAY, fontSize: 118, lineHeight: 0.96, letterSpacing: '-0.055em', color: COLORS.ink }}>
          La IA deja de ser<br /><span style={{ color: COLORS.violet }}>una caja negra.</span>
        </h1>
        <p style={{ margin: '34px 0 0', opacity: eased(frame, [28, 58], [0, 1]), fontFamily: FONT, fontSize: 34, lineHeight: 1.35, color: COLORS.soft }}>Responde. Gira. Comprende. Aplica.</p>
      </div>
      <div style={{ position: 'absolute', right: 125, bottom: 130, display: 'grid', placeItems: 'center', width: 330, height: 330, border: `1px solid ${COLORS.line}`, borderRadius: '50%', rotate: `${eased(frame, [0, 180], [0, 26])}deg` }}>
        <div style={{ display: 'grid', placeItems: 'center', width: 236, height: 236, border: `2px solid ${COLORS.violet}`, borderRadius: '50%' }}>
          <strong style={{ fontFamily: DISPLAY, fontSize: 104, letterSpacing: '-0.06em', color: COLORS.ink }}>20</strong>
          <span style={{ marginTop: -26, fontFamily: FONT, fontSize: 19, letterSpacing: '0.16em', textTransform: 'uppercase', color: COLORS.violet }}>conceptos</span>
        </div>
      </div>
    </Scene>
  )
}

const LEVELS = [
  { number: '01', name: 'Básico', line: 'Distinguir' },
  { number: '02', name: 'Intermedio', line: 'Comprender' },
  { number: '03', name: 'Avanzado', line: 'Conectar' },
  { number: '04', name: 'Experto', line: 'Gobernar' },
]

function IntroLevels() {
  const frame = useCurrentFrame()
  return (
    <Scene>
      <BrandBar section="Mapa de aprendizaje" current={2} total={4} />
      <div style={{ position: 'absolute', left: 88, right: 88, top: 230 }}>
        <p style={{ margin: 0, fontFamily: DISPLAY, fontSize: 28, fontWeight: 750, letterSpacing: '0.15em', textTransform: 'uppercase', color: COLORS.violet }}>La dificultad no cambia el lenguaje</p>
        <h2 style={{ maxWidth: 1100, margin: '24px 0 52px', fontFamily: DISPLAY, fontSize: 86, lineHeight: 1, letterSpacing: '-0.045em', color: COLORS.ink }}>Cambia la profundidad de la decisión.</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18 }}>
          {LEVELS.map((level, index) => (
            <div key={level.number} style={{ minHeight: 280, padding: 30, opacity: eased(frame, [24 + index * 14, 52 + index * 14], [0, 1]), translate: `0 ${eased(frame, [24 + index * 14, 52 + index * 14], [46, 0])}px`, border: `1px solid ${index === 3 ? COLORS.violet : COLORS.line}`, borderRadius: 24, background: index === 3 ? COLORS.violetSoft : COLORS.surface }}>
              <span style={{ fontFamily: DISPLAY, fontSize: 22, fontWeight: 750, color: COLORS.violet }}>{level.number}</span>
              <strong style={{ display: 'block', marginTop: 76, fontFamily: DISPLAY, fontSize: 42, color: COLORS.ink }}>{level.name}</strong>
              <span style={{ display: 'block', marginTop: 8, fontFamily: FONT, fontSize: 23, color: COLORS.soft }}>{level.line}</span>
              <div style={{ height: 4, marginTop: 26, borderRadius: 4, background: COLORS.line, overflow: 'hidden' }}>
                <span style={{ display: 'block', width: `${25 + index * 25}%`, height: '100%', background: COLORS.violet }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Scene>
  )
}

function IntroMechanic() {
  const frame = useCurrentFrame()
  const flip = eased(frame, [68, 120], [0, 1])
  return (
    <Scene>
      <BrandBar section="Mecánica" current={3} total={4} />
      <div style={{ position: 'absolute', left: 88, top: 230, width: 590 }}>
        <span style={{ fontFamily: DISPLAY, fontSize: 24, fontWeight: 750, letterSpacing: '0.16em', textTransform: 'uppercase', color: COLORS.violet }}>Del acierto al criterio</span>
        <h2 style={{ margin: '24px 0 0', fontFamily: DISPLAY, fontSize: 84, lineHeight: 1, letterSpacing: '-0.045em', color: COLORS.ink }}>No basta con acertar.</h2>
        <p style={{ margin: '28px 0 0', fontFamily: FONT, fontSize: 31, lineHeight: 1.48, color: COLORS.soft }}>Cada reverso explica el concepto, desmonta los distractores y aterriza una aplicación AEC.</p>
      </div>
      <div style={{ position: 'absolute', right: 100, top: 220, width: 930, height: 690, perspective: 1800 }}>
        <div style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d', rotate: `0 ${flip * 180}deg`, opacity: eased(frame, [12, 38], [0, 1]) }}>
          <div style={{ position: 'absolute', inset: 0, padding: 46, backfaceVisibility: 'hidden', border: `1px solid ${COLORS.line}`, borderRadius: 30, background: COLORS.surface, boxShadow: '0 34px 80px -48px rgba(32,34,49,.45)' }}>
            <span style={{ fontFamily: FONT, fontSize: 17, fontWeight: 750, letterSpacing: '0.14em', textTransform: 'uppercase', color: COLORS.violet }}>Concepto 12 · RAG</span>
            <strong style={{ display: 'block', maxWidth: 720, marginTop: 24, fontFamily: DISPLAY, fontSize: 48, lineHeight: 1.16, color: COLORS.ink }}>¿Cómo responder con una guía vigente y mostrar citas?</strong>
            {['A · Recordar mejor', 'B · Subir temperatura', 'C · Reentrenar', 'D · Recuperar evidencia'].map((item, index) => (
              <div key={item} style={{ marginTop: index === 0 ? 30 : 12, padding: '17px 20px', border: `1px solid ${index === 3 ? COLORS.violet : COLORS.line}`, borderRadius: 14, fontFamily: FONT, fontSize: 23, color: COLORS.soft, background: index === 3 ? COLORS.violetSoft : COLORS.paper }}>{item}</div>
            ))}
          </div>
          <div style={{ position: 'absolute', inset: 0, padding: 46, backfaceVisibility: 'hidden', rotate: '0 180deg', border: `1px solid ${COLORS.line}`, borderRadius: 30, background: COLORS.surface, boxShadow: '0 34px 80px -48px rgba(32,34,49,.45)' }}>
            <span style={{ fontFamily: FONT, fontSize: 17, fontWeight: 750, letterSpacing: '0.14em', textTransform: 'uppercase', color: COLORS.green }}>Respuesta correcta</span>
            <strong style={{ display: 'block', marginTop: 12, fontFamily: DISPLAY, fontSize: 42, color: COLORS.ink }}>D · Recuperar evidencia antes de generar</strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14, marginTop: 32 }}>
              {['Definición simple', 'Por qué funciona', 'Aplicación AEC', 'Regla para recordar'].map((item, index) => (
                <div key={item} style={{ minHeight: 126, padding: 20, border: `1px solid ${COLORS.line}`, borderRadius: 14, background: index === 3 ? COLORS.navy : COLORS.paper, color: index === 3 ? COLORS.surface : COLORS.ink }}>
                  <span style={{ fontFamily: FONT, fontSize: 16, fontWeight: 750, letterSpacing: '0.1em', textTransform: 'uppercase', color: index === 3 ? COLORS.violetSoft : COLORS.violet }}>{item}</span>
                  <p style={{ margin: '12px 0 0', fontFamily: FONT, fontSize: 20, lineHeight: 1.35 }}>Buscar primero. Redactar después.</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Scene>
  )
}

function IntroCta() {
  const frame = useCurrentFrame()
  return (
    <Scene>
      <BrandBar section="Activación" current={4} total={4} />
      <div style={{ position: 'absolute', inset: '235px 88px 110px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <span style={{ opacity: eased(frame, [8, 32], [0, 1]), fontFamily: DISPLAY, fontSize: 25, fontWeight: 750, letterSpacing: '0.18em', textTransform: 'uppercase', color: COLORS.violet }}>Tu punto de partida</span>
        <h2 style={{ maxWidth: 1300, margin: '34px 0 0', opacity: eased(frame, [18, 52], [0, 1]), scale: eased(frame, [18, 52], [0.96, 1]), fontFamily: DISPLAY, fontSize: 118, lineHeight: 0.98, letterSpacing: '-0.06em', color: COLORS.ink }}>El resultado no es una nota.<br /><span style={{ color: COLORS.violet }}>Es criterio.</span></h2>
        <div style={{ marginTop: 58, padding: '18px 34px', opacity: eased(frame, [50, 82], [0, 1]), borderRadius: 999, color: COLORS.surface, background: COLORS.violet, fontFamily: DISPLAY, fontSize: 24, fontWeight: 750 }}>Comenzar laboratorio →</div>
      </div>
    </Scene>
  )
}

function IntroComposition() {
  return (
    <AbsoluteFill>
      <PaperBackground />
      <Sequence durationInFrames={180}><IntroHook /></Sequence>
      <Sequence from={180} durationInFrames={180}><IntroLevels /></Sequence>
      <Sequence from={360} durationInFrames={180}><IntroMechanic /></Sequence>
      <Sequence from={540} durationInFrames={180}><IntroCta /></Sequence>
    </AbsoluteFill>
  )
}

const SCORE_LABELS = [
  ['basico', 'Básico'],
  ['intermedio', 'Intermedio'],
  ['avanzado', 'Avanzado'],
  ['experto', 'Experto'],
] as const

function RecapComposition({ score, levelScores }: Omit<CinematicProps, 'variant'>) {
  const frame = useCurrentFrame()
  const { durationInFrames } = useVideoConfig()
  const shownScore = Math.round(eased(frame, [14, 108], [0, score]))
  const ending = eased(frame, [durationInFrames - 74, durationInFrames - 20], [0, 1])
  const label = score >= 80 ? 'Dominado' : score >= 60 ? 'En progreso' : 'Reforzar'
  return (
    <AbsoluteFill>
      <PaperBackground />
      <BrandBar section="Diagnóstico" current={20} total={20} />
      <div style={{ position: 'absolute', left: 92, right: 92, top: 235, display: 'grid', gridTemplateColumns: '0.72fr 1.28fr', alignItems: 'center', gap: 86, opacity: 1 - ending }}>
        <div style={{ position: 'relative', display: 'grid', placeItems: 'center', width: 460, height: 460 }}>
          <svg width="460" height="460" viewBox="0 0 460 460" aria-label={`${shownScore} por ciento`}>
            <circle cx="230" cy="230" r="198" fill={COLORS.surface} stroke={COLORS.line} strokeWidth="18" />
            <circle cx="230" cy="230" r="198" fill="none" stroke={COLORS.violet} strokeWidth="18" strokeLinecap="round" strokeDasharray={2 * Math.PI * 198} strokeDashoffset={(2 * Math.PI * 198) * (1 - shownScore / 100)} transform="rotate(-90 230 230)" />
          </svg>
          <div style={{ position: 'absolute', display: 'grid', placeItems: 'center' }}>
            <strong style={{ fontFamily: DISPLAY, fontSize: 112, letterSpacing: '-0.065em', color: COLORS.ink, fontVariantNumeric: 'tabular-nums' }}>{shownScore}%</strong>
            <span style={{ marginTop: -12, fontFamily: FONT, fontSize: 20, fontWeight: 750, letterSpacing: '0.14em', textTransform: 'uppercase', color: COLORS.violet }}>{label}</span>
          </div>
        </div>
        <div>
          <span style={{ fontFamily: DISPLAY, fontSize: 24, fontWeight: 750, letterSpacing: '0.16em', textTransform: 'uppercase', color: COLORS.violet }}>Mapa de comprensión</span>
          <h2 style={{ margin: '22px 0 38px', fontFamily: DISPLAY, fontSize: 76, lineHeight: 1, letterSpacing: '-0.045em', color: COLORS.ink }}>Ya sabes dónde profundizar.</h2>
          <div style={{ display: 'grid', gap: 18 }}>
            {SCORE_LABELS.map(([key, name], index) => {
              const value = levelScores[key]
              const width = eased(frame, [54 + index * 10, 108 + index * 10], [0, value])
              return (
                <div key={key} style={{ display: 'grid', gridTemplateColumns: '170px 1fr 70px', alignItems: 'center', gap: 18 }}>
                  <span style={{ fontFamily: DISPLAY, fontSize: 23, fontWeight: 700, color: COLORS.soft }}>{name}</span>
                  <div style={{ height: 12, overflow: 'hidden', borderRadius: 12, background: COLORS.line }}><span style={{ display: 'block', width: `${width}%`, height: '100%', borderRadius: 12, background: COLORS.violet }} /></div>
                  <strong style={{ fontFamily: DISPLAY, fontSize: 24, color: COLORS.ink, fontVariantNumeric: 'tabular-nums' }}>{Math.round(width)}%</strong>
                </div>
              )
            })}
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', opacity: ending, scale: 0.96 + ending * 0.04, textAlign: 'center' }}>
        <div>
          <span style={{ fontFamily: DISPLAY, fontSize: 25, fontWeight: 750, letterSpacing: '0.18em', textTransform: 'uppercase', color: COLORS.violet }}>La siguiente iteración</span>
          <h2 style={{ maxWidth: 1280, margin: '32px auto 0', fontFamily: DISPLAY, fontSize: 108, lineHeight: 0.98, letterSpacing: '-0.055em', color: COLORS.ink }}>Refuerza lo débil.<br /><span style={{ color: COLORS.violet }}>Aplica lo dominado.</span></h2>
        </div>
      </div>
    </AbsoluteFill>
  )
}

export function FlashcardsCinematic({ assetBasePath, ...props }: CinematicProps) {
  return (
    <AssetBaseContext.Provider value={assetBasePath}>
      {props.variant === 'recap'
        ? <RecapComposition score={props.score} levelScores={props.levelScores} />
        : <IntroComposition />}
    </AssetBaseContext.Provider>
  )
}
