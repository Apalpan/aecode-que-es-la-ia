import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, extname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const nativeRequire = createRequire(import.meta.url)
const ts = nativeRequire('typescript')
const moduleCache = new Map()

function loadTypescript(filePath) {
  const absolutePath = resolve(filePath)
  if (moduleCache.has(absolutePath)) return moduleCache.get(absolutePath).exports

  const module = { exports: {} }
  moduleCache.set(absolutePath, module)
  const source = readFileSync(absolutePath, 'utf8')
  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2021,
      esModuleInterop: true,
    },
    fileName: absolutePath,
  }).outputText

  const localRequire = (specifier) => {
    if (!specifier.startsWith('.')) return nativeRequire(specifier)
    const unresolved = resolve(dirname(absolutePath), specifier)
    const candidate = extname(unresolved) ? unresolved : `${unresolved}.ts`
    return loadTypescript(candidate)
  }

  const execute = new Function('exports', 'module', 'require', '__filename', '__dirname', output)
  execute(module.exports, module, localRequire, absolutePath, dirname(absolutePath))
  return module.exports
}

const scriptsDir = dirname(fileURLToPath(import.meta.url))
const essential = loadTypescript(resolve(scriptsDir, '../src/essential20/data.ts'))
const flashcards = loadTypescript(resolve(scriptsDir, '../src/flashcards/data.ts'))
const scenes = essential.ESSENTIAL_SCENES
const metadata = essential.ESSENTIAL_METADATA
const acts = essential.ESSENTIAL_ACTS
const cards = flashcards.FLASHCARDS
const errors = []

if (!Array.isArray(scenes) || scenes.length !== 20) {
  errors.push(`Se esperaban exactamente 20 escenas y existen ${scenes?.length ?? 0}.`)
}
if (!Array.isArray(acts) || acts.length !== 4) {
  errors.push(`Se esperaban exactamente 4 actos y existen ${acts?.length ?? 0}.`)
}

const ids = new Set()
const numbers = new Set()
for (const scene of scenes ?? []) {
  if (ids.has(scene.id)) errors.push(`ID de escena duplicado: ${scene.id}.`)
  ids.add(scene.id)
  if (numbers.has(scene.number)) errors.push(`Número de escena duplicado: ${scene.number}.`)
  numbers.add(scene.number)
  if (!cards.some((card) => card.id === scene.flashcardId)) {
    errors.push(`${scene.id}: flashcard inexistente ${scene.flashcardId}.`)
  }
  if (scene.card?.id !== scene.flashcardId) {
    errors.push(`${scene.id}: la escena no resuelve su flashcard canónica.`)
  }
  if (!scene.thesis || !scene.mechanism || !scene.contrast || !scene.visualKind) {
    errors.push(`${scene.id}: metadata editorial incompleta.`)
  }
}

for (const act of acts ?? []) {
  const count = scenes.filter((scene) => scene.act === act.number).length
  if (count !== 5) errors.push(`Acto ${act.number}: se esperaban 5 escenas y existen ${count}.`)
}

const checkpoints = scenes.filter((scene) => scene.checkpoint).map((scene) => scene.number)
if (checkpoints.join(',') !== '5,10,15,20') {
  errors.push(`Checkpoints inválidos: ${checkpoints.join(',') || 'ninguno'}.`)
}

for (const item of metadata ?? []) {
  const duplicatedAnswerFields = ['question', 'options', 'correctId', 'analysis', 'aecExample', 'memoryRule']
    .filter((field) => Object.hasOwn(item, field))
  if (duplicatedAnswerFields.length) {
    errors.push(`${item.id}: metadata duplica campos de respuesta (${duplicatedAnswerFields.join(', ')}).`)
  }
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exitCode = 1
} else {
  console.log('Essential20 OK · 20 escenas · 4 actos de 5 · checkpoints 5/10/15/20 · 20 flashcards canónicas.')
}
