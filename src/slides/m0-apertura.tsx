/* ============================ M0 · APERTURA ============================ */
import AecodeLogo from '../deck/AecodeLogo'
import { st, Head, SourceNote } from '../deck/primitives'
import FlashSlide from '../deck/Flash'
import { FLASH } from './flashes'
import { Hub, Stats } from './visuals'
import type { Entry } from './types'

function Cover() {
  return (
    <div className="nx-cover">
      <div className="cover">
        <AecodeLogo className="cover-mark up" style={st(0)} />
        <p className="cover-eyebrow up" style={st(1)}>Sesión 0 · Diplomado IA en Construcción — AECODE</p>
        <h1 className="cover-title up" style={st(2)}>
          <span className="grad">La IA es la nueva habilidad</span><br />de quien construye.
        </h1>
        <p className="cover-lead up" style={st(3)}>
          La IA ya cambia cómo diseñamos, construimos y decidimos. Hoy: diagnóstico honesto,
          metodología, temario completo y tu primera práctica real.
        </p>
        <div className="cover-sign up" style={st(4)}>
          <span className="cs-name">Alejandro Palpan</span>
          <span className="cs-dot" aria-hidden="true" />
          <span className="cs-role">CEO GEN+ · Fundador AECODE · Mentor VDC (Stanford)</span>
        </div>
        <div className="cover-hud up" style={st(5)}>
          <span className="ch-item"><b>2</b> horas · sesión 0</span>
          <span className="ch-sep" />
          <span className="ch-item"><b>~100</b> h de experiencia · 9 bloques</span>
          <span className="ch-sep" />
          <span className="ch-item live"><span className="ch-dot" /> con fuentes verificadas</span>
        </div>
      </div>
      <div className="nx-orb up" style={st(3)} aria-hidden="true">
        <span className="ring r1" /><span className="ring r2" /><span className="ring r3" />
        <span className="sat">Criterio</span>
        <span className="sat">Práctica</span>
        <span className="sat">Evidencia</span>
        <span className="sat">Sistemas</span>
        <span className="core"><b>IA</b><span>como habilidad</span></span>
      </div>
    </div>
  )
}

function Instructor() {
  const creds: Array<[string, string, string]> = [
    ['nx-v', '🎓', 'Ingeniero civil (UNI) · Certificado y Mentor VDC por Stanford · PMP y Scrum Master (PMI) · especialización en Machine Learning (Stanford).'],
    ['nx-b', '🏗️', 'CEO de GEN+: 68 proyectos AEC — entre ellos 33 BIM Management, 14 BIM Automation, 7 de software y 4 AI Implementation — en puentes, túneles, hospitales y plantas de Perú y LATAM.'],
    ['nx-g', '🤖', 'Fundador de AECODE — comunidad que alcanza a 65.000 profesionales (8.000 activos en WhatsApp) — y del AI Construction Summit (1.314 inscritos, CIP Lima 2026).'],
  ]
  return (
    <>
      <Head eyebrow="Quién enseña" title="Ingeniero de obra, constructor de sistemas de IA"
        lead="Credenciales en 60 segundos — lo que importa no es el CV: es que todo lo que verás hoy corre en proyectos reales." />
      <div className="nx-creds up" style={st(1)}>
        {creds.map((c, i) => (
          <div className={`nx-cred ${c[0]}`} key={i} style={st(i + 1)}>
            <span className="ci">{c[1]}</span><p>{c[2]}</p>
          </div>
        ))}
      </div>
      <p className="nx-quote up" style={st(4)}>Todo lo que veremos hoy corre en producción en mis empresas — no es teoría: es mi <b>día a día</b>.</p>
    </>
  )
}

function Ecosistema() {
  return (
    <>
      <Head eyebrow="De dónde sale este diplomado" title="Un ecosistema donde la IA ya trabaja"
        lead="THESIA investiga → GEN+ implementa → AECODE enseña. Lo que aprenderás aquí primero se probó en obra." />
      <Hub core="AP OS" sub="un solo cerebro" nodes={[
        ['GEN+', 'BIM·VDC·IA en obra'],
        ['AECODE', 'skills verificables'],
        ['THESIA', 'investigación e IP'],
        ['VisionPro', 'visión en obra 24/7'],
        ['ICEBOT', 'actas → compromisos'],
        ['AgentFlow', '32 flujos en producción'],
      ]} />
      <SourceNote>métricas internas GEN+ · dashboard COO (corte jul-2026) — se detallan con cifras auditadas en el módulo 06.</SourceNote>
    </>
  )
}

