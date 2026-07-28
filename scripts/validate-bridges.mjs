import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('../src/masterclass/bridges/data.ts', import.meta.url), 'utf8')
const checkpointConcepts = [...source.matchAll(/afterConcept:\s*(\d+)/g)].map((match) => Number(match[1]))
const questionIds = [...source.matchAll(/'b\d{2}-(?:recall|contrast|mechanism|transfer)'/g)].map((match) => match[0])
const correctIds = [...source.matchAll(/\n\s*'[a-d]',\n\s*\[/g)]
const analyses = [...source.matchAll(/analysis:\s*'/g)]
const questionCalls = [...source.matchAll(/\n\s+question\(/g)]

assert.deepEqual(checkpointConcepts, [20, 40, 60, 80, 100, 120, 140, 160], 'Los checkpoints deben aparecer cada 20 conceptos.')
assert.equal(questionIds.length, 32, 'Se requieren exactamente 32 preguntas.')
assert.equal(new Set(questionIds).size, 32, 'Los IDs de preguntas deben ser únicos.')
assert.equal(correctIds.length, 32, 'Cada pregunta debe declarar una respuesta correcta.')
assert.equal(analyses.length, 128, 'Cada una de las cuatro alternativas debe tener análisis.')
assert.equal((source.match(/whyCorrect:/g) ?? []).length, 1, 'El helper debe conservar whyCorrect.')
assert.equal((source.match(/aecTransfer:/g) ?? []).length, 1, 'El helper debe conservar transferencia AEC.')
assert.equal((source.match(/memoryRule:/g) ?? []).length, 1, 'El helper debe conservar regla mental.')
assert.equal(questionCalls.length, 32, 'Cada pregunta debe usar el contrato completo del helper.')

console.log('Puentes OK · 8 checkpoints · 32 preguntas · 128 análisis de alternativas.')
