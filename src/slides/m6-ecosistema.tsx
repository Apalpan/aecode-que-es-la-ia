/* ====================== M6 · EL ECOSISTEMA VIVO ========================= */
import { st, Head, SectionSlide, SourceNote } from '../deck/primitives'
import FlashSlide from '../deck/Flash'
import { FLASH } from './flashes'
import { Hub, Tline, Stats } from './visuals'
import type { Entry } from './types'

function SegundoCerebro() {
  return (
    <>
      <Head eyebrow="El sistema · segundo cerebro" title="El segundo cerebro"
        lead="Un solo vault gobierna conocimiento, empresas, proyectos y agentes: todo conectado, todo accionable." />
      <Hub core="AP Knowledge OS" sub="Obsidian · +200 notas" nodes={[
        ['Conocimiento', '24 módulos de IA curados'],
        ['Empresas', 'GEN+ · AECODE · THESIA'],
        ['Proyectos', '15 activos'],
        ['Agentes', 'staff de 15 roles IA'],
        ['CEO Intelligence', 'COO automatizado'],
        ['Procesos', '13 playbooks'],
      ]} />
      <p className="nx-quote up" style={st(2)}>No acumular información: convertir todo en <b>decisión, sistema, producto, venta o activo</b>.</p>
    </>
  )
}

function AgentesReales() {
  return (
    <>
      <Head eyebrow="El sistema · agentes" title="Un día operado por agentes"
        lead="Cadencias reales corriendo hoy: cada agente tiene horario, entregable y regla de evidencia." />
      <Tline items={[
        { y: '07:30', t: 'Chief of Staff', d: 'Briefing ejecutivo diario en <2 min de lectura (Gmail + Calendar + vault).' },
        { y: 'cada 3 h', t: 'COO automatizado', d: 'Reporte ejecutivo con alertas y prioridades.', hot: true },
        { y: 'cada 4 h', t: 'Sentinel', d: 'Auditoría read-only del sistema.' },
        { y: 'domingo', t: 'Sync semanal', d: 'Consolidación del conocimiento.' },
      ]} />
      <p className="nx-quote up" style={st(5)}>Un agente es bueno cuando opera <b>sin que yo esté presente</b>. Si requiere intervención constante, no es un agente: es una herramienta manual.</p>
    </>
  )
}

function CasosProduccion() {
  return (
    <>
      <Head eyebrow="El sistema · producción" title="En producción, con números"
        lead="Nada de laboratorio: cada cifra sale del dashboard COO del vault, con fuente interna auditada." />
      <Stats items={[
        { v: '32', t: 'flujos con 4.568 ejecuciones en 24 h', src: 'AgentFlow · GEN+ (corte COO 02-jul-2026)', ac: 'g' },
        { v: '<50 ms', t: 'detección de EPP en el borde (edge), 18 clases', src: 'VisionPro · GEN+', ac: 'b' },
        { v: '2 s', t: 'de detección → alerta WhatsApp, end-to-end', src: 'VisionPro · GEN+', ac: 'b' },
        { v: '1.458', t: 'leads captados por el Reto IA a CPL de S/ 0,22', src: 'AI Construction Summit 2026 · corte COO 05-jul', ac: 'v' },
      ]} />
      <p className="nx-quote up" style={st(5)}>Del chat al sistema: esto es lo que iremos construyendo, <b>poco a poco</b>, durante el diplomado.</p>
    </>
  )
}

export const m6: Entry[] = [
  {
    id: 'd6', num: '', title: 'Módulo 06 · IA integrada de verdad',
    node: <SectionSlide eyebrow="Módulo 06" title="IA integrada de verdad"
      lead="Nada de esto es teoría: así corre mi operación hoy. Abro mi sistema para que vean el destino del viaje."
      chips={['segundo cerebro', 'agentes reales', 'producción']} />,
    note: 'Cambio de tono: del temario a la prueba viva. Anuncia que vas a abrir tu propio sistema — no una demo preparada, sino la operación real de GEN+ y AECODE. El objetivo no es impresionar: es mostrar que el destino del diplomado existe y es alcanzable paso a paso.',
  },
  {
    id: 'segundo-cerebro', num: '1', title: 'El segundo cerebro', node: <SegundoCerebro />,
    note: 'Si hay conexión, muestra el vault en vivo 30 segundos: carpetas de conocimiento, empresas, proyectos y agentes en un solo Obsidian. El mensaje central: un profesional AI-First no guarda archivos — opera un sistema donde todo se convierte en decisión, producto o activo. Conecta con M1: la información dispersa era uno de los seis dolores; este es el antídoto.',
  },
  {
    id: 'agentes-reales', num: '2', title: 'Un día operado por agentes', node: <AgentesReales />,
    note: 'Recorre las cadencias REALES corriendo hoy: briefing de Chief of Staff a las 07:30, COO automatizado cada 3 horas, Sentinel auditando cada 4, sync consolidando los domingos. Destaca la regla de evidencia del COO: si falta el dato, escribe «No se tiene claro» — la IA también se gobierna con reglas. Lee la cita y déjala respirar: un agente que exige intervención constante no es un agente.',
  },
  {
    id: 'casos-produccion', num: '3', title: 'En producción, con números', node: <CasosProduccion />,
    note: 'Cuatro cifras del dashboard COO (fuente interna auditada): 32 flujos con 4.568 ejecuciones en 24 horas, detección de EPP en <50 ms al borde con 18 clases, alerta WhatsApp end-to-end en 2 segundos, y 1.458 leads captados por el Reto IA a S/ 0,22 por lead. Cierra el callback del módulo 01 — cada dolor ya tiene su agente en el roadmap GEN+: metrados→TakeoffAI, actas→PMO Agent e ICEBOT, RFIs→RFI Triage, avance→VisionPro, informes→AgentFlow, conocimiento→Knowledge OS. Y promete en concreto: en el bloque 8 ustedes construyen su primer flujo de automatización.',
  },
  {
    id: 'flash-frontera', num: '⚡', title: 'Síntesis · La frontera útil', node: <FlashSlide item={FLASH.frontera} />,
    note: 'Frase síntesis del módulo: la frontera útil no es usar IA como chat, es construir sistemas que conecten modelos, datos, agentes y decisiones. Deja 15 segundos de pausa tras leerla. Y anticipa el giro del módulo 7: «hasta aquí lo mío — ahora les toca a ustedes, saquen el celular».',
  },
]