function Mapa() {
  const mods: Array<[string, string, string]> = [
    ['01', 'Quiénes están aquí', 'Roles, dolores y tu caso.'],
    ['02', 'Tu diagnóstico', 'Escalera N0–N4 y rúbrica.'],
    ['03', 'IA como habilidad', 'Qué es y cómo se entrena.'],
    ['04', 'Metodología', 'Aprender haciendo, con evidencia.'],
    ['05', 'Temario completo', '9 bloques · ~100 h de experiencia.'],
    ['06', 'El ecosistema vivo', 'IA en producción real.'],
    ['07', 'Manos a la obra', 'Tu primer prompt profesional.'],
    ['08', 'Compromiso', 'Tres decisiones para cerrar.'],
  ]
  return (
    <>
      <Head eyebrow="El mapa de la sesión" title="Ocho módulos, una promesa"
        lead="En dos horas sales con tu nivel diagnosticado, tu problema elegido y tu primer prompt profesional funcionando." />
      <div className="nx-grid nx-g4 up" style={st(1)}>
        {mods.map((m, i) => (
          <article className={`nx-card ${['nx-v', 'nx-b', 'nx-g'][i % 3]}`} key={m[0]} style={st(i + 1)}>
            <span className="nx-kbadge">Módulo {m[0]}</span>
            <h3>{m[1]}</h3>
            <p>{m[2]}</p>
          </article>
        ))}
      </div>
      <div className="nx-chips up" style={st(9)}>
        <span className="nx-chip"><i>⚡</i> 8 flashes interactivos</span>
        <span className="nx-chip"><i>🔍</i> 1 juego de auditoría IA</span>
        <span className="nx-chip"><i>🤖</i> 1 prompt profesional copiable</span>
        <span className="nx-chip"><i>🎯</i> entregable: tu diagnóstico personal</span>
      </div>
    </>
  )
}

function Mercado() {
  return (
    <>
      <Head eyebrow="Por qué ahora" title="El mercado no espera"
        lead="Cuatro cifras con fuente primaria: la adopción ya pasó el punto de inflexión — también en el Perú." />
      <Stats items={[
        { v: '88%', t: 'de organizaciones ya usa IA en al menos una función (55% en 2023)', src: 'Stanford HAI · AI Index 2026', ac: 'v' },
        { v: '39%', t: 'de las habilidades laborales cambiará hacia 2030', src: 'WEF · Future of Jobs 2025', ac: 'b' },
        { v: '70%', t: 'de las grandes empresas peruanas aumentará su presupuesto de IA', src: 'Microsoft + IDC · Perú 2024', ac: 'g' },
        { v: '2,5×', t: 'retorno promedio de la inversión en IA reportado en el Perú', src: 'Microsoft + IDC · Perú 2024', ac: 'g' },
      ]} />
      <p className="nx-quote up" style={st(5)}>El trabajo cambia antes que los cargos. La pregunta no es si te toca — es <b>qué tan preparado llegas</b>.</p>
    </>
  )
}

export const m0: Entry[] = [
  {
    id: 'portada', num: '', title: 'La IA es la nueva habilidad de quien construye', node: <Cover />,
    note: 'Bienvenida con energía: hoy no es una clase más, es la sesión 0 del diplomado. Presenta la promesa concreta: al terminar, cada uno sale con su nivel diagnosticado, un problema profesional elegido y su primer prompt profesional funcionando. Anticipa la tesis: la IA es una habilidad que se integra poco a poco en los procesos — y todo lo citado hoy tiene fuente.',
  },
  {
    id: 'instructor', num: '1', title: 'Quién enseña', node: <Instructor />,
    note: 'Credenciales en 60 segundos, sin ego: UNI, Stanford VDC, PMP, 68 proyectos con GEN+, AECODE alcanzando a 65.000 profesionales (8.000 activos en WhatsApp). El mensaje clave: nada de lo que verán es teoría — corre en producción en mis empresas. Pregunta rápida a la sala: ¿quiénes trabajan con BIM? ¿quiénes han usado ChatGPT esta semana?',
  },
  {
    id: 'ecosistema', num: '2', title: 'El ecosistema que produce esta clase', node: <Ecosistema />,
    note: 'Presenta el flywheel en 45 segundos: THESIA investiga, GEN+ implementa, AECODE enseña — todo conectado por AP OS, un solo cerebro. El punto no es presumir: es demostrar que la IA integrada en procesos EXISTE, funciona hoy y es alcanzable. Cierra: en el módulo 06 abrimos este sistema con números.',
  },
  {
    id: 'mapa', num: '3', title: 'El mapa de la sesión', node: <Mapa />,
    note: 'Reglas del juego: ocho módulos, flashes interactivos que se responden en voz alta, un juego de auditoría de IA y una práctica en vivo. Pide celular o laptop listos para el módulo 07. Recuerda la regla de la casa: el error en clase es gratis — en obra, no.',
  },
  {
    id: 'flash-apertura', num: '⚡', title: 'Debate · ¿La IA reemplaza al ingeniero?', node: <FlashSlide item={FLASH.apertura} />,
    note: 'Debate de apertura, 3 minutos. Recoge 3-4 posturas de la sala y anótalas sin corregir. El ancla: 84,8% de las tareas de ingeniería y arquitectura tienen exposición a la IA (Anthropic Economic Index). No cierres la discusión — anuncia que se retoma en el módulo 03 con evidencia.',
  },
  {
    id: 'mercado', num: '4', title: 'El mercado no espera', node: <Mercado />,
    note: 'Cuatro cifras, todas con fuente primaria: 88% de adopción global (vs 55% en 2023), 39% de las habilidades cambia hacia 2030, y el dato local: 70% de grandes empresas peruanas sube presupuesto de IA con 2,5× de retorno. Pausa dramática en el 39%. Remata: esto no es Silicon Valley — es tu mercado, hoy.',
  },
]
