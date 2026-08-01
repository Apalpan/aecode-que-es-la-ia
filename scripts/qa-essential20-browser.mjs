import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { openBrowser } from '@remotion/renderer'

const baseUrl = process.env.AECODE_QA_URL ?? 'http://127.0.0.1:5173/aecode-que-es-la-ia/'
const outputDir = 'qa/essential20-presentation'
const storageKey = 'aecode.ia.essentials.v1'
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
    if (await page.evaluate((value) => Boolean(document.querySelector(value)), selector)) return
    await delay(80)
  }
  throw new Error(`No apareció ${selector}`)
}

const waitForImage = async (selector, timeout = 7_000) => {
  const startedAt = Date.now()
  while (Date.now() - startedAt < timeout) {
    const ready = await page.evaluate((value) => {
      const image = document.querySelector(value)
      return image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0
    }, selector)
    if (ready) return
    await delay(100)
  }
  throw new Error(`No cargó la imagen ${selector}`)
}

const press = async (key, code = key) => {
  await page._client().send('Input.dispatchKeyEvent', { type: 'keyDown', key, code })
  await page._client().send('Input.dispatchKeyEvent', { type: 'keyUp', key, code })
  await delay(280)
}

const click = async (selector) => {
  await page.evaluate((value) => {
    const element = document.querySelector(value)
    if (!(element instanceof HTMLButtonElement)) throw new Error(`No existe ${value}`)
    if (element.disabled) throw new Error(`${value} está deshabilitado`)
    element.click()
  }, selector)
  await delay(300)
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
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false, hasTouch: false })
  await page.goto({ url: `${baseUrl}#/ia/esenciales`, timeout: 15_000 })
  await waitFor('.flash-presentation')
  await page.evaluate((key) => localStorage.removeItem(key), storageKey)
  await page.goto({ url: `${baseUrl}#/ia/esenciales`, timeout: 15_000 })
  await waitFor('.fp-card')

  const initial = await page.evaluate(() => ({
    title: document.querySelector('.fp-question-panel h1')?.textContent,
    question: document.querySelector('.fp-question')?.textContent,
    options: document.querySelectorAll('.fp-option').length,
    headerText: document.querySelector('.fp-header')?.textContent?.trim(),
    logo: document.querySelector('.fp-logo')?.getAttribute('src'),
    buttons: document.querySelectorAll('.fp-toolbar button').length,
    documentScroll: document.documentElement.scrollHeight > innerHeight + 1,
    horizontalOverflow: document.documentElement.scrollWidth > innerWidth + 1,
  }))
  assert.equal(initial.title, 'Inteligencia Artificial')
  assert.match(initial.question ?? '', /sistema de inteligencia artificial/)
  assert.equal(initial.options, 4)
  assert.equal(initial.headerText, '', 'El encabezado no debe repetir un título textual.')
  assert.match(initial.logo ?? '', /logo-light\.png/)
  assert.equal(initial.buttons, 5)
  assert.equal(initial.documentScroll, false)
  assert.equal(initial.horizontalOverflow, false)
  await screenshot('01-frente-light')

  await press('H', 'KeyH')
  assert.match(await page.evaluate(() => document.querySelector('.fp-hint')?.textContent ?? ''), /Entrada/)
  await press('X', 'KeyX')
  assert.equal(await page.evaluate(() => document.querySelectorAll('.fp-option[data-eliminated]').length), 1)
  await press('3', 'Digit3')
  assert.equal(await page.evaluate(() => document.querySelector('.fp-option:nth-child(3)')?.getAttribute('aria-pressed')), 'true')
  await press('Enter', 'Enter')
  assert.equal(await page.evaluate(() => document.querySelector('.fp-card')?.hasAttribute('data-revealed')), true)
  assert.equal(await page.evaluate(() => document.querySelectorAll('.fp-distractors li').length), 3)
  assert.match(await page.evaluate(() => document.querySelector('.fp-verdict')?.textContent ?? ''), /Revisa tu criterio/)
  assert.match(await page.evaluate(() => document.querySelector('.fp-example')?.textContent ?? ''), /AEC/)
  assert.match(await page.evaluate(() => document.querySelector('.fp-memory-row')?.textContent ?? ''), /Fuente/)
  await screenshot('02-reverso-error')

  await click('.fp-confidence button:nth-of-type(2)')
  const persisted = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? '{}'), storageKey)
  assert.equal(persisted.version, 3)
  assert.equal(persisted.scenes['esencial-01'].selectedId, 'c')
  assert.equal(persisted.scenes['esencial-01'].revealed, true)
  assert.equal(persisted.scenes['esencial-01'].confidence, 'doubt')
  await page.goto({ url: `${baseUrl}#/ia/esenciales/1?reload=1`, timeout: 15_000 })
  await waitFor('.fp-card[data-revealed]')
  assert.equal(await page.evaluate(() => document.querySelector('.fp-confidence button:nth-of-type(2)')?.getAttribute('aria-pressed')), 'true')

  await press('R', 'KeyR')
  assert.equal(await page.evaluate(() => document.querySelector('.fp-card')?.hasAttribute('data-revealed')), false)
  await press('1', 'Digit1')
  await press('Enter', 'Enter')
  assert.match(await page.evaluate(() => document.querySelector('.fp-verdict')?.textContent ?? ''), /Respuesta correcta/)
  await screenshot('03-reverso-correcto')
  await press('ArrowRight', 'ArrowRight')
  assert.equal(await page.evaluate(() => location.hash), '#/ia/esenciales/2')
  await press('ArrowLeft', 'ArrowLeft')
  assert.equal(await page.evaluate(() => location.hash), '#/ia/esenciales/1')

  await click('[aria-label="Abrir índice"]')
  await waitFor('.fp-index')
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Cerrar índice')
  assert.equal(await page.evaluate(() => document.querySelectorAll('.fp-index li').length), 20)
  assert.equal(await page.evaluate(() => document.querySelectorAll('.fp-index-grid section').length), 4)
  await screenshot('04-indice')
  await press('Escape', 'Escape')
  assert.equal(await page.evaluate(() => Boolean(document.querySelector('.fp-index'))), false)
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Abrir índice')

  assert.equal(
    await page.evaluate(() => performance.getEntriesByType('resource').some((entry) => entry.name.includes('Essential20MotionPreview'))),
    false,
    'Remotion debe cargarse sólo cuando se solicita.',
  )
  await click('[aria-label="Ver apertura animada"]')
  await waitFor('.e20-motion-dialog')
  await waitFor('.e20-motion-player')
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Cerrar vista previa')
  assert.equal(
    await page.evaluate(() => performance.getEntriesByType('resource').some((entry) => entry.name.includes('Essential20MotionPreview'))),
    true,
  )
  await screenshot('05-remotion')
  await press('Escape', 'Escape')
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Ver apertura animada')

  await press('T', 'KeyT')
  assert.equal(await page.evaluate(() => document.querySelector('.flash-presentation')?.getAttribute('data-theme')), 'dark')
  assert.match(await page.evaluate(() => document.querySelector('.fp-logo')?.getAttribute('src') ?? ''), /logo-white\.png/)
  await screenshot('06-dark')

  await page.goto({ url: `${baseUrl}#/ia/esenciales/8`, timeout: 15_000 })
  await waitFor('.fp-photo img')
  await waitForImage('.fp-photo img')
  assert.match(await page.evaluate(() => document.querySelector('.fp-photo img')?.getAttribute('src') ?? ''), /computer-vision-site\.webp/)
  assert.equal(await page.evaluate(() => document.querySelector('.fp-photo img')?.getAttribute('alt')?.length > 20), true)
  assert.equal(await page.evaluate(() => document.querySelector('.fp-photo img')?.complete), true)
  await screenshot('07-imagen-aec')

  await page.setViewport({ width: 320, height: 720, deviceScaleFactor: 1, isMobile: true, hasTouch: true })
  await page.goto({ url: `${baseUrl}#/ia/esenciales/12?mobile=1`, timeout: 15_000 })
  await waitFor('.flash-presentation')
  const mobile = await page.evaluate(() => ({
    horizontalOverflow: document.documentElement.scrollWidth > innerWidth + 1,
    minTarget: Math.min(...[...document.querySelectorAll('.flash-presentation button')].map((button) => {
      const rect = button.getBoundingClientRect()
      return rect.width > 0 && rect.height > 0 ? Math.min(rect.width, rect.height) : Number.POSITIVE_INFINITY
    })),
    photo: document.querySelector('.fp-photo img')?.getAttribute('src'),
  }))
  assert.equal(mobile.horizontalOverflow, false)
  assert.equal(mobile.minTarget >= 44, true, `Target táctil mínimo: ${mobile.minTarget}px`)
  assert.match(mobile.photo ?? '', /rag-evidence-desk\.webp/)
  await screenshot('08-mobile-320')

  await page._client().send('Emulation.setEmulatedMedia', {
    media: 'screen',
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
  })
  await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1, isMobile: false, hasTouch: false })
  await page.goto({ url: `${baseUrl}#/ia/esenciales/17?reduced=1`, timeout: 15_000 })
  await waitFor('.fp-card')
  const transition = await page.evaluate(() => getComputedStyle(document.querySelector('.fp-card-rotator')).transitionDuration)
  assert.match(transition, /0\.00001s|1e-05s|0\.01ms|0s/)
  await click('[aria-label="Ver apertura animada"]')
  await waitFor('.e20-motion-poster')
  assert.equal(await page.evaluate(() => Boolean(document.querySelector('.e20-motion-player'))), false)
  assert.match(await page.evaluate(() => document.querySelector('.e20-motion-poster')?.textContent ?? ''), /movimiento está reducida/)
  await press('Escape', 'Escape')
  await page._client().send('Emulation.setEmulatedMedia', { media: 'screen', features: [] })

  await page.goto({ url: `${baseUrl}#/flashcards`, timeout: 15_000 })
  await waitFor('.lab-home')
  await page.goto({ url: `${baseUrl}#/ia/1`, timeout: 15_000 })
  await waitFor('.mc-deck')

  const severeLogs = browserLogs.filter((log) => ['error', 'fatal'].includes(log.type ?? log.level))
  const warningLogs = browserLogs.filter((log) => log.type === 'warning')
  assert.deepEqual(severeLogs, [])
  assert.deepEqual(warningLogs, [])
  assert.equal(browserLogs.some((log) => JSON.stringify(log).includes('EncodingError')), false)
  console.log('QA Essential20 Presentation OK · presentación directa, 20 tarjetas, reverso completo, persistencia, índice, Remotion lazy, imágenes AEC, dark, 320px, reduced motion y rutas legacy.')
} finally {
  await page.close().catch(() => undefined)
  await browser.close({ silent: true }).catch(() => undefined)
}
