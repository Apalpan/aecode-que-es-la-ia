import '@fontsource-variable/manrope'
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion'

export const ESSENTIAL20_INTRO_FPS = 30
export const ESSENTIAL20_INTRO_DURATION = 12 * ESSENTIAL20_INTRO_FPS
export const ESSENTIAL20_WIDTH = 1920
export const ESSENTIAL20_HEIGHT = 1080

const palette = {
  paper: '#0E1121',
  white: '#13172F',
  ink: '#EEF3F8',
  muted: '#A2B4CB',
  rule: 'rgba(124, 126, 223, 0.42)',
  accent: '#A6A7FF',
  accentSoft: '#222341',
  primary: '#4A3AC1',
  gradient: 'linear-gradient(90deg, #4465EE, #6D12E3)',
}

const acts = [
  ['01', 'Fundamentos', 'Qué es y cómo aprende'],
  ['02', 'Lenguaje', 'Cómo interpreta contexto'],
  ['03', 'Acción', 'Cómo recupera y actúa'],
  ['04', 'Confianza', 'Cómo gobernar y crear valor'],
] as const

const pilotFields = ['Proceso', 'Entrada', 'Salida', 'Evidencia', 'Límite humano', 'Responsable', 'Métrica']

const clamp = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
}

const opacityBetween = (frame: number, points: [number, number, number, number]) => interpolate(
  frame,
  points,
  [0, 1, 1, 0],
  { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) },
)

