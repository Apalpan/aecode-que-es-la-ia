import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { openBrowser } from '@remotion/renderer'

const baseUrl = process.env.AECODE_QA_URL ?? 'http://127.0.0.1:5173/aecode-que-es-la-ia/'
const outputDir = 'qa/bridges-web'
const delay = (milliseconds = 180) => new Promise((resolve) => setTimeout(resolve, milliseconds))
const bridgeIds = [
  'fundamentos-control',
  'datos-ml',
  'redes-generalizacion',
  'tokens-atencion',
  'inferencia-multimodal',
  'contexto-rag',
  'agentes-arquitectura',
  'roi-gobernanza',
]

await mkdir(outputDir, { recursive: true })
const browser = await openBrowser('chrome', { logLevel: 'error' })
const browserLogs = []
const page = await browser.newPage({
  context: () => null,
  logLevel: 'error',
  indent: false,
  pageIndex: 0,
  onBrowserLog: (log) => browserLogs.push(log),
  onLog: () => undefined,
})

page.setDefaultNavigationTimeout(15_000)
page.setDefaultTimeout(5_000)

const waitFor = async (selector, timeout = 7_000) => {
  const startedAt = Date.now()
  while (Date.now() - startedAt < timeout) {
    if (await page.evaluate((value) => Boolean(document.querySelector(value)), selector)) return
    await delay(80)
  }
  throw new Error(`No apareció ${selector}`)
}

const press = async (key, code = key) => {
  const keyCodes = {
    ArrowRight: 39,
    ArrowLeft: 37,
    Enter: 13,
    '0': 48,
    '1': 49,
    '2': 50,
    '3': 51,
    '4': 52,
    s: 83,
    d: 68,
    a: 65,
    t: 84,
    r: 82,
  }
  const windowsVirtualKeyCode = keyCodes[key] ?? key.toUpperCase().charCodeAt(0)
  await page._client().send('Input.dispatchKeyEvent', {
    type: 'keyDown',
    key,
    code,
    windowsVirtualKeyCode,
    nativeVirtualKeyCode: windowsVirtualKeyCode,
  })
  await page._client().send('Input.dispatchKeyEvent', {
    type: 'keyUp',
    key,
    code,
    windowsVirtualKeyCode,
    nativeVirtualKeyCode: windowsVirtualKeyCode,
  })
  await delay(220)
}

const screenshot = async (name) => {
  const { value } = await page._client().send('Page.captureScreenshot', {
    format: 'png',
    fromSurface: true,
    captureBeyondViewport: false,
  })
  await writeFile(`${outputDir}/${name}.png`, Buffer.from(value.data, 'base64'))
}

try {
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1, isMobile: false, hasTouch: false })
  await page.goto({ url: `${baseUrl}#/ia/21`, timeout: 15_000 })
  await waitFor('.mc-deck')
  assert.match(await page.evaluate(() => document.querySelector('.mc-canvas')?.getAttribute('aria-label') ?? ''), /21 de 162:/)

  await press('ArrowRight')
  await waitFor('.bridge-frame')
  assert.match(await page.evaluate(() => location.hash), /#\/ia\/bridge\/fundamentos-control/)
  assert.equal(await page.evaluate(() => document.querySelectorAll('.bridge-option').length), 4)
  assert.match(
    await page.evaluate(() => document.querySelector('.bridge-question-progress')?.textContent?.replace(/\s+/g, ' ').trim() ?? ''),
    /^01\s*\/\s*04$/,
  )
  await delay(1_650)
  await screenshot('01-puente-pregunta')

  const initialHash = await page.evaluate(() => location.hash)
  await press('ArrowRight')
  assert.equal(await page.evaluate(() => location.hash), initialHash, 'ArrowRight no debe revelar ni saltar.')
  assert.equal(await page.evaluate(() => Boolean(document.querySelector('.bridge-analysis'))), false)

  await press('2', 'Digit2')
  assert.equal(await page.evaluate(() => document.querySelectorAll('.bridge-option[aria-pressed="true"]').length), 1)
  await press('ArrowRight')
  assert.equal(await page.evaluate(() => Boolean(document.querySelector('.bridge-analysis'))), false)

  await press('Enter')
  await waitFor('.bridge-analysis')
  assert.equal(await page.evaluate(() => document.querySelector('.bridge-option[data-state="correct"]')?.textContent?.includes('modelo aprende')), true)
  await screenshot('02-puente-analisis')

  await press('s', 'KeyS')
  assert.equal(await page.evaluate(() => document.querySelectorAll('.bridge-confidence button[data-selected]').length), 1)
  await press('ArrowRight')
  assert.equal(await page.evaluate(() => document.querySelector('.bridge-question-progress')?.textContent?.includes('02')), true)

  await page.goto({ url: `${baseUrl}#/ia/bridge/fundamentos-control`, timeout: 15_000 })
  await waitFor('.bridge-frame')
  assert.equal(await page.evaluate(() => document.querySelector('.bridge-question-progress')?.textContent?.includes('02')), true, 'La recarga debe conservar progreso.')

  await page.evaluate(() => localStorage.setItem('aecode.masterclass.bridges.v1', '{dato-corrupto'))
  await page.goto({ url: `${baseUrl}?corrupt=1#/ia/bridge/fundamentos-control`, timeout: 15_000 })
  await waitFor('.bridge-frame')
  assert.equal(await page.evaluate(() => document.querySelector('.bridge-question-progress')?.textContent?.includes('01')), true, 'Datos corruptos deben reiniciar sin romper la vista.')

  for (const bridgeId of bridgeIds) {
    await page.goto({ url: `${baseUrl}#/ia/bridge/${bridgeId}`, timeout: 15_000 })
    await waitFor(`.bridge-frame[data-bridge-id="${bridgeId}"]`)
    assert.equal(await page.evaluate(() => document.querySelectorAll('.bridge-option').length), 4)
  }

  await page._client().send('Emulation.setEmulatedMedia', {
    media: 'screen',
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
  })
  await page.goto({ url: `${baseUrl}#/ia/bridge/fundamentos-control`, timeout: 15_000 })
  await waitFor('.bridge-frame')
  assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.bridge-header')).opacity), '1')
  await page._client().send('Emulation.setEmulatedMedia', { media: 'screen', features: [] })

  await page.goto({ url: `${baseUrl}#/ia/22`, timeout: 15_000 })
  await waitFor('.mc-deck')
  assert.match(await page.evaluate(() => document.querySelector('.mc-canvas')?.getAttribute('aria-label') ?? ''), /22 de 162:/)

  await page.goto({ url: `${baseUrl}#/flashcards`, timeout: 15_000 })
  await waitFor('.lab-home')

  await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 1, isMobile: true, hasTouch: true })
  await page.goto({ url: `${baseUrl}#/ia/bridge/fundamentos-control`, timeout: 15_000 })
  await waitFor('.bridge-frame')
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false)
  await delay(1_650)
  await screenshot('03-puente-mobile')

  const severeLogs = browserLogs.filter((log) => ['error', 'fatal'].includes(log.level))
  assert.deepEqual(severeLogs, [])
  console.log('QA puentes OK · 8 rutas · revelado explícito · persistencia · corrupción · reduced motion · sin overflow.')
} finally {
  await page.close().catch(() => undefined)
  await browser.close({ silent: true }).catch(() => undefined)
}
