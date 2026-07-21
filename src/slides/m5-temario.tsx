/* =========================== M5 · EL TEMARIO ============================ */
import { st, Head, SectionSlide, SourceNote } from '../deck/primitives'
import FlashSlide from '../deck/Flash'
import { FLASH } from './flashes'
import { Table, Tline } from './visuals'
import type { Entry } from './types'

function Malla() {
  return (
    <>
      <Head eyebrow="Temario · vista completa" title="La malla en un vistazo"
        lead="Nueve bloques, 86 horas lectivas — cada uno cierra con un caso de desarrollo, no con un examen." />
      <div className="tbl-compacta">
      <Table
        head={['Bloque', 'Horas', 'Caso de desarrollo']}
        hotCol={1}
        rows={[
          ['1 · IA Introducción', '10 h', 'Mapa de oportunidades AI-AEC'],
          ['2 · Machine Learning', '6 h', 'Clasificar avance de obra (normal / retrasado / adelantado)'],
          ['3 · Computer Vision', '12 h', 'Detector de EPP con YOLOv11'],
          ['4 · Asistentes de IA', '6 h', 'Asistente BIM con la Guía BIM Nacional'],
          ['5 · IA Productividad', '6 h', 'Banco de prompts por rol AEC'],
          ['6 · IA en Proyectos', '12 h', 'Gestión de proyectos automatizada'],
          ['7 · IA Investigación', '6 h', 'Plan de investigación con IA'],
          ['8 · IA No Programadores', '16 h', 'Automatiza tu día a día (Make / n8n)'],
          ['9 · IA Python', '12 h', 'Proyecto Python + IA sobre un caso AEC real'],
        ]}
      />
      </div>
      <SourceNote>Currículum del Diplomado IA AEC · AECODE 2026 — 86 h lectivas; ~100 h de experiencia total con talleres, prácticas y proyecto final.</SourceNote>
    </>
  )
}

function Bloques15() {
  const cards: Array<[string, string, string, string, string]> = [
    ['nx-v', '🧠', 'B1 · 10 h', 'Fundamentos', 'Qué es y qué NO es IA · historia de Turing a GPT · subcampos con casos AEC.'],
    ['nx-b', '📊', 'B2 · 6 h', 'Machine Learning', 'El ciclo completo: datos → modelo → métrica → despliegue.'],
    ['nx-g', '👁️', 'B3 · 12 h', 'Computer Vision', 'YOLOv11 en Colab: EPP, grietas, maquinaria y avance de obra.'],
    ['nx-v', '💬', 'B4 · 6 h', 'Asistentes', 'Chatbot vs asistente vs agente · RAG · construyes tu asistente experto.'],
    ['nx-b', '⚡', 'B5 · 6 h', 'Productividad', 'Prompt engineering serio · batalla de asistentes por evidencia.'],
  ]
  return (
    <>
      <Head eyebrow="Temario · bloques 1-5" title="De cero a asistentes"
        lead="La primera mitad construye la base con herramientas reales — y en el bloque 3 entrenas un modelo propio." />
      <div className="nx-grid nx-g3 up" style={st(1)}>
        {cards.map((c, i) => (
          <article className={`nx-card ${c[0]}`} key={c[2]} style={st(i + 1)}>
            <span className="nx-kbadge">{c[2]}</span>
            <span className="nx-ic" aria-hidden="true">{c[1]}</span>
            <h3>{c[3]}</h3>
            <p>{c[4]}</p>
          </article>
        ))}
      </div>
      <SourceNote>Currículum del Diplomado IA AEC · AECODE 2026.</SourceNote>
    </>
  )
}

function Bloques69() {
  const cards: Array<[string, string, string, string, string]> = [
    ['nx-v', '🏗️', 'B6 · 12 h', 'IA en Proyectos', 'Estructural · BIM con Hypar, Speckle y add-ins · PMI Infinity.'],
    ['nx-b', '🔬', 'B7 · 6 h', 'Investigación', 'Elicit · NotebookLM · Zotero · redacción con trazabilidad.'],
    ['nx-g', '🔁', 'B8 · 16 h', 'No Programadores', 'Make · n8n · monitoreo de obra · vibe coding (V0, Claude Code).'],
    ['nx-v', '🐍', 'B9 · 12 h', 'Python', 'De cero a las APIs de OpenAI y Anthropic, aplicadas a un caso AEC.'],
  ]
  return (
    <>
      <Head eyebrow="Temario · bloques 6-9" title="Del proyecto al código"
        lead="La segunda mitad aplica y escala: proyectos, investigación, automatización sin código y programación con IA." />
      <div className="nx-grid nx-g4 up" style={st(1)}>
        {cards.map((c, i) => (
          <article className={`nx-card ${c[0]}`} key={c[2]} style={st(i + 1)}>
            <span className="nx-kbadge">{c[2]}</span>
            <span className="nx-ic" aria-hidden="true">{c[1]}</span>
            <h3>{c[3]}</h3>
            <p>{c[4]}</p>
          </article>
        ))}
      </div>
      <SourceNote>Currículum del Diplomado IA AEC · AECODE 2026.</SourceNote>
    </>
  )
}

