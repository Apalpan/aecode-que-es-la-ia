/* ======================= M4 · METODOLOGÍA =============================== */
import { st, Head, SectionSlide } from '../deck/primitives'
import FlashSlide from '../deck/Flash'
import { FLASH } from './flashes'
import { Cascade, Hub } from './visuals'
import type { Entry } from './types'

function AprenderHaciendo() {
  return (
    <>
      <Head eyebrow="El método" title="El loop AECODE: aprender haciendo"
        lead="Cuatro etapas por bloque. Ninguna se salta — y ninguna termina en un examen: termina en algo que construiste." />
      <Cascade
        rows={[
          { code: 'DX', name: 'Diagnóstico', desc: 'te ubicas en la escalera', items: ['perfil', 'rol', 'dolor'], ac: 'v' },
          { code: 'SK', name: 'Skill + práctica', desc: 'cápsulas cortas y taller aplicado', items: ['caso AEC', 'herramienta', 'ejercicio'], ac: 'b' },
          { code: 'EV', name: 'Evidencia', desc: 'produces un archivo real', items: ['modelo', 'flujo', 'dashboard', 'script'], ac: 'g' },
          { code: 'VA', name: 'Validación', desc: 'rúbrica 1-4 + feedback IA y humano', items: ['badge', 'skill passport'], ac: 'w' },
        ]}
        back="cada bloque repite el loop — cada concepto termina en una práctica o un entregable"
      />
    </>
  )
}

function AlwaysOn() {
  return (
    <>
      <Head eyebrow="Soporte continuo" title="El sistema no duerme"
        lead="El aprendizaje no ocurre solo en el Zoom: el diplomado te acompaña antes, durante y después de cada sesión." />
      <Hub core="Tu diplomado" sub="antes · durante · después" nodes={[
        ['Agente 24/7', 'resuelve dudas del contenido'],
        ['WhatsApp', 'asistente y comunidad'],
        ['Grabación + resumen', 'cada sesión queda lista'],
        ['PDF + prompts + quiz', 'material por sesión'],
        ['Biblioteca premium', 'casos y plantillas'],
        ['Mentorías', 'feedback humano'],
      ]} />
    </>
  )
}

function Certificacion() {
  return (
    <>
      <Head eyebrow="Lo que te llevas" title="Certificación y portafolio"
        lead="Cuatro capas de reconocimiento — y solo una es papel. Las otras tres son evidencia de lo que sabes construir." />
      <div className="nx-grid nx-g4 up" style={st(1)}>
        <article className="nx-card nx-v" style={st(1)}>
          <span className="nx-ic" aria-hidden="true">📜</span>
          <h3>Certificado por bloque</h3>
          <p>Un certificado AECODE al cerrar cada uno de los 9 bloques con su caso de desarrollo.</p>
        </article>
        <article className="nx-card nx-b" style={st(2)}>
          <span className="nx-ic" aria-hidden="true">🎓</span>
          <h3>Diploma final</h3>
          <p>Al completar el programa y desplegar tu proyecto final, implementable en tu propio trabajo.</p>
        </article>
        <article className="nx-card nx-g" style={st(3)}>
          <span className="nx-ic" aria-hidden="true">🛡️</span>
          <h3>Badges + skill passport</h3>
          <p>Insignias verificables por habilidad: cada una con una evidencia auditable detrás.</p>
        </article>
        <article className="nx-card nx-v" style={st(4)}>
          <span className="nx-ic" aria-hidden="true">💼</span>
          <h3>Portafolio vivo</h3>
          <p>Proyectos desplegados + dashboard de progreso con XP y logros: tu avance, visible.</p>
        </article>
      </div>
      <p className="nx-quote up" style={st(5)}>«Terminas con <b>evidencia de lo que sabes construir</b> — no solo con un certificado.» North Star AECODE: skills verificadas con proyectos desplegados.</p>
    </>
  )
}

export const m4: Entry[] = [
  {
    id: 'd4', num: '', title: 'Módulo 04 · Cómo vamos a aprender',
    node: <SectionSlide eyebrow="Módulo 04" title={<>Cómo vamos<br />a aprender</>}
      lead="AECODE no mide cuántas clases viste. Mide qué sabes hacer."
      chips={['aprender haciendo', 'evidencia', 'soporte 24/7']} />,
    note: 'Transición del qué al cómo: ya tienen la tesis — la IA es una habilidad —; este módulo explica cómo se entrena. Frase fuerza para abrir: AECODE no mide cuántas clases viste, mide qué sabes hacer. Es corto y directo: 3 slides.',
  },
  {
    id: 'aprender-haciendo', num: '1', title: 'El loop AECODE', node: <AprenderHaciendo />,
    note: 'El diferenciador del diplomado: cada bloque del temario cierra el loop completo con un caso de desarrollo AEC propio. Subraya la fila de Evidencia: no es un quiz — es un archivo .rvt, un script .py, un dashboard .pbix o un flujo n8n. La validación combina feedback de IA y feedback humano con la rúbrica 1-4 que acaban de ver en su diagnóstico.',
  },
  {
    id: 'always-on', num: '2', title: 'El sistema no duerme', node: <AlwaysOn />,
    note: 'El aprendizaje continúa al cerrar el Zoom: agente 24/7, asistente de WhatsApp, grabación con resumen, material por sesión, biblioteca y mentorías. Punto meta: el agente del diplomado ES el primer ejemplo de «IA integrada al proceso» — aplicado a ustedes mismos. Invítalos a probarlo esta misma semana con una duda real del contenido.',
  },
  {
    id: 'flash-retorno', num: '⚡', title: 'Dato · El retorno', node: <FlashSlide item={FLASH.retorno} />,
    note: 'El dato que cierra la venta interna: el aprendizaje se paga solo. Para quien viene por cuenta de su empresa, este es el argumento exacto para el jefe: 68% de los adoptantes tempranos ahorró US$ 50.000 o más. Deja el número en pantalla unos segundos antes de avanzar.',
  },
  {
    id: 'certificacion', num: '3', title: 'Certificación y portafolio', node: <Certificacion />,
    note: 'La diferencia con un curso grabado: aquí cada badge tiene una evidencia auditable detrás — un archivo, un modelo, un flujo desplegado. El portafolio con proyectos reales es el CV del profesional AEC 2027. Cierra con el North Star AECODE: skills verificadas con proyectos desplegados.',
  },
]