export function Essential20Intro({ assetBase }: { assetBase?: string }) {
  const frame = useCurrentFrame()
  const logoSrc = assetBase
    ? `${assetBase.replace(/\/?$/, '/')}aecode/logo-white.webp`
    : staticFile('aecode/logo-white.webp')

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.paper,
        color: palette.ink,
        fontFamily: 'Manrope, Arial, sans-serif',
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', inset: 44, border: `1px solid ${palette.rule}` }} />

      <header
        style={{
          position: 'absolute',
          top: 78,
          left: 92,
          right: 92,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: 24,
          borderBottom: `2px solid ${palette.ink}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          {assetBase ? (
            // Player web: evita el warning de decode de <Img>; el renderer mantiene <Img> y espera el asset.
            // eslint-disable-next-line @remotion/warn-native-media-tag
            <img
              src={logoSrc}
              alt="AECODE"
              width={292}
              height={68}
              decoding="async"
              draggable={false}
              style={{ objectFit: 'contain', objectPosition: 'left center' }}
            />
          ) : (
            <Img
              src={logoSrc}
              width={292}
              height={68}
              style={{ objectFit: 'contain', objectPosition: 'left center' }}
            />
          )}
          <div style={{ height: 44, borderLeft: `1px solid ${palette.rule}` }} />
          <div style={{ color: palette.muted, fontSize: 16, fontWeight: 650, letterSpacing: 1.5 }}>
            IA APLICADA AL SECTOR AEC
          </div>
        </div>
        <div style={{ color: palette.accent, fontSize: 22, fontWeight: 750 }}>20 conceptos · interactividad ×5 · 4 checkpoints</div>
      </header>

      <section
        style={{
          position: 'absolute',
          inset: '220px 92px 130px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          opacity: interpolate(frame, [0, 70, 90], [1, 1, 0], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        <div style={{ color: palette.accent, fontSize: 24, fontWeight: 800, letterSpacing: 3 }}>LA TENSIÓN</div>
        <h1 style={{ maxWidth: 1450, margin: '28px 0 0', fontSize: 112, fontWeight: 470, letterSpacing: -5, lineHeight: 0.96 }}>
          Una respuesta convincente<br />puede estar equivocada.
        </h1>
        <p style={{ maxWidth: 1050, margin: '38px 0 0', color: palette.muted, fontSize: 34, lineHeight: 1.35 }}>
          En 30 minutos podrás distinguir 20 conceptos y diseñar un primer caso de IA confiable.
        </p>
      </section>

      <section
        style={{
          position: 'absolute',
          inset: '218px 92px 130px',
          opacity: opacityBetween(frame, [75, 90, 155, 170]),
        }}
      >
        <div style={{ color: palette.accent, fontSize: 23, fontWeight: 800, letterSpacing: 3 }}>CUATRO ACTOS</div>
        <h2 style={{ margin: '18px 0 0', fontSize: 64, fontWeight: 480, letterSpacing: -2.5 }}>Una decisión confiable se construye por capas.</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', marginTop: 52, border: `1px solid ${palette.rule}` }}>
          {acts.map(([number, title, description], index) => (
            <article
              key={number}
              style={{
                minHeight: 300,
                padding: 30,
                borderRight: index < 3 ? `1px solid ${palette.rule}` : undefined,
                backgroundColor: index === 3 ? palette.accentSoft : palette.white,
                opacity: interpolate(frame, [80 + index * 6, 100 + index * 6], [0.25, 1], { ...clamp }),
              }}
            >
              <span style={{ color: palette.accent, fontSize: 20, fontWeight: 800 }}>{number}</span>
              <strong style={{ display: 'block', marginTop: 86, fontSize: 38, fontWeight: 560 }}>{title}</strong>
              <p style={{ margin: '12px 0 0', color: palette.muted, fontSize: 22, lineHeight: 1.35 }}>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        style={{
          position: 'absolute',
          inset: '224px 92px 130px',
          opacity: opacityBetween(frame, [160, 178, 235, 250]),
        }}
      >
        <div style={{ color: palette.accent, fontSize: 23, fontWeight: 800, letterSpacing: 3 }}>EL LOOP DE CRITERIO</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', marginTop: 40, border: `1px solid ${palette.rule}`, backgroundColor: palette.white }}>
          {['Predice', 'Reduce', 'Vota', 'Explica', 'Demuestra'].map((label, index) => (
            <div
              key={label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: 400,
                padding: 32,
                borderRight: index < 4 ? `1px solid ${palette.rule}` : undefined,
                backgroundColor: index === 4 ? palette.accentSoft : palette.white,
                opacity: interpolate(frame, [166 + index * 7, 188 + index * 7], [0.2, 1], { ...clamp }),
              }}
            >
              <span style={{ color: palette.accent, fontSize: 18, fontWeight: 800 }}>{String(index + 1).padStart(2, '0')}</span>
              <strong style={{ fontSize: 36, fontWeight: 550, lineHeight: 1.1 }}>{label}</strong>
              <span style={{ color: palette.muted, fontSize: 19 }}>{['Elige', 'Pista / descarta', 'Contrasta', 'Formula', 'Valida'][index]}</span>
            </div>
          ))}
        </div>
      </section>

      <section
        style={{
          position: 'absolute',
          inset: '214px 92px 128px',
          display: 'grid',
          gridTemplateColumns: '0.8fr 1.2fr',
          alignItems: 'center',
          gap: 80,
          opacity: opacityBetween(frame, [240, 258, 300, 315]),
        }}
      >
        <div>
          <div style={{ color: palette.accent, fontSize: 23, fontWeight: 800, letterSpacing: 3 }}>RESULTADO OBSERVABLE</div>
          <h2 style={{ margin: '26px 0 0', fontSize: 82, fontWeight: 470, letterSpacing: -3.5, lineHeight: 0.98 }}>Una ficha de piloto AEC.</h2>
          <p style={{ margin: '28px 0 0', color: palette.muted, fontSize: 29, lineHeight: 1.4 }}>
            El modelo no es el producto. El proceso, la evidencia y el responsable sí.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', borderTop: `1px solid ${palette.rule}`, borderLeft: `1px solid ${palette.rule}` }}>
          {pilotFields.map((field, index) => (
            <div
              key={field}
              style={{
                minHeight: index === 6 ? 132 : 112,
                gridColumn: index === 6 ? '1 / -1' : undefined,
                padding: 22,
                borderRight: `1px solid ${palette.rule}`,
                borderBottom: `1px solid ${palette.rule}`,
                backgroundColor: index === 6 ? palette.accentSoft : palette.white,
              }}
            >
              <span style={{ color: palette.accent, fontSize: 17, fontWeight: 800 }}>{String(index + 1).padStart(2, '0')}</span>
              <strong style={{ display: 'block', marginTop: 18, fontSize: 27, fontWeight: 560 }}>{field}</strong>
            </div>
          ))}
        </div>
      </section>

      <section
        style={{
          position: 'absolute',
          inset: '230px 92px 130px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          opacity: interpolate(frame, [305, 326], [0, 1], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        <div style={{ color: palette.accent, fontSize: 24, fontWeight: 800, letterSpacing: 3 }}>CIERRE</div>
        <h2 style={{ maxWidth: 1500, margin: '28px 0 0', fontSize: 116, fontWeight: 470, letterSpacing: -5, lineHeight: 0.94 }}>
          Distingue. Verifica.<br />Diseña un piloto confiable.
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', marginTop: 48, gap: 20 }}>
          <div style={{ padding: '18px 26px', background: palette.gradient, color: palette.ink, fontSize: 25, fontWeight: 750 }}>
            Individual
          </div>
          <div style={{ padding: '18px 26px', border: `1px solid ${palette.accent}`, color: palette.accent, fontSize: 25, fontWeight: 750 }}>
            Aula
          </div>
          <span style={{ color: palette.muted, fontSize: 24 }}>5 interacciones · 4 checkpoints · evidencia editable</span>
        </div>
      </section>

      <footer
        style={{
          position: 'absolute',
          left: 92,
          right: 92,
          bottom: 76,
          display: 'flex',
          justifyContent: 'space-between',
          paddingTop: 20,
          borderTop: `1px solid ${palette.rule}`,
          color: palette.muted,
          fontSize: 18,
          fontWeight: 650,
        }}
      >
        <span>aecode.ai · aprendizaje aplicado</span>
        <span>IA · 20 conceptos esenciales</span>
      </footer>
    </AbsoluteFill>
  )
}