function Ruta() {
  return (
    <>
      <Head eyebrow="Temario · la ruta" title="La ruta en el tiempo"
        lead="De la sesión 0 al diploma: cada etapa produce evidencia — y el proyecto final se implementa en TU trabajo." />
      <Tline items={[
        { y: 'Hoy', t: 'Sesión 0', d: 'Diagnóstico honesto + tu primer prompt profesional.' },
        { y: 'Fase 1', t: 'Bloques 1-5', d: 'Fundamentos y herramientas: ML, visión, asistentes.' },
        { y: 'Fase 2', t: 'Bloques 6-9', d: 'Aplicación y automatización: proyectos, flujos, Python.' },
        { y: 'Fase 3', t: 'Proyecto final', d: 'Implementable en TU trabajo, con métrica de impacto.', hot: true },
        { y: 'Meta', t: 'Diploma', d: 'Portafolio de evidencias + skill passport verificable.' },
      ]} />
      <p className="nx-quote up" style={st(6)}>El proyecto final no es una monografía: es una <b>implementación real en tu propio trabajo</b>, con una métrica de antes y después.</p>
    </>
  )
}

export const m5: Entry[] = [
  {
    id: 'd5', num: '', title: 'Módulo 05 · El temario completo',
    node: <SectionSlide eyebrow="Módulo 05" title="El temario completo"
      lead="~100 horas de experiencia: 9 bloques con talleres y un caso de desarrollo AEC en cada uno."
      chips={['9 bloques', 'talleres prácticos', 'proyecto final']} />,
    note: 'Transición: ya saben CÓMO se aprende — ahora el QUÉ. Anuncia la estructura: 9 bloques, ~100 horas de experiencia total, y cada bloque termina con un caso de desarrollo desplegable. Pide que ubiquen mentalmente el bloque que más les llama: lo van a nombrar al cierre.',
  },
  {
    id: 'malla', num: '1', title: 'La malla en un vistazo', node: <Malla />,
    note: 'Transparencia total con las horas: 86 lectivas, ~100 de experiencia con talleres y proyecto final — todo sale del currículum oficial. Recorre la columna de casos de desarrollo, no la de temas: un mapa de oportunidades, un clasificador de avance, un detector de EPP, un asistente BIM. Aclara que el orden narrativo de las sesiones no siempre sigue el número de bloque.',
  },
  {
    id: 'bloques-1-5', num: '2', title: 'Bloques 1-5: de cero a asistentes', node: <Bloques15 />,
    note: 'Recorre los cinco bloques en 2 minutos — el detalle vive en el PDF del currículum que reciben hoy. Destaca el hito del bloque 3: ENTRENAN un modelo real propio (YOLOv11 en Colab), no miran una demo. Y en el bloque 4 cada uno construye su asistente experto con documentos propios.',
  },
  {
    id: 'bloques-6-9', num: '3', title: 'Bloques 6-9: del proyecto al código', node: <Bloques69 />,
    note: 'B8 es el favorito de quien no programa: 16 horas de automatizaciones reales con Make y n8n, sin escribir código — más vibe coding con V0 y Claude Code. B9 es el salto para quien quiere construir en serio: de cero en Python hasta consumir las APIs de OpenAI y Anthropic en un caso AEC real. Pregunta rápida: ¿quiénes se ven en B8 y quiénes en B9?',
  },
  {
    id: 'ruta', num: '4', title: 'La ruta en el tiempo', node: <Ruta />,
    note: 'Cierra el módulo con la línea de tiempo completa: hoy se diagnostican, las fases 1 y 2 construyen habilidades, y el hito caliente es el proyecto final. Insiste: el proyecto final no es una monografía — es una implementación real en su propio trabajo, con métrica de impacto medible. El diploma llega con portafolio y skill passport, no solo con un papel.',
  },
  {
    id: 'flash-temario', num: '⚡', title: 'Flash · Qué produce cada bloque', node: <FlashSlide item={FLASH.temario} />,
    note: 'Quiz de consolidación del módulo: la respuesta correcta es B — cada bloque produce un caso de desarrollo AEC desplegable. Refuerza la idea al revelar: la unidad de progreso del diplomado no es la clase vista sino el entregable funcionando. Con esto queda armado el puente al módulo 6: ver ese destino corriendo en producción.',
  },
]
