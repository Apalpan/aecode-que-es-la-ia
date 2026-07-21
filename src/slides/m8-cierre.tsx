/* ==================== M8 · COMPROMISO Y CIERRE ========================== */
import AecodeLogo from '../deck/AecodeLogo'
import { st, Head, SectionSlide } from '../deck/primitives'
import { Sources } from './visuals'
import type { Entry } from './types'

function Compromiso() {
  const decisiones: Array<[string, string, string, string]> = [
    ['nx-v', '🪜', 'Mi nivel hoy', 'Me ubico con honestidad en la escalera: N0 a N4. Sin diagnóstico real no hay ruta que valga.'],
    ['nx-b', '🎯', 'Mi dolor elegido', 'El proceso que quiero transformar durante el diplomado — el mismo por el que levanté la mano en el módulo 01.'],
    ['nx-g', '⚡', 'Mi primera práctica', 'El prompt PMO aplicado a un acta real de MI trabajo esta semana — no al ejemplo del material.'],
  ]
  const chips: Array<[string, string]> = [
    ['📲', 'se entrega por el asistente de WhatsApp'],
    ['🧭', 'define tu ruta personalizada'],
    ['🔁', 'lo revisamos al abrir el bloque 1'],
  ]
  return (
    <>
      <Head eyebrow="Compromiso · 3 decisiones" title="El entregable de hoy"
        lead="Treinta segundos por decisión. Esto no es tarea: es la línea base contra la que medirás tu propio avance." />
      <div className="nx-grid nx-g3 up" style={st(1)}>
        {decisiones.map((d, i) => (
          <article className={`nx-card ${d[0]}`} key={d[2]} style={st(i + 1)}>
            <span className="nx-ic" aria-hidden="true">{d[1]}</span>
            <h3>{d[2]}</h3>
            <p>{d[3]}</p>
          </article>
        ))}
      </div>
      <div className="nx-chips up" style={st(4)}>
        {chips.map((c) => (
          <span className="nx-chip" key={c[1]}><i>{c[0]}</i> {c[1]}</span>
        ))}
      </div>
    </>
  )
}

function Fuentes() {
  return (
    <>
      <Head eyebrow="Transparencia" title="Fuentes y nivel de confianza"
        lead="Cada cifra de hoy tiene origen y nivel de confianza explícito: fuente primaria, encuesta de industria o dato interno auditado." />
      <Sources groups={[
        {
          h: 'Mercado y adopción', items: [
            { t: 'Stanford HAI · AI Index 2026', conf: 'alta' },
            { t: 'WEF · Future of Jobs 2025', conf: 'alta' },
            { t: 'Microsoft + IDC · Perú 2024', conf: 'alta' },
            { t: 'Autodesk · State of Design & Make 2025', conf: 'alta' },
            { t: 'Anthropic Economic Index 2025', conf: 'alta' },
          ],
        },
        {
          h: 'Sector AEC', items: [
            { t: 'Skanska USA · Innovation with Impact', conf: 'alta' },
            { t: 'Google DeepMind · 10 años de AlphaGo', conf: 'alta' },
            { t: 'Plan BIM Perú · D.S. 289-2019-EF', conf: 'alta' },
            { t: 'Unanet · AEC Inspire 2026 (encuesta de industria)', conf: 'media' },
            { t: 'Datagrid 2025 (encuesta de industria)', conf: 'media' },
            { t: 'Bluebeam · AEC AI Report 2025 (muestras distintas)', conf: 'media' },
          ],
        },
        {
          h: 'Operación GEN+ · AECODE (interna auditada)', items: [
            { t: 'Currículum Diplomado IA AEC · AECODE 2026', conf: 'alta' },
            { t: 'Dashboard COO · cortes jul-2026', conf: 'alta' },
            { t: 'VisionPro · benchmarks de detección', conf: 'alta' },
            { t: 'AgentFlow · métricas de ejecución', conf: 'alta' },
          ],
        },
      ]} />
    </>
  )
}

