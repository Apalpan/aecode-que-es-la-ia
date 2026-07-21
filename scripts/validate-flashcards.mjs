import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const ts = require('typescript')
const source = readFileSync(new URL('../src/flashcards/data.ts', import.meta.url), 'utf8')
const output = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2021,
  },
}).outputText

const module = { exports: {} }
const execute = new Function('exports', 'module', output)
execute(module.exports, module)

const cards = module.exports.FLASHCARDS
const levels = ['basico', 'intermedio', 'avanzado', 'experto']
const errors = []
const ids = new Set()
const wordCount = (value) => value.trim().split(/\s+/u).filter(Boolean).length

if (!Array.isArray(cards)) errors.push('FLASHCARDS no es un arreglo.')
if (cards.length !== 20) errors.push(`Se esperaban 20 tarjetas y existen ${cards.length}.`)

for (const level of levels) {
  const count = cards.filter((card) => card.level === level).length
  if (count !== 5) errors.push(`${level}: se esperaban 5 tarjetas y existen ${count}.`)
}

for (const card of cards) {
  if (ids.has(card.id)) errors.push(`ID duplicado: ${card.id}.`)
  ids.add(card.id)
  if (card.question.length > 140) errors.push(`${card.id}: pregunta de ${card.question.length} caracteres.`)
  if (card.options.length !== 4) errors.push(`${card.id}: debe tener cuatro alternativas.`)
  if (!card.options.some((option) => option.id === card.correctId)) errors.push(`${card.id}: correctId no existe.`)
  if (new Set(card.options.map((option) => option.id)).size !== card.options.length) errors.push(`${card.id}: IDs de alternativas duplicados.`)
  if (wordCount(card.analysis.definition) > 25) errors.push(`${card.id}: definición de ${wordCount(card.analysis.definition)} palabras.`)
  const reverse = [
    card.analysis.definition,
    card.analysis.whyCorrect,
    ...Object.values(card.analysis.distractors),
    card.aecExample,
    card.memoryRule,
  ].join(' ')
  if (wordCount(reverse) > 160) errors.push(`${card.id}: reverso de ${wordCount(reverse)} palabras.`)
  if (!card.analysis.whyCorrect || !card.aecExample || !card.memoryRule || !card.source) errors.push(`${card.id}: reverso incompleto.`)
  for (const option of card.options) {
    if (option.label.length > 90) errors.push(`${card.id}/${option.id}: alternativa de ${option.label.length} caracteres.`)
    if (option.id !== card.correctId && !card.analysis.distractors[option.id]) errors.push(`${card.id}/${option.id}: falta análisis.`)
  }
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exitCode = 1
} else {
  console.log('Flashcards OK · 20 tarjetas · 5 por nivel · alternativas y análisis completos.')
}
