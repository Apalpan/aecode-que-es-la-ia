import { MASTERCLASS_SLIDES, SIGNATURE_SLIDE_IDS } from '../src/masterclass/data.ts'

const errors = []
const ids = new Set()
const banned = [/remotion/i, /grok/i, /qui[eé]n enseña/i, /docentes internacionales/i, /sin complicaciones/i]

if (MASTERCLASS_SLIDES.length !== 100) {
  errors.push(`El deck debe tener exactamente 100 slides; tiene ${MASTERCLASS_SLIDES.length}.`)
}

for (const [index, slide] of MASTERCLASS_SLIDES.entries()) {
  if (ids.has(slide.id)) errors.push(`ID duplicado: ${slide.id}`)
  ids.add(slide.id)
  if (!slide.title.trim()) errors.push(`Slide ${index + 1} sin título.`)
  if (!slide.note.trim()) errors.push(`Slide ${index + 1} sin notas.`)
  for (const field of ['Objetivo:', 'Qué señalar:', 'Pregunta para la audiencia:', 'Riesgo de interpretación:', 'Transición:']) {
    if (!slide.note.includes(field)) errors.push(`Slide ${slide.id} no incluye ${field} en sus notas.`)
  }
  if (slide.duration < 90) errors.push(`Slide ${slide.id} dura menos de 90 frames.`)
  const visible = [slide.eyebrow, slide.title, slide.lead, ...(slide.items ?? [])].filter(Boolean).join(' ')
  for (const pattern of banned) if (pattern.test(visible)) errors.push(`Texto no permitido en ${slide.id}: ${pattern}`)
}

for (const id of SIGNATURE_SLIDE_IDS) if (!ids.has(id)) errors.push(`Falta escena pedagógica: ${id}`)

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}

console.log(`Masterclass OK · ${MASTERCLASS_SLIDES.length} slides · ${SIGNATURE_SLIDE_IDS.length} escenas pedagógicas · IDs, notas y copy validados.`)
