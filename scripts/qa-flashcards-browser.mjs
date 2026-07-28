import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { openBrowser } from '@remotion/renderer'

const baseUrl = process.env.AECODE_QA_URL ?? 'http://127.0.0.1:5173/aecode-que-es-la-ia/'
const outputDir = 'qa/flashcards-web'
const delay = (milliseconds = 180) => new Promise((resolve) => setTimeout(resolve, milliseconds))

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
    const found = await page.evaluate((value) => Boolean(document.querySelector(value)), selector)
    if (found) return
    await delay(80)
  }
  throw new Error(`No apareció ${selector}`)
}

const clickText = async (text) => {
  await page.evaluate((label) => {
    const button = [...document.querySelectorAll('button')].find((node) => node.textContent?.includes(label))
    if (!(button instanceof HTMLButtonElement)) throw new Error(`No existe el botón: ${label}`)
    if (button.disabled) throw new Error(`El botón está deshabilitado: ${label}`)
    button.click()
  }, text)
  await delay()
}

const clickAria = async (label) => {
  await page.evaluate((value) => {
    const button = document.querySelector(`button[aria-label="${value}"]`)
    if (!(button instanceof HTMLButtonElement)) throw new Error(`No existe el botón: ${value}`)
    button.click()
  }, label)
  await delay()
}

const clickOption = async (index) => {
  await page.evaluate((optionIndex) => {
    const option = document.querySelectorAll('.answer-option')[optionIndex]
    if (!(option instanceof HTMLButtonElement)) throw new Error(`No existe la alternativa ${optionIndex + 1}`)
    option.click()
  }, index)
  await delay(320)
}

const press = async (key) => {
  const code = key === 'Enter' ? 'Enter' : `Digit${key}`
  const windowsVirtualKeyCode = key === 'Enter' ? 13 : Number(key) + 48
  await page._client().send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode })
  await page._client().send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode })
  await delay(320)
}

const screenshot = async (name) => {
  const { value } = await page._client().send('Page.captureScreenshot', {
    format: 'png',
    fromSurface: true,
    captureBeyondViewport: false,
  })
  await writeFile(`${outputDir}/${name}.png`, Buffer.from(value.data, 'base64'))
}

const currentConcept = () => page.evaluate(() => document.querySelector('.card-front h1')?.textContent ?? '')
const currentCounter = () => page.evaluate(() => document.querySelector('.study-counter')?.textContent ?? '')

