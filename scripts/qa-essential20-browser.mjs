import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { openBrowser } from '@remotion/renderer'

const baseUrl = process.env.AECODE_QA_URL ?? 'http://127.0.0.1:5173/aecode-que-es-la-ia/'
const outputDir = 'qa/essential20-web'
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

const screenshot = async (name) => {
  const { value } = await page._client().send('Page.captureScreenshot', {
    format: 'png',
    fromSurface: true,
    captureBeyondViewport: false,
  })
  await writeFile(`${outputDir}/${name}.png`, Buffer.from(value.data, 'base64'))
}

const press = async (key, code = key) => {
  await page._client().send('Input.dispatchKeyEvent', { type: 'keyDown', key, code })
  await page._client().send('Input.dispatchKeyEvent', { type: 'keyUp', key, code })
  await delay(220)
}

try {
  await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1, isMobile: false, hasTouch: false })
  await page.goto({ url: `${baseUrl}#/ia/esenciales`, timeout: 15_000 })
  await waitFor('.essential20-app')
  await delay()
  assert.match(await page.evaluate(() => location.hash), /#\/ia\/esenciales\/1$/)

  const cover = await page.evaluate(() => ({
    title: document.querySelector('.e20-editorial h1')?.textContent ?? '',
    scene: document.querySelector('.e20-scene-meta')?.textContent ?? '',
    options: document.querySelectorAll('.e20-option').length,
    deck: document.documentElement.dataset.deck,
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
  }))
  assert.equal(cover.title, 'Inteligencia Artificial')
  assert.match(cover.scene, /01 \/ 20/)
  assert.equal(cover.options, 4)
  assert.equal(cover.deck, 'essentials')
  assert.equal(cover.overflow, false)
  await screenshot('01-portada-slide-01')

  await page.evaluate(() => {
    const trigger = document.querySelector('[aria-label="Abrir índice"]')
    if (!(trigger instanceof HTMLButtonElement)) throw new Error('No existe el botón de índice.')
    trigger.click()
  })
  await waitFor('#e20-index-dialog')
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Cerrar índice')
  await page._client().send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', modifiers: 8 })
  await page._client().send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', modifiers: 8 })
  assert.match(await page.evaluate(() => document.activeElement?.textContent ?? ''), /20/)
  await page._client().send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab' })
  await page._client().send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab' })
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Cerrar índice')
  for (let index = 0; index < 21; index += 1) {
    await page._client().send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab' })
    await page._client().send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab' })
  }
  await delay()
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Cerrar índice')
  await press('Escape', 'Escape')
  assert.equal(await page.evaluate(() => Boolean(document.querySelector('#e20-index-dialog'))), false)
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Abrir índice')

  await page.evaluate(() => {
    const option = document.querySelectorAll('.e20-option')[1]
    if (!(option instanceof HTMLButtonElement)) throw new Error('No existe la alternativa 2.')
    option.click()
  })
  assert.equal(await page.evaluate(() => document.querySelector('.e20-reveal-button')?.hasAttribute('disabled')), false)
  await press('Enter', 'Enter')
  await waitFor('.e20-analysis')
  assert.match(await page.evaluate(() => document.querySelector('.e20-result')?.textContent ?? ''), /A ·/)
  assert.match(await page.evaluate(() => document.querySelector('.e20-analysis-grid')?.textContent ?? ''), /Transferencia AEC/)
  await screenshot('02-respuesta-revelada')

  await page.goto({ url: `${baseUrl}#/ia/esenciales/10`, timeout: 15_000 })
  await waitFor('.essential20-app')
  assert.equal(await page.evaluate(() => document.querySelector('.e20-editorial h1')?.textContent), 'Alucinación y grounding')
  assert.match(await page.evaluate(() => document.querySelector('.e20-scene-meta')?.textContent ?? ''), /Checkpoint/)

  await press('1', 'Digit1')
  assert.equal(await page.evaluate(() => document.querySelector('.e20-option')?.getAttribute('aria-pressed')), 'true')
  await press('Enter', 'Enter')
  await waitFor('.e20-analysis')
  await press('ArrowLeft', 'ArrowLeft')
  await waitFor('.essential20-app')
  assert.match(await page.evaluate(() => location.hash), /\/9$/)
  await press('ArrowRight', 'ArrowRight')
  assert.match(await page.evaluate(() => location.hash), /\/10$/)

  await page.setViewport({ width: 320, height: 720, deviceScaleFactor: 1, isMobile: true, hasTouch: true })
  await page.goto({ url: `${baseUrl}#/ia/esenciales/1`, timeout: 15_000 })
  await waitFor('.essential20-app')
  const mobile = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    minTarget: Math.min(
      ...[...document.querySelectorAll('.essential20-app button')].map((button) => {
        const rect = button.getBoundingClientRect()
        return rect.width > 0 && rect.height > 0 ? Math.min(rect.width, rect.height) : Number.POSITIVE_INFINITY
      }),
    ),
  }))
  assert.equal(mobile.overflow, false)
  assert.equal(mobile.minTarget >= 44, true, `Target mínimo detectado: ${mobile.minTarget}px`)
  await screenshot('03-mobile-320')

  await page._client().send('Emulation.setEmulatedMedia', {
    media: 'screen',
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
  })
  await page.goto({ url: `${baseUrl}?reduced=1#/ia/esenciales/1`, timeout: 15_000 })
  await waitFor('.essential20-app')
  const reduced = await page.evaluate(() => getComputedStyle(document.querySelector('.e20-option')).transitionDuration)
  assert.match(reduced, /0\.00001s|1e-05s|0\.01ms|0s/)
  await page._client().send('Emulation.setEmulatedMedia', { media: 'screen', features: [] })

  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false, hasTouch: false })
  await page.goto({ url: `${baseUrl}#/flashcards`, timeout: 15_000 })
  await waitFor('.lab-home')
  await page.goto({ url: `${baseUrl}#/ia/1`, timeout: 15_000 })
  await waitFor('.mc-deck')

  const severeLogs = browserLogs.filter((log) => ['error', 'fatal'].includes(log.level))
  assert.deepEqual(severeLogs, [])
  console.log('QA Essential20 OK · slide 1, reveal, deep link 10, teclado, 320 px, reduced motion y rutas legacy.')
} finally {
  await page.close().catch(() => undefined)
  await browser.close({ silent: true }).catch(() => undefined)
}
