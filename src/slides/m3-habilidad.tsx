/* ==================== M3 · LA IA COMO HABILIDAD ========================= */
import { st, Head, SectionSlide } from '../deck/primitives'
import FlashSlide from '../deck/Flash'
import { FLASH } from './flashes'
import { Flow, Stats, ProcessMap } from './visuals'
import type { Entry } from './types'

function QueEsIa() {
  return (
    <>
      <Head eyebrow="La definición honesta" title="Qué es IA de verdad"
        lead="Sin definiciones de marketing: cuatro piezas conectadas — y la validación final siempre es tuya." />
      <p className="nx-quote bigdef up" style={st(1)}>IA es un sistema que <b>aprende patrones</b> de los datos para producir una <b>salida útil</b>.</p>
      <Flow steps={[
        ['Datos', 'lo que el sistema observa'],
        ['Patrones', 'lo que aprende de ellos'],
        ['Objetivo', 'lo que le pides'],
        ['Resultado', 'lo que produce — y tú validas'],
      ]} />
      <div className="nx-chips up" style={st(5)}>
        <span className="nx-chip"><i>🗺️</i> El mapa de capas</span>
        <span className="nx-chip">IA</span>
        <span className="nx-chip">⊃ Machine Learning</span>
        <span className="nx-chip">⊃ Deep Learning</span>
        <span className="nx-chip">⊃ IA Generativa (explotó en 2022)</span>
      </div>
    </>
  )
}

function TresModos() {
  return (
    <>
      <Head eyebrow="Los tres modos" title="Predecir · Generar · Actuar"
        lead="Toda aplicación de IA que verás en el diplomado cae en uno de estos tres modos — o los combina." />
      <div className="nx-grid nx-g3 up" style={st(1)}>
        <article className="nx-card nx-v" style={st(1)}>
          <span className="nx-ic" aria-hidden="true">📈</span>
          <h3>Predictiva — anticipa</h3>
          <p>Retrasos, costos y riesgos antes de que ocurran: el modelo aprende del historial del proyecto y proyecta.</p>
          <span className="nx-foot">ej.: clasificar avance de obra — normal · retrasado · adelantado</span>
        </article>
        <article className="nx-card nx-b" style={st(2)}>
          <span className="nx-ic" aria-hidden="true">✍️</span>
          <h3>Generativa — crea</h3>
          <p>Informes, alternativas de diseño, código e imágenes a partir de una instrucción con contexto.</p>
          <span className="nx-foot">ej.: valorización redactada directamente desde los datos</span>
        </article>
        <article className="nx-card nx-g" style={st(3)}>
          <span className="nx-ic" aria-hidden="true">⚙️</span>
          <h3>Agéntica — ejecuta</h3>
          <p>Planifica, usa herramientas y verifica su propio resultado: la IA que hace, no solo responde.</p>
          <span className="nx-foot">ej.: agente que convierte actas en compromisos</span>
        </article>
      </div>
    </>
  )
}

function Jugada37() {
  return (
    <>
      <Head eyebrow="AlphaGo · Seúl 2016" title="Una jugada que parecía un error cambió lo que creíamos posible"
        lead="La máquina no copió una jugada humana: encontró una posibilidad que casi nadie veía." />
      <Stats items={[
        { v: '200M+', t: 'personas siguieron el duelo AlphaGo vs Lee Sedol', src: 'Google DeepMind · 10 años de AlphaGo (2026)', ac: 'v' },
        { v: '10¹⁷⁰', t: 'posiciones posibles en el Go — imposibles de resolver por fuerza bruta', src: 'Google DeepMind · 10 años de AlphaGo (2026)', ac: 'b' },
      ]} />
      <p className="nx-quote up" style={st(3)}>El valor no está en que la máquina juegue por ti — está en que te muestre <b>jugadas que no veías</b>. En obra también.</p>
    </>
  )
}

function LoopCriterio() {
  return (
    <>
      <Head eyebrow="El método detrás de todo" title="El loop del criterio"
        lead="Seis pasos que repetirás en cada bloque del diplomado — y en cada proceso real que transformes." />
      <ProcessMap
        nodes={[
          { t: 'Problema real', type: 'start' },
          { t: 'Datos y contexto', type: 'task' },
          { t: 'Herramienta / modelo', type: 'task' },
          { t: '¿Pasa tu validación?', type: 'dec', no: 'ajusta el prompt o el dato — iterar es normal' },
          { t: 'Producto / flujo', type: 'task' },
          { t: 'Métrica de impacto', type: 'end' },
        ]}
        caption="Así se integra la IA en un proceso: poco a poco, con paciencia y validación humana. El criterio es tuyo; la velocidad, de la máquina. — Metodología AP Knowledge OS"
      />
    </>
  )
}

export const m3: Entry[] = [
  {
    id: 'd3', num: '', title: 'Módulo 03 · La IA como habilidad',
    node: <SectionSlide eyebrow="Módulo 03" title={<>La IA<br />como habilidad</>}
      lead="No es magia ni amenaza: es una habilidad profesional con reglas, práctica y criterio."
      chips={['qué es', 'tres modos', 'el loop del criterio']} />,
    note: 'Transición: ya saben quiénes son y en qué nivel están; ahora viene la tesis central del diplomado. Anuncia que en este módulo se retoma el debate de la apertura — ¿la IA reemplaza al ingeniero? — y que aquí se responde con evidencia, no con opiniones.',
  },
  {
    id: 'que-es-ia', num: '1', title: 'Qué es IA de verdad', node: <QueEsIa />,
    note: 'Desmonta el humo: nada de definiciones de marketing — datos, patrones, objetivo, resultado, y la validación siempre es humana. Recorre el mapa de capas con calma: la generativa es la que explotó en 2022, pero NO es toda la IA. El diplomado cubre las cuatro capas, no solo el chat.',
  },
  {
    id: 'tres-modos', num: '2', title: 'Predecir · Generar · Actuar', node: <TresModos />,
    note: 'Los tres modos estructuran el temario completo: predecir, generar y actuar aparecerán bloque a bloque. Pregunta a la sala: ¿cuál creen que da ROI más rápido en SU rol? Respuesta honesta: generativa para empezar, agéntica para escalar.',
  },
  {
    id: 'jugada-37', num: '3', title: 'La jugada 37', node: <Jugada37 />,
    note: 'Cuenta la historia con pausa — 2 minutos: la jugada 37 de la partida 2, la que los comentaristas llamaron error y terminó definiendo el juego. La lección NO es «la IA gana»: es que humano + IA ven más que cualquiera de los dos solos. Conecta con el debate de apertura: la postura que guardaron en el módulo 00 empieza a responderse aquí.',
  },
  {
    id: 'flash-criterio', num: '⚡', title: 'Síntesis · Velocidad vs criterio', node: <FlashSlide item={FLASH.criterio} />,
    note: 'Deja 20 segundos de silencio tras leer la frase — es la tesis de TODO el diplomado y trabaja sola, no la expliques de más. Cierra aquí las posturas del debate de apertura: la máquina compite en velocidad; ustedes, en criterio.',
  },
  {
    id: 'loop-criterio', num: '4', title: 'El loop del criterio', node: <LoopCriterio />,
    note: 'Enfatiza la flecha del NO: el 80% del trabajo real con IA es iterar — ajustar el prompt, mejorar el dato, volver a validar. Quien espera magia al primer intento abandona en una semana. Este loop es la metodología del AP Knowledge OS y se repite en cada bloque del temario.',
  },
]
