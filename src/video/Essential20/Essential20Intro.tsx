import '@fontsource-variable/manrope'
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'

export const ESSENTIAL20_INTRO_FPS = 30
export const ESSENTIAL20_INTRO_DURATION = 10 * ESSENTIAL20_INTRO_FPS
export const ESSENTIAL20_WIDTH = 1920
export const ESSENTIAL20_HEIGHT = 1080

const colors = {
  bg: '#0E1121',
  surface: '#15182E',
  surfaceSoft: '#222341',
  ink: '#EEF3F8',
  muted: '#A2B4CB',
  rule: 'rgba(166, 167, 255, 0.28)',
  accent: '#A6A7FF',
  violet: '#6D12E3',
  green: '#55C982',
}

const clamp = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
}

const ease = Easing.bezier(0.16, 1, 0.3, 1)

const visible = (frame: number, start: number, hold: number, end: number) => interpolate(
  frame,
  [start, start + 14, hold, end],
  [0, 1, 1, 0],
  { ...clamp, easing: ease },
)

function Step({ number, label, active }: { number: string; label: string; active: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: active }}>
      <span style={{
        display: 'grid', placeItems: 'center', width: 42, height: 42, borderRadius: 999,
        border: `1px solid ${colors.rule}`, color: colors.accent, fontSize: 15, fontWeight: 800,
      }}>{number}</span>
      <strong style={{ color: active > 0.7 ? colors.ink : colors.muted, fontSize: 19, fontWeight: 650 }}>{label}</strong>
    </div>
  )
}

