/* ==================== M1 · QUIÉNES ESTÁN AQUÍ =========================== */
import { st, Head, SectionSlide } from '../deck/primitives'
import FlashSlide from '../deck/Flash'
import { FLASH } from './flashes'
import { Stats } from './visuals'
import type { Entry } from './types'

function Presentacion() {
  const perfiles: Array<[string, string, string, string, string]> = [
    ['nx-v', '🌱', 'Junior · 0-3 años', 'Diferenciarse', 'Quiere destacar temprano y construir un portafolio con evidencia real.'],
    ['nx-b', '⚙️', 'Intermedio · 3-8 años', 'Automatizar', 'Busca automatizar sus tareas y liderar la adopción en su equipo.'],
    ['nx-g', '🧭', 'Coordinador BIM/VDC · 3-10', 'Estandarizar', 'Necesita estandarizar flujos y demostrar impacto con datos.'],
    ['nx-v', '🏢', 'Gerencia / Empresa', 'Escalar', 'Evalúa la adopción y el ROI de la IA a nivel de equipo y proyecto.'],
  ]
  return (
    <>
      <Head eyebrow="Dinámica · 5 minutos" title="Tu nombre, tu rol y la tarea que más odias"
        lead="En una frase. La tarea que odias es probablemente tu primer caso de IA." />
      <div className="nx-grid nx-g4 up" style={st(1)}>
        {perfiles.map((p, i) => (
          <article className={`nx-card ${p[0]}`} key={p[3]} style={st(i + 1)}>
            <span className="nx-ic" aria-hidden="true">{p[1]}</span>
            <span className="nx-kbadge">{p[2]}</span>
            <h3>{p[3]}</h3>
            <p>{p[4]}</p>
          </article>
        ))}
      </div>
      <div className="nx-chips up" style={st(5)}>
        {['Revit', 'AutoCAD', 'Navisworks', 'Dynamo', 'Python', 'Power BI', 'ETABS', 'Civil 3D'].map((t) => (
          <span className="nx-chip" key={t}>{t}</span>
        ))}
      </div>
    </>
  )
}

function Dolores() {
  const dolores: Array<[string, string, string]> = [
    ['📐', 'Metrados que comen semanas', 'El takeoff manual desconecta plano, costo y cronograma — y se rehace con cada cambio.'],
    ['📋', 'Actas sin compromisos', 'Reuniones que nadie convierte en acuerdos con responsable y fecha límite.'],
    ['❓', 'RFIs que rebotan', 'Consultas repetidas, incompletas o tardías entre obra y gabinete.'],
    ['📷', 'Avance por WhatsApp', 'El reporte de obra son fotos sueltas en un chat, sin datos comparables.'],
    ['🔁', 'Informes rehechos a mano', 'Valorizaciones e informes que se rearman desde cero cada mes.'],
    ['🗂️', 'Conocimiento disperso', 'La información vive en carpetas y cabezas, no en sistemas consultables.'],
  ]
  return (
    <>
      <Head eyebrow="El terreno común" title="Los dolores del sector"
        lead="¿Cuál de estos es el tuyo? Elige uno: será tu proyecto del diplomado." />
      <div className="nx-grid nx-g3 up" style={st(1)}>
        {dolores.map((d, i) => (
          <article className={`nx-card ${['nx-v', 'nx-b', 'nx-g'][i % 3]}`} key={d[1]} style={st(i + 1)}>
            <span className="nx-ic" aria-hidden="true">{d[0]}</span>
            <h3>{d[1]}</h3>
            <p>{d[2]}</p>
          </article>
        ))}
      </div>
    </>
  )
}

function Brecha() {
  return (
    <>
      <Head eyebrow="El dato que ordena todo" title="La brecha 75 → 12"
        lead="Decir que se usa IA y usarla de verdad son dos industrias distintas. Tres cifras:" />
      <Stats items={[
        { v: '75%', t: 'de firmas AEC dice usar IA en algún punto de su operación', src: 'Unanet · AEC Inspire Report 2026', ac: 'v' },
        { v: '12%', t: 'la usa de forma regular, integrada en sus procesos', src: 'Datagrid · AI in AEC 2025', ac: 'r' },
        { v: '29%', t: 'confía en la calidad de su propia data para alimentarla', src: 'Unanet · AEC Inspire Report 2026', ac: 'b' },
      ]} />
      <p className="nx-quote up" style={st(5)}>La brecha 75 → 12 no se cierra con más software. Se cierra con <b>criterio y habilidades verificables</b>.</p>
    </>
  )
}

export const m1: Entry[] = [
  {
    id: 'd1', num: '', title: 'Módulo 01 · Quiénes están aquí',
    node: <SectionSlide eyebrow="Módulo 01" title="Quiénes están aquí"
      lead="Un diplomado no lo hace el temario: lo hace la gente. Empecemos por ustedes."
      chips={['presentación', 'roles', 'dolores reales']} />,
    note: 'Transición corta: antes de hablar de IA, hablemos de quiénes están en la sala. Anuncia que este módulo es de ellos: presentación exprés, roles y los dolores reales que traen del trabajo. Todo lo que digan aquí se usa después — nada es relleno.',
  },
  {
    id: 'presentacion', num: '1', title: 'Dinámica de presentación', node: <Presentacion />,
    note: 'Ronda rápida por la sala o por el chat (5 minutos): nombre, rol y la tarea que más odias — en una frase. Anota los roles dominantes para calibrar los ejemplos del resto de la sesión. Guarda las «tareas odiadas»: se retoman en el módulo 07, porque la tarea que odias es casi siempre tu primer caso de IA. Los cuatro perfiles en pantalla son los segmentos reales de AECODE: pide que cada uno se reconozca en uno.',
  },
  {
    id: 'dolores', num: '2', title: 'Los dolores del sector', node: <Dolores />,
    note: 'Pide manos por cada dolor: ¿quién sufre metrados eternos? ¿actas sin dueño? ¿RFIs que rebotan? Deja que la sala vea que los dolores son compartidos — eso baja la defensa. Cierra pidiendo que cada uno ELIJA uno: será su proyecto del diplomado. Guarda un as bajo la manga: estos 6 dolores son reales y GEN+ tiene un agente en roadmap para cada uno — se revela en el módulo 06.',
  },
  {
    id: 'flash-frecuencia', num: '⚡', title: 'Encuesta · ¿Con qué frecuencia usas IA?', node: <FlashSlide item={FLASH.frecuencia} />,
    note: 'Encuesta a mano alzada por niveles: nunca → mensual → semanal → diaria → integrada a procesos. Cuenta manos en voz alta y anota la distribución en la pizarra o el chat: es el diagnóstico grupal instantáneo de la sala. No hay respuesta mala — esta distribución es la línea base contra la que mediremos el avance del diplomado.',
  },
  {
    id: 'brecha', num: '3', title: 'La brecha 75 → 12', node: <Brecha />,
    note: 'Este es EL argumento del diplomado: 75% dice usar IA, solo 12% la integra a sus procesos, y apenas 29% confía en su propia data. Contrasta en vivo con la encuesta que la sala acaba de hacer: ¿dónde cayó la mayoría? Remata con la frase: la brecha no se cierra con más software — se cierra con criterio y habilidades verificables. Eso es exactamente lo que viene en el módulo 02.',
  },
]
