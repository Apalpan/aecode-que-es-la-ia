/* =========================================================================
   SESIÓN 0 · DIPLOMADO IA APLICADA A INGENIERÍA Y CONSTRUCCIÓN — AECODE
   Ensambla los 9 módulos en un DeckDef con secciones (block-jump),
   guion de presentador (teleprompter) y cronograma calculado: 124 min ≈ 2 h.
   30 slides de contenido + portada + 8 divisores + 8 flashes.
   ========================================================================= */
import type { DeckDef, SlideDef } from '../deck/Deck'
import type { Entry } from './types'
import { m0 } from './m0-apertura'
import { m1 } from './m1-participantes'
import { m2 } from './m2-diagnostico'
import { m3 } from './m3-habilidad'
import { m4 } from './m4-metodologia'
import { m5 } from './m5-temario'
import { m6 } from './m6-ecosistema'
import { m7 } from './m7-practica'
import { m8 } from './m8-cierre'

interface Mod { section: string; entries: Entry[]; durations: number[]; breakBefore?: number }

const MODULES: Mod[] = [
  { section: 'Apertura', entries: m0, durations: [2, 3, 3, 3, 3, 3] },
  { section: '01 · Quiénes están aquí', entries: m1, durations: [1, 5, 4, 3, 3] },
  { section: '02 · Tu diagnóstico', entries: m2, durations: [1, 4, 3, 2, 3] },
  { section: '03 · IA como habilidad', entries: m3, durations: [1, 3, 3, 3, 2, 3] },
  { section: '04 · Metodología', entries: m4, durations: [1, 3, 3, 2, 3] },
  { section: '05 · El temario', entries: m5, durations: [1, 3, 3, 3, 2, 2] },
  { section: '06 · El ecosistema vivo', entries: m6, durations: [1, 3, 3, 3, 2] },
  { section: '07 · Manos a la obra', entries: m7, durations: [1, 6, 6, 3, 2] },
  { section: 'Cierre', entries: m8, durations: [1, 3, 2, 1] },
]

const fmt = (min: number) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`

const slides: SlideDef[] = []
const notes: string[] = []
const times: string[] = []
let clock = 0
for (const mod of MODULES) {
  if (mod.breakBefore) clock += mod.breakBefore
  mod.entries.forEach((e, i) => {
    const dur = mod.durations[i] ?? 3
    slides.push({ id: e.id, num: e.num, title: e.title, node: e.node, section: mod.section })
    notes.push(e.note)
    const slot = `${fmt(clock)}–${fmt(clock + dur)}`
    times.push(mod.breakBefore && i === 0 ? `pausa 10’ · ${slot}` : slot)
    clock += dur
  })
}

export const iaSesion0: DeckDef = {
  slug: 'ia',
  title: 'Sesión 0 · IA aplicada a Ingeniería y Construcción',
  subtitle: 'Diplomado de IA — AECODE',
  tag: 'Diplomado IA · Sesión 0',
  date: '2026',
  slides,
  notes,
  times,
  targetSeconds: 124 * 60,
}
