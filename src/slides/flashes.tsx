/* =========================================================================
   FLASHES IA · SESIÓN 0 — interludios de aprendizaje del deck.
   Uno por módulo: debate, encuesta, quiz, dato y frases síntesis.
   ========================================================================= */
import type { FlashItem } from '../deck/Flash'

export const FLASH: Record<string, FlashItem> = {
  apertura: {
    kind: 'debate', tag: 'Para la sala · apertura',
    q: '¿La IA va a reemplazar a los ingenieros y arquitectos?',
    anchor: { v: '84,8%', t: 'de las tareas de arquitectura e ingeniería tienen exposición a la IA', src: 'Anthropic Economic Index (2025)' },
    d: 'No hay una respuesta simple — y por eso empezamos aquí. La evidencia dice que la IA transforma casi todas las tareas del rol, no que elimina el rol. La pregunta real es quién llega preparado a esa transformación. Guarden su postura: la retomamos en el módulo 03.',
  },
  frecuencia: {
    kind: 'debate', tag: 'Encuesta · a mano alzada',
    q: '¿Con qué frecuencia usas IA en tu trabajo: nunca, mensual, semanal, diaria… o integrada a tus procesos?',
    anchor: { v: '12%', t: 'de las firmas AEC usa IA de forma regular en sus procesos', src: 'Datagrid (2025)' },
    d: 'Levanten la mano por nivel. No hay respuesta mala: este es el diagnóstico grupal instantáneo de la sala — y la distribución que salga hoy es el punto de partida contra el que mediremos el avance del diplomado.',
  },
  velocidad: {
    kind: 'quiz', tag: 'Flash · verdadero o falso',
    q: 'La IA generativa se está adoptando ~10 veces más rápido que cualquier tecnología del siglo XX.',
    options: [{ id: 'v', t: 'Verdadero' }, { id: 'f', t: 'Falso' }],
    answer: 'v',
    explain: 'Comparada con la electricidad, el teléfono o internet, la IA generativa se adopta un orden de magnitud más rápido. Eso significa que «esperar a que madure» no es una estrategia: la ventana en la que dominar esta habilidad es ventaja competitiva se está cerrando más rápido que en cualquier tecnología anterior.',
    src: 'Anthropic Economic Index (sep 2025)',
  },
  criterio: {
    kind: 'frase', tag: 'Síntesis del módulo',
    t: <>«El humano no compite en velocidad: <b>compite en criterio.</b>»</>,
    d: 'La máquina produce en segundos; tú decides qué sirve, qué es correcto y qué se firma. Paciencia para iterar, criterio para validar y práctica deliberada: esa es la habilidad completa — y se entrena, como cualquier otra.',
  },
  retorno: {
    kind: 'dato', tag: 'Dato clave · el retorno',
    v: '68%',
    t: 'de los adoptantes tempranos de IA en AEC ahorró US$ 50.000 o más',
    d: 'Y el 46% reportó entre 500 y 1.000 horas ahorradas. Aprender esta habilidad no es un gasto de formación: es una inversión con retorno medible — el argumento exacto para tu jefe, tu cliente o tu propia empresa.',
    src: 'Bluebeam · AEC AI Report (2025)',
  },
  temario: {
    kind: 'quiz', tag: 'Flash · el temario',
    q: '¿Qué produce cada bloque del diplomado al cerrar?',
    options: [
      { id: 'a', t: 'Un examen teórico aprobado' },
      { id: 'b', t: 'Un caso de desarrollo AEC desplegable' },
      { id: 'c', t: 'Un certificado de asistencia' },
    ],
    answer: 'b',
    explain: 'Cada uno de los 9 bloques cierra con un taller y un caso de desarrollo propio: un detector de EPP, un asistente BIM, un flujo de automatización, un proyecto Python. La evidencia no es un quiz: es un archivo, un modelo o un sistema funcionando — eso es lo que valida tu skill passport.',
    src: 'Currículum Diplomado IA AEC · AECODE 2026',
  },
  frontera: {
    kind: 'frase', tag: 'Síntesis del módulo',
    t: <>«La frontera útil no es usar IA como chat: es construir <b>sistemas</b> que conecten modelos, datos, agentes y decisiones.»</>,
    d: 'Del prompt suelto al proceso con métricas: ese es el viaje del diplomado. Lo que vieron en este módulo no es el punto de partida — es el destino. Y se llega paso a paso, bloque a bloque.',
  },
  cierre: {
    kind: 'quiz', tag: 'Flash · criterio final',
    q: 'Un buen primer proyecto de IA en tu trabajo es…',
    options: [
      { id: 'a', t: 'El más impresionante para mostrar' },
      { id: 'b', t: 'El más repetitivo y medible' },
      { id: 'c', t: 'El que use el modelo más nuevo' },
    ],
    answer: 'b',
    explain: 'La IA rinde primero donde hay repetición, datos disponibles y una métrica clara de antes/después. Un proceso aburrido que haces cada semana vale más que una demo espectacular sin continuidad. Por eso tu «tarea odiada» del módulo 01 es probablemente tu mejor punto de partida.',
    src: 'Metodología de implementación IA · GEN+ (2026)',
  },
}