function Gracias() {
  return (
    <div className="nx-cover">
      <div className="cover">
        <AecodeLogo className="cover-mark up" style={st(0)} />
        <p className="cover-eyebrow up" style={st(1)}>Sesión 0 completada · Diplomado de IA aplicada a Ingeniería y Construcción — AECODE</p>
        <h1 className="cover-title up" style={st(2)}>
          La ventaja no será usar IA.<br />
          Será <span className="grad">entender mejor el problema</span>
        </h1>
        <p className="cover-lead up" style={st(3)}>
          …y convertirlo en un sistema inteligente. Hoy te llevas tu nivel diagnosticado, tu dolor
          elegido y tu primer prompt profesional funcionando. Esta semana: el prompt PMO sobre un
          acta real de tu trabajo.
        </p>
        <div className="cover-sign up" style={st(4)}>
          <span className="cs-name">Alejandro Palpan</span>
          <span className="cs-dot" aria-hidden="true" />
          <span className="cs-role">GEN+ · AECODE</span>
        </div>
        <div className="cover-hud up" style={st(5)} aria-hidden="true">
          <span className="ch-item"><b>Sesión 0</b> · completada</span>
          <span className="ch-sep" />
          <span className="ch-item">nos vemos en el <b>Bloque 1</b> · Fundamentos</span>
          <span className="ch-sep" />
          <span className="ch-item live"><span className="ch-dot" /> entregable por WhatsApp</span>
        </div>
      </div>
      <div className="nx-orb up" style={st(3)} aria-hidden="true">
        <span className="ring r1" /><span className="ring r2" /><span className="ring r3" />
        <span className="sat">Nivel</span>
        <span className="sat">Dolor</span>
        <span className="sat">Práctica</span>
        <span className="sat">Sistema</span>
        <span className="core"><b>Tú + IA</b><span>la habilidad</span></span>
      </div>
    </div>
  )
}

export const m8: Entry[] = [
  {
    id: 'd8', num: '', title: 'Módulo 08 · Tu compromiso',
    node: <SectionSlide eyebrow="Módulo 08" title="Tu compromiso"
      lead="La sesión 0 termina con tres decisiones tuyas — no con una despedida."
      chips={['entregable', 'fuentes', 'nos vemos en el bloque 1']} />,
    note: 'Cambia el tono a cierre: nada nuevo que aprender, solo decidir. Anuncia la estructura de los últimos minutos: el entregable de hoy, las fuentes de todo lo citado y la despedida. Deja claro que la sesión termina con un compromiso personal, no con un «gracias por venir».',
  },
  {
    id: 'compromiso', num: '1', title: 'El entregable de hoy', node: <Compromiso />,
    note: 'Compromiso público: los valientes lo dicen en voz alta o por el chat, 30 segundos por persona — nivel, dolor y primera práctica. Este diagnóstico alimenta la personalización de la ruta de cada participante en el diplomado. Recuerda el canal: se entrega por el asistente de WhatsApp y se revisa al abrir el bloque 1 — nadie parte de cero la próxima sesión.',
  },
  {
    id: 'fuentes', num: '2', title: 'Fuentes y nivel de confianza', node: <Fuentes />,
    note: 'Transparencia siempre: explica en 60 segundos la diferencia entre fuente primaria, encuesta de industria (muestras distintas — por eso confianza media) y dato interno auditado del dashboard COO. Invita a pedir cualquier fuente por WhatsApp: verificar de dónde sale una cifra es exactamente el criterio que entrenamos en el juego de auditoría.',
  },
  {
    id: 'gracias', num: '3', title: 'Cierre', node: <Gracias />,
    note: 'Cierra con energía: lee la frase central completa y déjala respirar unos segundos. Recuerda el compromiso de la semana — el prompt PMO sobre un acta real — y el canal de WhatsApp para dudas y entrega. Foto grupal si es presencial. Despedida: nos vemos en el Bloque 1 · Fundamentos.',
  },
]
