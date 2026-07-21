/* ====================== M2 · TU DIAGNÓSTICO ============================= */
import { st, Head, SectionSlide, SourceNote, Plain } from '../deck/primitives'
import FlashSlide from '../deck/Flash'
import { FLASH } from './flashes'
import { Ladder, Table } from './visuals'
import type { Entry } from './types'

function Escalera() {
  return (
    <>
      <Head eyebrow="Diagnóstico · madurez personal" title="La escalera de madurez personal"
        lead="Cinco niveles, sin trampa: ¿dónde estás HOY? El diplomado existe para moverte hacia arriba." />
      <Ladder steps={[
        { t: 'N0 · Curioso', d: 'Probó ChatGPT; sin uso profesional.' },
        { t: 'N1 · Usuario', d: 'Prompts sueltos en tareas diarias.' },
        { t: 'N2 · Practicante', d: 'Flujos con documentos propios y validación.' },
        { t: 'N3 · Constructor', d: 'Automatiza procesos e integra herramientas.' },
        { tag: 'meta del diplomado', t: 'N4 · AI-First', d: 'Diseña sistemas y agentes; mide impacto.' },
      ]} />
      <p className="nx-quote up" style={st(6)}>El profesional valioso no es quien usa ChatGPT: es quien convierte la IA en un <b>sistema de trabajo</b>.</p>
      <SourceNote i={7}>Mapa AI · Ruta de Aprendizaje — AP Knowledge OS.</SourceNote>
    </>
  )
}

function Habilidades() {
  const skills: Array<[string, string, string, string]> = [
    ['nx-v', '🧠', 'Prompting y context engineering', 'Instrucciones, contexto y reglas para obtener salidas profesionales.'],
    ['nx-b', '📊', 'Análisis de datos de proyecto', 'De tablas, reportes y avances a decisiones con evidencia.'],
    ['nx-b', '🏗️', 'BIM + IA', 'Modelos, parámetros y automatización sobre el flujo BIM.'],
    ['nx-g', '⚙️', 'Automatización y agentes', 'Procesos que corren solos, con validación humana en el circuito.'],
    ['nx-v', '👁️', 'Computer vision / reality capture', 'La obra vista por cámaras: EPP, avance, grietas, maquinaria.'],
    ['nx-g', '📅', 'Gestión de proyectos con IA', 'Planificación, riesgos, actas y reportes asistidos por IA.'],
  ]
  return (
    <>
      <Head eyebrow="Diagnóstico · las dimensiones" title="Las 6 habilidades que vamos a medir"
        lead="No medimos herramientas: medimos TAREAS que sabes resolver. Las herramientas cambian; las tareas quedan." />
      <div className="nx-grid nx-g3 up" style={st(1)}>
        {skills.map((s, i) => (
          <article className={`nx-card ${s[0]}`} key={s[2]} style={st(i + 1)}>
            <span className="nx-ic" aria-hidden="true">{s[1]}</span>
            <h3>{s[2]}</h3>
            <p>{s[3]}</p>
          </article>
        ))}
      </div>
      <SourceNote i={8}>Estudio de Madurez IA-AEC 2026 · GEN+ (en curso) — replica la metodología del Anthropic Economic Index: se mide por tareas, no por herramientas.</SourceNote>
    </>
  )
}

function Rubrica() {
  return (
    <>
      <Head eyebrow="Rúbrica AECODE · 1-4" title="Tu diagnóstico de hoy"
        lead="La misma rúbrica con la que se validará cada skill del diplomado. Hoy la estrenas contigo." />
      <Table
        head={['Nivel', 'Qué demuestra', 'Evidencia típica']}
        hotCol={0}
        rows={[
          ['1 · Entiende', 'Explica el concepto, pero no lo aplica.', 'Quiz aprobado'],
          ['2 · Aplica con guía', 'Resuelve con acompañamiento y errores menores.', 'Ejercicio guiado'],
          ['3 · Aplica autónomo', 'Resuelve solo y documenta lo que hizo.', 'Archivo o flujo propio'],
          ['4 · Domina y enseña', 'Aplica, justifica, mejora y puede enseñarlo.', 'Proyecto desplegado'],
        ]}
      />
      <Plain i={3}>Entregable de hoy: tu matriz personal — <b>nivel actual (N0-N4) + habilidad elegida + dolor elegido</b>. Se retoma al cierre de la sesión.</Plain>
    </>
  )
}

export const m2: Entry[] = [
  {
    id: 'd2', num: '', title: 'Módulo 02 · Tu nivel real de IA',
    node: <SectionSlide eyebrow="Módulo 02" title="Tu nivel real de IA"
      lead="Sin diagnóstico honesto no hay ruta. Hoy te ubicas; el diplomado te mueve."
      chips={['5 niveles', '6 habilidades', 'rúbrica 1-4']} />,
    note: 'Transición: ya sabemos quiénes están y qué les duele — ahora toca la pregunta incómoda: ¿qué tan bueno eres HOY con IA? Anuncia las tres piezas del módulo: la escalera de 5 niveles, las 6 habilidades que se miden y la rúbrica 1-4. Pide honestidad: el diagnóstico inflado solo perjudica al que se lo inventa.',
  },
  {
    id: 'escalera', num: '1', title: 'La escalera de madurez personal', node: <Escalera />,
    note: 'Recorre los 5 niveles con un ejemplo por peldaño y pide que cada uno se autoubique a mano alzada: ¿quiénes N0? ¿N1? ¿N2 o más? Honestidad brutal: la mayoría real está entre N0 y N1 — y ESO ESTÁ BIEN, para eso existe la sesión 0. La meta del diplomado es N4: diseñar sistemas y agentes midiendo impacto. Cierra con la frase: el valioso no es quien usa ChatGPT, sino quien convierte la IA en un sistema de trabajo.',
  },
  {
    id: 'habilidades', num: '2', title: 'Las 6 habilidades a medir', node: <Habilidades />,
    note: 'Explica el porqué metodológico: se mide por TAREAS y no por herramientas — la misma lógica del Anthropic Economic Index que replica el Estudio de Madurez IA-AEC de GEN+. Revit hoy, otra cosa mañana: la herramienta caduca, la tarea resuelta queda. Estas 6 habilidades estructuran el skill passport del diplomado: cada badge que ganen colgará de una de ellas. Pregunta rápida: ¿cuál les intimida más? (suele ganar computer vision — y es de las más guiadas).',
  },
  {
    id: 'flash-velocidad', num: '⚡', title: 'Flash · La velocidad de adopción', node: <FlashSlide item={FLASH.velocidad} />,
    note: 'Quiz verdadero/falso: la IA generativa se adopta ~10 veces más rápido que cualquier tecnología del siglo XX. Deja votar antes de revelar. Al revelar, conecta con el diagnóstico que acaban de hacer: no hay tiempo para «esperar a que madure» — la ventana en la que esta habilidad es ventaja competitiva se está cerrando AHORA, más rápido que con internet o la electricidad.',
  },
  {
    id: 'rubrica', num: '3', title: 'Tu diagnóstico de hoy', node: <Rubrica />,
    note: 'Presenta la rúbrica 1-4: es la MISMA con la que se validará cada skill del diplomado, así que conviene entenderla desde hoy. Subraya la columna de evidencia: en AECODE la evidencia no es un quiz — es un archivo, un modelo, un dashboard o un flujo funcionando. Deja claro el entregable de la sesión: matriz personal con nivel N0-N4 + habilidad elegida + dolor elegido (del módulo 01). Se retoma en el cierre y define su ruta personalizada.',
  },
]
