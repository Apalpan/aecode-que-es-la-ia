/* ====================== M7 · MANOS A LA OBRA ============================ */
import { st, Head, SectionSlide, SourceNote } from '../deck/primitives'
import FlashSlide from '../deck/Flash'
import { FLASH } from './flashes'
import { AuditGame, PromptCard, Stats } from './visuals'
import type { Entry } from './types'

function PrimerPrompt() {
  const anatomia: Array<[string, string]> = [
    ['🎭', 'Rol'], ['📋', 'Contexto'], ['🎯', 'Tarea'],
    ['📐', 'Formato'], ['🚧', 'Reglas'], ['✅', 'Validación'],
  ]
  return (
    <>
      <Head eyebrow="Práctica 1 · en vivo" title="Tu primer prompt profesional"
        lead="Copia, pega y ejecuta con un acta real — o con el ejemplo del material. Un prompt profesional no es una pregunta: es una instrucción con estructura." />
      <PromptCard
        tag="copiar y pegar en ChatGPT/Claude/Gemini"
        title="Actas → compromisos (estilo PMO Agent)"
        prompt={`Actúa como PMO de un proyecto de construcción.
CONTEXTO: te pegaré el acta de una reunión de obra.
TAREA: extrae todos los compromisos y devuélvelos en una tabla con columnas:
compromiso · responsable · fecha límite · prioridad (alta/media/baja) · evidencia textual del acta.
REGLAS: no inventes datos; si falta el responsable o la fecha escribe "NO DEFINIDO";
separa hechos de suposiciones; al final resume en 3 líneas los riesgos que detectes.
Cuando estés listo, respóndeme solo: "Pega el acta".`}
      />
      <div className="nx-chips up" style={st(2)}>
        {anatomia.map((a) => (
          <span className="nx-chip" key={a[1]}><i>{a[0]}</i> {a[1]}</span>
        ))}
      </div>
    </>
  )
}

function Auditoria() {
  return (
    <>
      <Head eyebrow="El juego del criterio" title="La IA respondió esto sobre tu obra. Encuentra los 3 errores."
        lead="Le pedimos a un chatbot un informe sobre normativa y gestión BIM en el Perú. Auditemos 6 afirmaciones — así se entrena el criterio: validando, no confiando." />
      <AuditGame items={[
        {
          claim: '«El Plan BIM Perú exige BIM en proyectos públicos de manera progresiva, con hitos definidos por el MEF.»',
          error: false,
          why: 'D.S. 289-2019-EF y hoja de ruta oficial.',
        },
        {
          claim: '«BIM es obligatorio desde 2019 para TODA obra privada en el Perú.»',
          error: true,
          why: 'El mandato es para inversión pública y progresivo; lo privado adopta por mercado, no por ley.',
        },
        {
          claim: '«Un modelo de IA puede estimar metrados, pero el resultado debe validarse contra el modelo BIM y los planos.»',
          error: false,
          why: 'La validación humana es parte del flujo.',
        },
        {
          claim: '«ChatGPT consulta en tiempo real la base de datos actualizada del OSCE para verificar contratos.»',
          error: true,
          why: 'Un LLM no consulta bases externas salvo que se le conecte una herramienta; alucina si se lo pides sin conexión.',
        },
        {
          claim: '«La detección de EPP con computer vision puede correr en el borde (edge), sin enviar video a la nube.»',
          error: false,
          why: 'Es exactamente lo que hace VisionPro con <50 ms por inferencia.',
        },
        {
          claim: '«Si el chatbot cita una norma con número y año, la cita es confiable.»',
          error: true,
          why: 'Los LLMs generan citas plausibles pero inventadas; toda cita se verifica en la fuente antes de usarse.',
        },
      ]} />
    </>
  )
}

function CasoSkanska() {
  return (
    <>
      <Head eyebrow="Caso real · Skanska USA" title="Lo que ganas cuando esto escala"
        lead="El mismo patrón que acabas de ejecutar — extraer datos estructurados de documentos — convertido en workflow de empresa:" />
      <Stats items={[
        { v: '40 h', t: 'de revisión manual de facturas cada trimestre — el antes', ac: 'r' },
        { v: '10 min', t: 'con el workflow automatizado — el después', ac: 'g' },
        { v: '>90%', t: 'de precisión de extracción, con revisión humana de las excepciones', ac: 'b' },
      ]} />
      <p className="nx-quote up" style={st(4)}>No empieces por la herramienta. <b>Empieza por el problema</b> — el que elegiste hoy.</p>
      <SourceNote>Skanska USA · Innovation with Impact — IA para extraer datos de facturas; el equipo revisa solo las excepciones.</SourceNote>
    </>
  )
}

export const m7: Entry[] = [
  {
    id: 'd7', num: '', title: 'Módulo 07 · Manos a la obra',
    node: <SectionSlide eyebrow="Módulo 07" title="Manos a la obra"
      lead="Celular o laptop listos: tu primera experiencia práctica empieza ahora. 12 minutos."
      chips={['prompt profesional', 'juego de auditoría', 'caso real']} />,
    note: 'Cambio de ritmo: celulares y laptops afuera — 12 minutos de práctica real, no de teoría. Anuncia las dos dinámicas: un prompt profesional que TODOS ejecutan en vivo y un juego de auditoría para entrenar el criterio. Recuerda las «tareas odiadas» del módulo 01: aquí empiezan a resolverse.',
  },
  {
    id: 'primer-prompt', num: '1', title: 'Tu primer prompt profesional', node: <PrimerPrompt />,
    note: 'Todos lo ejecutan en vivo con un acta real propia o el ejemplo del material — 6 minutos. Recorre la anatomía con los chips: rol, contexto, tarea, formato, reglas y validación; ese orden es lo que separa un prompt profesional de una pregunta suelta. Recoge 2-3 resultados en voz alta y comenta uno bueno y uno mejorable. Cierra: este prompt es el mismo patrón del PMO Agent que corre en producción en GEN+.',
  },
  {
    id: 'auditoria', num: '2', title: 'Juego: ¿dónde se equivocó la IA?', node: <Auditoria />,
    note: 'Dinámica estrella, 6 minutos: en grupos o a mano alzada, la sala vota qué afirmaciones son error ANTES de tocar cada tarjeta. Los 3 errores enseñan las 3 fallas típicas de un LLM: exagerar una obligación normativa, asumir acceso a datos que no tiene y citar normas inventadas pero plausibles. Remate: el criterio ES la habilidad — la IA produce, tú auditas. Esa es la regla para todo el diplomado.',
  },
  {
    id: 'caso-skanska', num: '3', title: 'Lo que ganas cuando esto escala', node: <CasoSkanska />,
    note: 'Cierra el círculo de la sesión: dolor (M1) → diagnóstico (M2) → loop del criterio (M3) → método (M4) → temario (M5) → destino (M6) → primera práctica (M7). Skanska muestra el mismo patrón del prompt PMO escalado a workflow: de 40 horas trimestrales a 10 minutos, con humanos revisando solo excepciones. Remata con la frase en pantalla: no empieces por la herramienta — empieza por el problema que elegiste hoy.',
  },
  {
    id: 'flash-cierre-practica', num: '⚡', title: 'Flash · El buen primer proyecto', node: <FlashSlide item={FLASH.cierre} />,
    note: 'Última consolidación de la sesión: deja que voten antes de revelar. La respuesta correcta —el proceso más repetitivo y medible— define el criterio con el que elegirán su proyecto del diplomado. Conéctalo con la «tarea odiada» del módulo 01: casi siempre es la misma respuesta. Transición directa al compromiso final.',
  },
]
