import '@fontsource-variable/manrope'
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion'

export const ESSENTIAL20_INTRO_FPS = 30
export const ESSENTIAL20_INTRO_DURATION = 12 * ESSENTIAL20_INTRO_FPS
export const ESSENTIAL20_WIDTH = 1920
export const ESSENTIAL20_HEIGHT = 1080

const palette = {
  paper: 'oklch(0.965 0.014 88)',
  white: 'oklch(0.992 0.006 88)',
  ink: 'oklch(0.255 0.058 265)',
  muted: 'oklch(0.49 0.035 269)',
  rule: 'oklch(0.83 0.024 288)',
  accent: 'oklch(0.52 0.15 288)',
  accentStrong: 'oklch(0.41 0.15 288)',
  accentSoft: 'oklch(0.94 0.035 288)',
}

const acts = [
  ['01', 'Fundamentos', 'Qué es y cómo aprende'],
  ['02', 'Lenguaje', 'Cómo interpreta contexto'],
  ['03', 'Acción', 'Cómo recupera y actúa'],
  ['04', 'Confianza', 'Cómo gobernar y crear valor'],
] as const

const clamp = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
}

export function Essential20Intro() {
  const frame = useCurrentFrame()

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.paper,
        color: palette.ink,
        fontFamily: 'Manrope Variable, Manrope, Arial, sans-serif',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 44,
          border: `1px solid ${palette.rule}`,
        }}
      />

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
          opacity: interpolate(frame, [0, 24], [0, 1], {
            ...clamp,
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              width: 54,
              height: 54,
              padding: 10,
              gap: 5,
              backgroundColor: palette.ink,
            }}
          >
            {[15, 24, 34].map((height, index) => (
              <div
                key={height}
                style={{
                  width: 8,
                  height,
                  backgroundColor: index === 2 ? palette.accent : palette.white,
                }}
              />
            ))}
          </div>
          <div>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: 3 }}>AECODE</div>
            <div style={{ marginTop: 4, color: palette.muted, fontSize: 16, fontWeight: 600, letterSpacing: 1.4 }}>
              DIPLOMADO IA APLICADA AL SECTOR AEC
            </div>
          </div>
        </div>
        <div style={{ color: palette.accentStrong, fontSize: 22, fontWeight: 750 }}>12 s · apertura editorial</div>
      </header>

      <section
        style={{
          position: 'absolute',
          top: 210,
          left: 92,
          width: 980,
          opacity: interpolate(frame, [10, 54, 88, 112], [0, 1, 1, 0], {
            ...clamp,
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: `0 ${interpolate(frame, [10, 54], [38, 0], {
            ...clamp,
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          })}px`,
        }}
      >
        <div style={{ color: palette.accentStrong, fontSize: 24, fontWeight: 800, letterSpacing: 3 }}>
          IA · 20 CONCEPTOS ESENCIALES
        </div>
        <h1
          style={{
            margin: '26px 0 0',
            maxWidth: 940,
            fontSize: 114,
            fontWeight: 650,
            letterSpacing: -5,
            lineHeight: 0.93,
          }}
        >
          De la idea al sistema que decide.
        </h1>
        <p style={{ margin: '34px 0 0', maxWidth: 780, color: palette.muted, fontSize: 34, lineHeight: 1.35 }}>
          Un mapa para entender, cuestionar y aplicar IA con evidencia en proyectos AEC.
        </p>
      </section>

      <div
        style={{
          position: 'absolute',
          top: 242,
          right: 92,
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 250px)',
          gap: 12,
          opacity: interpolate(frame, [74, 108, 184, 206], [0, 1, 1, 0], {
            ...clamp,
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        {acts.map(([number, title, description], index) => {
          const localStart = 78 + index * 10
          return (
            <article
              key={number}
              style={{
                minHeight: 220,
                padding: 24,
                border: `1px solid ${index === 3 ? palette.accent : palette.rule}`,
                backgroundColor: index === 3 ? palette.accentSoft : palette.white,
                opacity: interpolate(frame, [localStart, localStart + 24], [0, 1], {
                  ...clamp,
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                }),
                translate: `0 ${interpolate(frame, [localStart, localStart + 24], [24, 0], {
                  ...clamp,
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                })}px`,
              }}
            >
              <span style={{ color: palette.accent, fontSize: 20, fontWeight: 800 }}>{number}</span>
              <strong style={{ display: 'block', marginTop: 42, fontSize: 31, fontWeight: 720 }}>{title}</strong>
              <p style={{ margin: '10px 0 0', color: palette.muted, fontSize: 21, lineHeight: 1.35 }}>{description}</p>
            </article>
          )
        })}
      </div>

      <section
        style={{
          position: 'absolute',
          left: 92,
          right: 92,
          top: 266,
          opacity: interpolate(frame, [212, 236, 288, 308], [0, 1, 1, 0], {
            ...clamp,
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <div style={{ color: palette.accentStrong, fontSize: 23, fontWeight: 800, letterSpacing: 3 }}>
          EL LOOP DE CRITERIO
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            marginTop: 32,
            border: `1px solid ${palette.rule}`,
            backgroundColor: palette.white,
          }}
        >
          {['Concepto', 'Pregunta', 'Decisión', 'Evidencia', 'Regla mental'].map((label, index) => (
            <div
              key={label}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: 310,
                padding: 30,
                borderRight: index < 4 ? `1px solid ${palette.rule}` : undefined,
                backgroundColor: index === 3 ? palette.accentSoft : palette.white,
                opacity: interpolate(frame, [216 + index * 8, 240 + index * 8], [0.24, 1], {
                  ...clamp,
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                }),
              }}
            >
              <span style={{ color: palette.accent, fontSize: 18, fontWeight: 800 }}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <strong style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.15 }}>{label}</strong>
              <span style={{ color: palette.muted, fontSize: 19 }}>
                {['Entender', 'Contrastar', 'Elegir', 'Verificar', 'Recordar'][index]}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section
        style={{
          position: 'absolute',
          inset: '250px 92px 120px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          opacity: interpolate(frame, [312, 338], [0, 1], {
            ...clamp,
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <div style={{ color: palette.accentStrong, fontSize: 24, fontWeight: 800, letterSpacing: 3 }}>
          UNA TESIS POR ESCENA
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 24 }}>
          <h2 style={{ maxWidth: 1260, margin: 0, fontSize: 96, fontWeight: 650, letterSpacing: -4, lineHeight: 1 }}>
            Entender para decidir.<br />Decidir para construir.
          </h2>
          <div
            style={{
              display: 'grid',
              placeItems: 'center',
              width: 190,
              height: 190,
              border: `2px solid ${palette.accent}`,
              borderRadius: '50%',
              color: palette.accentStrong,
              fontSize: 50,
              fontWeight: 800,
            }}
          >
            20
          </div>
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
        <span>4 actos · 4 checkpoints · 20 decisiones</span>
      </footer>
    </AbsoluteFill>
  )
}