try {
  await page.setViewport({ width: 1440, height: 1050, deviceScaleFactor: 1, isMobile: false, hasTouch: false })
  await page.goto({ url: `${baseUrl}#/flashcards`, timeout: 15_000 })
  await waitFor('.lab-home')

  const home = await page.evaluate(() => ({
    title: document.querySelector('h1')?.textContent ?? '',
    levels: document.querySelectorAll('.level-card').length,
    printCards: document.querySelectorAll('.print-card').length,
    theme: document.documentElement.dataset.theme,
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
  }))
  assert.match(home.title, /No memorices siglas/)
  assert.equal(home.levels, 4)
  assert.equal(home.printCards, 20)
  assert.equal(home.theme, 'light')
  assert.equal(home.overflow, false)
  await screenshot('01-portada')
  await clickAria('Cambiar a tema oscuro')
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'dark')
  await screenshot('01b-portada-dark')
  await clickAria('Cambiar a tema claro')

  await clickText('Básico')
  await clickText('Comenzar · 5 tarjetas')
  await waitFor('.card-front')
  assert.equal(await currentConcept(), 'Inteligencia Artificial')
  await screenshot('02-frente')

  await clickOption(1)
  await waitFor('.card-back')
  const firstResult = await page.evaluate(() => document.querySelector('.analysis-result')?.textContent ?? '')
  assert.match(firstResult, /Respuesta correcta/)
  await screenshot('03-error-y-analisis')
  await clickText('Dudé')
  await clickText('Siguiente concepto')
  assert.equal(await currentConcept(), 'Machine Learning')

  await page.goto({ url: `${baseUrl}#/flashcards/practice/basico`, timeout: 15_000 })
  await waitFor('.card-front')
  assert.equal(await currentConcept(), 'Machine Learning')
  assert.equal(await currentCounter(), '1/5')

  await clickText('No lo sé todavía')
  await waitFor('.card-back')
  const unknownResult = await page.evaluate(() => document.querySelector('.analysis-result small')?.textContent ?? '')
  assert.match(unknownResult, /No lo sé todavía/)
  await clickText('Era nuevo')
  await clickText('Siguiente concepto')

  await clickOption(2)
  await waitFor('.card-back')
  const correctResult = await page.evaluate(() => document.querySelector('.analysis-result')?.textContent ?? '')
  assert.match(correctResult, /Correcto/)
  await screenshot('04-reverso-correcto')
  await clickText('Lo tenía claro')
  await clickText('Siguiente concepto')

  await clickOption(3)
  await clickText('Lo tenía claro')
  await clickText('Siguiente concepto')
  await clickOption(0)
  await clickText('Lo tenía claro')
  await clickText('Ver diagnóstico')
  await waitFor('.results-view')

  const results = await page.evaluate(() => ({
    score: document.querySelector('.score-orbit span')?.textContent ?? '',
    weak: document.querySelectorAll('.weak-concepts li').length,
    review: [...document.querySelectorAll('button')].some((button) => button.textContent?.includes('Repasar conceptos débiles')),
  }))
  assert.equal(results.score, '60%')
  assert.equal(results.weak, 2)
  assert.equal(results.review, true)
  await screenshot('05-resultados')

  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1, isMobile: false, hasTouch: false })
  await clickText('Volver al inicio')
  await waitFor('.lab-home')
  await clickText('Modo aula')
  await clickText('Básico')
  await clickText('Comenzar · 5 tarjetas')
  await waitFor('.card-front')
  await press('1')
  assert.equal(await page.evaluate(() => Boolean(document.querySelector('.card-back'))), false)
  assert.equal(await page.evaluate(() => document.querySelector('.reveal-button')?.hasAttribute('disabled')), false)
  await press('Enter')
  await waitFor('.card-back')
  await screenshot('06-modo-aula')

  await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 1, isMobile: true, hasTouch: true })
  await page.goto({ url: `${baseUrl}#/flashcards`, timeout: 15_000 })
  await waitFor('.lab-home')
  const mobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)
  assert.equal(mobileOverflow, false)
  await screenshot('07-mobile-375')

  await page.setViewport({ width: 320, height: 720, deviceScaleFactor: 1, isMobile: true, hasTouch: true })
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false)
  await screenshot('07b-mobile-320')

  await page.setViewport({ width: 768, height: 1024, deviceScaleFactor: 1, isMobile: false, hasTouch: true })
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false)

  await page.evaluate(() => localStorage.setItem('aecode.flashcards.v1', '{dato-corrupto'))
  await page._client().send('Emulation.setEmulatedMedia', {
    media: 'screen',
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
  })
  await page.goto({ url: `${baseUrl}?qa=corrupt#/flashcards`, timeout: 15_000 })
  await waitFor('.lab-home')
  assert.equal(await page.evaluate(() => Boolean(document.querySelector('.resume-banner'))), false)
  assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.motion-fallback')).display !== 'none'), true)
  await page._client().send('Emulation.setEmulatedMedia', { media: 'screen', features: [] })

  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false, hasTouch: false })
  await page.goto({ url: `${baseUrl}#/ia/1`, timeout: 15_000 })
  await waitFor('.mc-deck')
  assert.match(await page.evaluate(() => document.querySelector('.mc-canvas')?.getAttribute('aria-label') ?? ''), /1 de 162:/)
  await screenshot('08-deck-preservado')
  await clickAria('Siguiente')
  assert.match(await page.evaluate(() => document.querySelector('.mc-canvas')?.getAttribute('aria-label') ?? ''), /2 de 162: Inteligencia Artificial/)
  await page.evaluate(() => {
    const button = document.querySelector('.mc-count')
    if (!(button instanceof HTMLButtonElement)) throw new Error('No existe el índice de masterclass.')
    button.click()
  })
  await waitFor('.mc-overview-panel')
  assert.equal(await page.evaluate(() => document.querySelectorAll('.mc-modules button').length), 16)
  assert.equal(await page.evaluate(() => document.querySelectorAll('.mc-layer-filters button').length), 5)
  assert.equal(await page.evaluate(() => document.querySelectorAll('.mc-index-list li').length), 170)
  assert.equal(await page.evaluate(() => document.querySelectorAll('.mc-index-list button.bridge').length), 8)
  await page.evaluate(() => {
    const input = document.querySelector('.mc-overview-head input')
    if (!(input instanceof HTMLInputElement)) throw new Error('No existe búsqueda del índice.')
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
    setter?.call(input, 'RAG')
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
  await delay()
  assert.equal(await page.evaluate(() => document.querySelectorAll('.mc-index-list li').length > 0), true)
  await screenshot('08b-masterclass-overview')
  await clickAria('Cerrar índice')
  assert.equal(await page.evaluate(() => Boolean(document.querySelector('.mc-overview'))), false)

  const severeLogs = browserLogs.filter((log) => ['error', 'fatal'].includes(log.level))
  assert.deepEqual(severeLogs, [])

  console.log('QA web OK · laboratorio completo + masterclass 162 escenas canónicas, 8 puentes, 16 bloques, búsqueda y navegación.')
} finally {
  await page.close().catch(() => undefined)
  await browser.close({ silent: true }).catch(() => undefined)
}
