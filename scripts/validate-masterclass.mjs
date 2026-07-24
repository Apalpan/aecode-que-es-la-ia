import {
  MASTERCLASS_BLOCKS,
  MASTERCLASS_SLIDES,
  SIGNATURE_SLIDE_IDS,
} from '../src/masterclass/data.ts'

const errors = []
const ids = new Set()
const layers = new Set()
const conceptSlides = MASTERCLASS_SLIDES.filter((slide) => slide.conceptNumber)
const banned = [/remotion/i, /grok/i, /quién enseña/i, /docentes internacionales/i, /sin complicaciones/i]

if (MASTERCLASS_SLIDES.length !== 162) {
  errors.push(`El deck debe tener 162 escenas: portada + 160 conceptos + cierre; tiene ${MASTERCLASS_SLIDES.length}.`)
}

if (conceptSlides.length !== 160) {
  errors.push(`El deck debe enseñar exactamente 160 conceptos; tiene ${conceptSlides.length}.`)
}

if (MASTERCLASS_BLOCKS.length !== 16) {
  errors.push(`El deck debe tener 16 bloques; tiene ${MASTERCLASS_BLOCKS.length}.`)
}

for (const [index, block] of MASTERCLASS_BLOCKS.entries()) {
  const slides = MASTERCLASS_SLIDES.slice(block.startIndex, block.endIndex + 1)
  if (slides.length !== 10) errors.push(`El bloque ${block.id} debe contener 10 conceptos; tiene ${slides.length}.`)
  const expected = index * 10 + 1
  if (slides[0]?.conceptNumber !== expected || slides[9]?.conceptNumber !== expected + 9) {
    errors.push(`El bloque ${block.id} no conserva la secuencia ${expected}–${expected + 9}.`)
  }
}

for (const [index, slide] of MASTERCLASS_SLIDES.entries()) {
  if (ids.has(slide.id)) errors.push(`ID duplicado: ${slide.id}`)
  ids.add(slide.id)
  if (!slide.title.trim()) errors.push(`Escena ${index + 1} sin título.`)
  if (!slide.note.trim()) errors.push(`Escena ${index + 1} sin notas.`)
  for (const field of ['Objetivo:', 'Qué señalar:', 'Pregunta para la audiencia:', 'Riesgo de interpretación:', 'Transición:']) {
    if (!slide.note.includes(field)) errors.push(`Escena ${slide.id} no incluye ${field} en sus notas.`)
  }
  if (slide.duration < 90) errors.push(`Escena ${slide.id} dura menos de 90 frames.`)
  const visible = [slide.eyebrow, slide.title, slide.lead, slide.definition, slide.criterion, slide.aecExample, ...(slide.items ?? [])].filter(Boolean).join(' ')
  for (const pattern of banned) if (pattern.test(visible)) errors.push(`Texto no permitido en ${slide.id}: ${pattern}`)

  if (slide.conceptNumber) {
    if (slide.conceptNumber !== index) errors.push(`La escena ${slide.id} debería enseñar el concepto ${index} y declara ${slide.conceptNumber}.`)
    if (!slide.layer) errors.push(`Concepto ${slide.conceptNumber} sin capa de conocimiento.`)
    else layers.add(slide.layer)
    if (!slide.definition?.trim()) errors.push(`Concepto ${slide.conceptNumber} sin definición.`)
    if (!slide.criterion?.trim()) errors.push(`Concepto ${slide.conceptNumber} sin criterio de decisión.`)
    if (!slide.aecExample?.trim()) errors.push(`Concepto ${slide.conceptNumber} sin ejemplo AEC.`)
    if ((slide.items?.length ?? 0) < 3) errors.push(`Concepto ${slide.conceptNumber} necesita al menos tres elementos visuales.`)
    if ((slide.definition?.length ?? 0) > 280) errors.push(`Definición demasiado larga en concepto ${slide.conceptNumber}.`)
  }
}

for (const layer of ['principle', 'pattern', 'architecture', 'product']) {
  if (!layers.has(layer)) errors.push(`La capa ${layer} no aparece en el deck.`)
}

for (const id of SIGNATURE_SLIDE_IDS) {
  if (!ids.has(id)) errors.push(`Falta escena pedagógica: ${id}`)
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}

console.log(`Masterclass OK · ${conceptSlides.length} conceptos · ${MASTERCLASS_BLOCKS.length} bloques · 4 capas · ${MASTERCLASS_SLIDES.length} escenas · IDs, notas y copy validados.`)