export function Essential20Intro({ assetBase }: { assetBase?: string }) {
  const frame = useCurrentFrame()
  const base = assetBase ? assetBase.replace(/\/?$/, '/') : undefined
  const logoSrc = base ? `${base}aecode/logo-white.webp` : staticFile('aecode/logo-white.webp')
  const photoSrc = base ? `${base}aecode/learning/rag-evidence-desk.webp` : staticFile('aecode/learning/rag-evidence-desk.webp')
  const first = interpolate(frame, [0, 60, 76], [1, 1, 0], { ...clamp, easing: ease })
  const second = visible(frame, 66, 128, 144)
  const third = visible(frame, 134, 210, 226)
  const fourth = interpolate(frame, [216, 236], [0, 1], { ...clamp, easing: ease })
  const activeStep = Math.min(3, Math.floor(frame / 72))

  return (
    <AbsoluteFill style={{ background: colors.bg, color: colors.ink, fontFamily: 'Manrope, Arial, sans-serif', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 42, border: `1px solid ${colors.rule}`, borderRadius: 22 }} />
      <div style={{
        position: 'absolute', width: 760, height: 760, left: -360, top: -380,
        borderRadius: 999, background: `radial-gradient(circle, rgba(109,18,227,.22), transparent 68%)`,
      }} />

      <header style={{
        position: 'absolute', top: 76, left: 92, right: 92, display: 'flex', alignItems: 'center',
        paddingBottom: 24, borderBottom: `1px solid ${colors.rule}`,
      }}>
        {assetBase ? (
          // eslint-disable-next-line @remotion/warn-native-media-tag
          <img src={logoSrc} alt="AECODE" width={270} height={64} decoding="async" draggable={false} style={{ objectFit: 'contain', objectPosition: 'left center' }} />
        ) : (
          <Img src={logoSrc} width={270} height={64} style={{ objectFit: 'contain', objectPosition: 'left center' }} />
        )}
      </header>

      <section style={{ position: 'absolute', inset: '208px 92px 156px', opacity: first }}>
        <div style={{ color: colors.accent, fontSize: 21, fontWeight: 800, letterSpacing: 3 }}>01 · PREGUNTA</div>
        <h1 style={{ maxWidth: 1500, margin: '30px 0 0', fontSize: 110, fontWeight: 530, letterSpacing: -5.5, lineHeight: 0.96 }}>
          ¿Qué hace que una<br />respuesta sea confiable?
        </h1>
        <p style={{ maxWidth: 960, margin: '36px 0 0', color: colors.muted, fontSize: 31, lineHeight: 1.4 }}>
          No memorices una definición: identifica el criterio que separa dos alternativas plausibles.
        </p>
      </section>

      <section style={{ position: 'absolute', inset: '222px 92px 156px', display: 'grid', gridTemplateColumns: '0.84fr 1.16fr', gap: 70, opacity: second }}>
        <div>
          <div style={{ color: colors.accent, fontSize: 21, fontWeight: 800, letterSpacing: 3 }}>02 · ELIGE</div>
          <h2 style={{ margin: '25px 0 0', fontSize: 76, fontWeight: 520, letterSpacing: -3.4, lineHeight: 1 }}>Decide antes<br />de girar.</h2>
          <p style={{ margin: '30px 0 0', color: colors.muted, fontSize: 27, lineHeight: 1.42 }}>La fricción de elegir convierte información en aprendizaje activo.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, alignSelf: 'center' }}>
          {['A · Suena técnica', 'B · Usa evidencia', 'C · Automatiza pasos', 'D · Muestra datos'].map((label, index) => (
            <div key={label} style={{
              minHeight: 144, padding: 24, borderRadius: 16,
              border: `1px solid ${index === 1 ? colors.accent : colors.rule}`,
              background: index === 1 ? colors.surfaceSoft : colors.surface,
              opacity: interpolate(frame, [76 + index * 6, 102 + index * 6], [0.25, 1], { ...clamp, easing: ease }),
            }}>
              <strong style={{ fontSize: 27, fontWeight: 600 }}>{label}</strong>
              <span style={{ display: 'block', marginTop: 28, color: colors.muted, fontSize: 18 }}>{index === 1 ? 'criterio verificable' : 'opción plausible'}</span>
            </div>
          ))}
        </div>
      </section>

      <section style={{ position: 'absolute', inset: '220px 92px 154px', display: 'grid', gridTemplateColumns: '0.92fr 1.08fr', gap: 60, opacity: third }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ color: colors.accent, fontSize: 21, fontWeight: 800, letterSpacing: 3 }}>03 · COMPRENDE</div>
          <h2 style={{ margin: '26px 0 0', fontSize: 74, fontWeight: 520, letterSpacing: -3.1, lineHeight: 1 }}>El reverso explica<br />todo el razonamiento.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', marginTop: 34, gap: 10 }}>
            {['Definición simple', 'Respuesta correcta', 'Cada distractor', 'Regla mental'].map((label, index) => (
              <div key={label} style={{ padding: 16, borderLeft: `3px solid ${index === 1 ? colors.green : colors.accent}`, background: colors.surface }}>
                <span style={{ color: colors.muted, fontSize: 18 }}>{String(index + 1).padStart(2, '0')}</span>
                <strong style={{ display: 'block', marginTop: 7, fontSize: 22 }}>{label}</strong>
              </div>
            ))}
          </div>
        </div>
        <div style={{ alignSelf: 'center', padding: 32, border: `1px solid ${colors.rule}`, borderRadius: 20, background: colors.surface }}>
          <span style={{ color: colors.green, fontSize: 18, fontWeight: 800, letterSpacing: 2 }}>RESPUESTA CORRECTA</span>
          <h3 style={{ margin: '20px 0 0', fontSize: 42, fontWeight: 580, lineHeight: 1.18 }}>La evidencia se recupera antes de redactar.</h3>
          <p style={{ margin: '22px 0 0', color: colors.muted, fontSize: 23, lineHeight: 1.45 }}>Una salida convincente no basta: debe poder abrirse la fuente y revisar el fragmento usado.</p>
        </div>
      </section>

      <section style={{ position: 'absolute', inset: '206px 92px 150px', display: 'grid', gridTemplateColumns: '0.82fr 1.18fr', gap: 74, opacity: fourth }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ color: colors.accent, fontSize: 21, fontWeight: 800, letterSpacing: 3 }}>04 · APLICA</div>
          <h2 style={{ margin: '26px 0 0', fontSize: 88, fontWeight: 520, letterSpacing: -4.2, lineHeight: 0.98 }}>20 conceptos.<br />Criterio para decidir.</h2>
          <p style={{ margin: '30px 0 0', color: colors.muted, fontSize: 28, lineHeight: 1.4 }}>De fundamentos a gobernanza, con ejemplos transferibles al sector AEC.</p>
        </div>
        <div style={{ position: 'relative', alignSelf: 'stretch', overflow: 'hidden', borderRadius: 20 }}>
          {assetBase ? (
            // eslint-disable-next-line @remotion/warn-native-media-tag
            <img src={photoSrc} alt="" width={1600} height={900} decoding="async" draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <Img src={photoSrc} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          )}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(14,17,33,.88), transparent 58%)' }} />
          <strong style={{ position: 'absolute', left: 32, right: 32, bottom: 30, fontSize: 25, fontWeight: 650 }}>Pregunta → elige → comprende → aplica</strong>
        </div>
      </section>

      <footer style={{
        position: 'absolute', left: 92, right: 92, bottom: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        paddingTop: 20, borderTop: `1px solid ${colors.rule}`,
      }}>
        <div style={{ display: 'flex', gap: 34 }}>
          {['Pregunta', 'Elige', 'Comprende', 'Aplica'].map((label, index) => <Step key={label} number={String(index + 1).padStart(2, '0')} label={label} active={index === activeStep ? 1 : 0.38} />)}
        </div>
        <span style={{ color: colors.muted, fontSize: 18, fontWeight: 650 }}>{String(Math.min(20, Math.floor(frame / 15) + 1)).padStart(2, '0')} / 20</span>
      </footer>
    </AbsoluteFill>
  )
}
