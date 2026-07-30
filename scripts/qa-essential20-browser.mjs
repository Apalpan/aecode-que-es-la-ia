import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { openBrowser } from '@remotion/renderer'

const baseUrl = process.env.AECODE_QA_URL ?? 'http://127.0.0.1:5173/aecode-que-es-la-ia/'
const outputDir = 'qa/essential20-web'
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

const clickText = async (text) => {
  await page.evaluate((label) => {
    const button = [...document.querySelectorAll('button')].find((node) => node.textContent?.includes(label))
    if (!(button instanceof HTMLButtonElement)) throw new Error(`No existe el botón: ${label}`)
    if (button.disabled) throw new Error(`El botón está deshabilitado: ${label}`)
    button.click()
  }, text)
  await delay(220)
}

const clickSelector = async (selector) => {
  const point = await page.evaluate((value) => {
    const element = document.querySelector(value)
    if (!(element instanceof HTMLElement)) throw new Error(`No existe el control: ${value}`)
    const rect = element.getBoundingClientRect()
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    }
  }, selector)
  await page._client().send('Input.dispatchMouseEvent', {
    type: 'mouseMoved',
    x: point.x,
    y: point.y,
  })
  await page._client().send('Input.dispatchMouseEvent', {
    type: 'mousePressed',
    button: 'left',
    clickCount: 1,
    x: point.x,
    y: point.y,
  })
  await page._client().send('Input.dispatchMouseEvent', {
    type: 'mouseReleased',
    button: 'left',
    clickCount: 1,
    x: point.x,
    y: point.y,
  })
  await delay(220)
}

const press = async (key, code = key, modifiers = 0) => {
  await page._client().send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, modifiers })
  await page._client().send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, modifiers })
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
  await page.setViewport({ width: 1440, height: 960, deviceScaleFactor: 1, isMobile: false, hasTouch: false })
  await page.goto({ url: `${baseUrl}#/ia/esenciales`, timeout: 15_000 })
  await waitFor('.e20-cover')
  await page.evaluate((key) => localStorage.removeItem(key), storageKey)
  await page.goto({ url: `${baseUrl}#/ia/esenciales`, timeout: 15_000 })
  await waitFor('.e20-cover')

  const cover = await page.evaluate(() => ({
    hash: location.hash,
    hook: document.querySelector('.e20-cover h1')?.textContent ?? '',
    promise: document.querySelector('.e20-cover-promise')?.textContent ?? '',
    acts: document.querySelectorAll('.e20-cover-acts li').length,
    interactions: document.querySelectorAll('.e20-cover-interactions li').length,
    ctas: document.querySelectorAll('.e20-cover-actions button').length,
    logo: document.querySelector('.e20-brand-logo')?.getAttribute('src') ?? '',
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
  }))
  assert.equal(cover.hash, '#/ia/esenciales')
  assert.match(cover.hook, /Una respuesta convincente/)
  assert.match(cover.promise, /En 30 minutos/)
  assert.equal(cover.acts, 4)
  assert.equal(cover.interactions, 5)
  assert.equal(cover.ctas >= 3, true)
  assert.match(cover.logo, /logo-light\.png/)
  assert.equal(cover.overflow, false)
  await press('T', 'KeyT')
  assert.equal(await page.evaluate(() => document.querySelector('.essential20-app')?.getAttribute('data-theme')), 'dark')
  assert.match(await page.evaluate(() => document.querySelector('.e20-brand-logo')?.getAttribute('src') ?? ''), /logo-white\.png/)
  await page.goto({ url: `${baseUrl}#/ia/esenciales?theme=reload`, timeout: 15_000 })
  await waitFor('.e20-cover')
  assert.equal(await page.evaluate(() => document.documentElement.dataset.e20Theme), 'dark')
  await press('T', 'KeyT')
  assert.equal(await page.evaluate(() => document.querySelector('.essential20-app')?.getAttribute('data-theme')), 'light')
  assert.equal(
    await page.evaluate(() => performance.getEntriesByType('resource').some((entry) => entry.name.includes('Essential20MotionPreview'))),
    false,
    'La vista Remotion no debe descargarse antes de solicitarla.',
  )
  await clickText('Ver cómo funciona')
  await waitFor('.e20-motion-dialog')
  await waitFor('[aria-label="Cerrar vista previa"]')
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Cerrar vista previa')
  await waitFor('.e20-motion-player')
  assert.equal(await page.evaluate(() => Boolean(document.querySelector('.e20-motion-player'))), true)
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Cerrar vista previa')
  assert.equal(
    await page.evaluate(() => performance.getEntriesByType('resource').some((entry) => entry.name.includes('Essential20MotionPreview'))),
    true,
    'La vista Remotion debe cargarse bajo demanda.',
  )
  await clickSelector('[aria-label="Cerrar vista previa"]')
  assert.equal(await page.evaluate(() => Boolean(document.querySelector('.e20-motion-dialog'))), false)
  assert.match(await page.evaluate(() => document.activeElement?.textContent ?? ''), /Ver cómo funciona/)
  await clickText('Ver cómo funciona')
  await waitFor('.e20-motion-dialog')
  await press('Escape', 'Escape')
  assert.equal(await page.evaluate(() => Boolean(document.querySelector('.e20-motion-dialog'))), false)
  assert.match(await page.evaluate(() => document.activeElement?.textContent ?? ''), /Ver cómo funciona/)
  await screenshot('01-cover')

  await page.goto({ url: `${baseUrl}#/ia/esenciales/1`, timeout: 15_000 })
  await waitFor('.e20-individual-main')
  assert.equal(await page.evaluate(() => document.querySelector('.e20-editorial h1')?.textContent), 'Inteligencia Artificial')
  assert.equal(await page.evaluate(() => document.querySelectorAll('.e20-option').length), 4)
  await press('ArrowRight', 'ArrowRight')
  assert.equal(await page.evaluate(() => location.hash), '#/ia/esenciales/1')
  assert.equal(await page.evaluate(() => Boolean(document.querySelector('.e20-analysis'))), false)
  await press('H', 'KeyH')
  assert.match(await page.evaluate(() => document.querySelector('.e20-hint')?.textContent ?? ''), /Pista de mecanismo/)
  await press('X', 'KeyX')
  const eliminated = await page.evaluate(() => ({
    count: document.querySelectorAll('.e20-option:disabled').length,
    correctDisabled: document.querySelector('.e20-option:first-child')?.disabled,
  }))
  assert.equal(eliminated.count, 1)
  assert.equal(eliminated.correctDisabled, false)
  await press('1', 'Digit1')
  assert.equal(await page.evaluate(() => document.querySelector('.e20-option')?.getAttribute('aria-pressed')), 'true')
  assert.equal(await page.evaluate(() => Boolean(document.querySelector('.e20-analysis'))), false)
  await press('Enter', 'Enter')
  await waitFor('.e20-analysis-compact')
  assert.equal(await page.evaluate(() => document.querySelectorAll('.e20-option').length), 0)
  assert.match(await page.evaluate(() => document.querySelector('.e20-source')?.textContent ?? ''), /Fuente/)
  await press('C', 'KeyC')
  assert.equal(await page.evaluate(() => document.querySelectorAll('.e20-decision-lens article').length), 2)
  await page.evaluate(() => {
    const textarea = document.querySelector('.e20-evidence-prompt textarea')
    if (!(textarea instanceof HTMLTextAreaElement)) throw new Error('No existe evidencia breve.')
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')?.set
    setter?.call(textarea, 'La IA conecta una entrada con una salida útil y una validación humana.')
    textarea.dispatchEvent(new Event('input', { bubbles: true }))
  })
  await delay()
  await clickText('Lo tenía claro')
  await press('ArrowRight', 'ArrowRight')
  assert.equal(await page.evaluate(() => location.hash), '#/ia/esenciales/2')

  await page.evaluate((key) => localStorage.removeItem(key), storageKey)
  await page.goto({ url: `${baseUrl}#/ia/esenciales/1`, timeout: 15_000 })
  await waitFor('.e20-individual-main')
  await clickText('Aula')
  await waitFor('.e20-classroom-question')
  assert.equal(await page.evaluate(() => Boolean(document.querySelector('.e20-thesis'))), false)
  assert.equal(await page.evaluate(() => Boolean(document.querySelector('.e20-visual'))), false)
  await press('ArrowRight', 'ArrowRight')
  assert.equal(await page.evaluate(() => location.hash), '#/ia/esenciales/1')
  await press('1', 'Digit1')
  await press('1', 'Digit1')
  await press('2', 'Digit2')
  assert.equal(await page.evaluate(() => document.querySelector('.e20-vote-controls strong')?.textContent), '3 votos')
  await clickText('Mostrar conteo')
  assert.match(await page.evaluate(() => document.querySelector('.e20-classroom-options')?.textContent ?? ''), /2 votos/)
  await press('Enter', 'Enter')
  await waitFor('.e20-classroom-answer')
  assert.equal(await page.evaluate(() => Boolean(document.querySelector('.e20-thesis'))), true)
  assert.equal(await page.evaluate(() => document.querySelectorAll('.e20-vote-results > div').length), 4)
  await press('Enter', 'Enter')
  await waitFor('.e20-classroom-transfer')
  assert.match(await page.evaluate(() => document.querySelector('.e20-classroom-transfer')?.textContent ?? ''), /Regla mental/)
  assert.match(await page.evaluate(() => document.querySelector('.e20-classroom-transfer')?.textContent ?? ''), /Fuente/)
  await press('Enter', 'Enter')
  assert.equal(await page.evaluate(() => location.hash), '#/ia/esenciales/2')

  await page.goto({ url: `${baseUrl}#/ia/esenciales/5`, timeout: 15_000 })
  await waitFor('.e20-classroom-question')
  await press('1', 'Digit1')
  await press('Enter', 'Enter')
  await press('Enter', 'Enter')
  await press('Enter', 'Enter')
  await waitFor('.e20-checkpoint')
  assert.equal(await page.evaluate(() => document.querySelectorAll('.e20-checkpoint-concepts > span').length), 5)
  assert.equal(await page.evaluate(() => document.querySelectorAll('.e20-checkpoint-rubric li').length), 3)
  assert.equal(await page.evaluate(() => Boolean(document.querySelector('.e20-timer'))), true)
  await clickText('Iniciar')
  await clickText('Pausar')
  await clickText('Reiniciar')
  await page.evaluate(() => {
    document.querySelectorAll('.e20-checkpoint-rubric button').forEach((button) => {
      if (button instanceof HTMLButtonElement) button.click()
    })
    const input = document.querySelector('.e20-checkpoint-evidence input')
    if (!(input instanceof HTMLInputElement)) throw new Error('No existe evidencia del checkpoint.')
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
    setter?.call(input, 'La sala separó entrenamiento, inferencia y validación humana.')
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
  await delay()
  await clickText('Completar checkpoint')
  const persistedCheckpoint = await page.evaluate((key) => {
    const state = JSON.parse(localStorage.getItem(key) ?? '{}')
    return {
      version: state.version,
      checkpoint: state.scenes?.['esencial-05']?.checkpointComplete,
      classroomSceneCount: Object.keys(state.scenes ?? {}).length,
      completedAt: state.completedAt,
    }
  }, storageKey)
  assert.equal(persistedCheckpoint.version, 3)
  assert.equal(persistedCheckpoint.checkpoint, undefined)
  assert.equal(persistedCheckpoint.classroomSceneCount, 0)
  assert.equal(persistedCheckpoint.completedAt, undefined)
  await screenshot('02-classroom-checkpoint')

  await page.goto({ url: `${baseUrl}#/ia/esenciales/resultados`, timeout: 15_000 })
  await waitFor('.e20-results')
  assert.equal(await page.evaluate(() => document.querySelectorAll('.e20-diagnostic-grid article').length), 4)
  assert.match(await page.evaluate(() => document.querySelector('.e20-diagnostic-grid')?.textContent ?? ''), /No evaluado/)
  assert.equal(await page.evaluate(() => document.querySelectorAll('.e20-pilot-fields textarea').length), 7)
  assert.match(await page.evaluate(() => document.querySelector('.e20-evidence-panel')?.textContent ?? ''), /Evidencias breves/)
  assert.match(await page.evaluate(() => document.querySelector('.e20-journey-status')?.textContent ?? ''), /Piloto vacío/)
  await page.evaluate(() => {
    const textarea = document.querySelector('.e20-pilot-fields textarea')
    if (!(textarea instanceof HTMLTextAreaElement)) throw new Error('No existe campo de proceso.')
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')?.set
    setter?.call(textarea, 'Clasificar RFIs por riesgo técnico')
    textarea.dispatchEvent(new Event('input', { bubbles: true }))
  })
  await delay()
  await page.goto({ url: `${baseUrl}#/ia/esenciales/resultados?persist=1`, timeout: 15_000 })
  await waitFor('.e20-results')
  assert.equal(await page.evaluate(() => document.querySelector('.e20-pilot-fields textarea')?.value), 'Clasificar RFIs por riesgo técnico')
  assert.match(await page.evaluate(() => document.querySelector('.e20-journey-status')?.textContent ?? ''), /Piloto en construcción/)
  await screenshot('03-results')

  await page.evaluate((key) => localStorage.setItem(key, '{corrupto'), storageKey)
  await page.goto({ url: `${baseUrl}#/ia/esenciales`, timeout: 15_000 })
  await waitFor('.e20-cover')
  assert.equal(await page.evaluate(() => document.querySelector('.e20-cover-outcome dd')?.textContent), '0/20')

  await page.evaluate((key) => localStorage.setItem(key, JSON.stringify({
    version: 1,
    mode: 'individual',
    lastScene: 1,
    scenes: {
      'esencial-01': {
        selectedId: 'a',
        revealed: true,
        confidence: 'sure',
        answeredAt: '2026-07-29T00:00:00.000Z',
      },
    },
  })), storageKey)
  await page.goto({ url: `${baseUrl}#/ia/esenciales/resultados?migrate=1`, timeout: 15_000 })
  await waitFor('.e20-results')
  assert.equal(await page.evaluate(() => document.querySelector('.e20-diagnostic-grid article strong')?.textContent?.includes('1/1')), true)
  assert.equal(await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? '{}').version, storageKey), 3)
  assert.equal(await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? '{}').completedAt, storageKey), undefined)

  await page.evaluate((key) => {
    const scenes = {}
    for (let number = 1; number <= 20; number += 1) {
      const id = `esencial-${String(number).padStart(2, '0')}`
      scenes[id] = {
        selectedId: 'a',
        revealed: true,
        confidence: 'sure',
        answeredAt: '2026-07-30T00:00:00.000Z',
        ...(number % 5 === 0
          ? {
              checkpointComplete: true,
              checkpointChecks: [true, true, true],
              reflection: 'Criterio individual documentado.',
            }
          : {}),
      }
    }
    localStorage.setItem(key, JSON.stringify({
      version: 3,
      mode: 'individual',
      lastScene: 20,
      scenes,
      pilot: {
        proceso: 'Clasificar RFIs',
        entrada: '',
        salida: '',
        evidencia: 'Comparación con revisión técnica',
        limiteHumano: 'Aprobación final del coordinador',
        responsable: 'Coordinador BIM',
        metrica: 'Tiempo y tasa de corrección',
      },
      completedAt: '2026-07-30T00:00:00.000Z',
    }))
  }, storageKey)
  await page.goto({ url: `${baseUrl}#/ia/esenciales/resultados?complete=1`, timeout: 15_000 })
  await waitFor('.e20-results')
  assert.match(await page.evaluate(() => document.querySelector('.e20-results-hero h1')?.textContent ?? ''), /listos para revisión/)
  assert.match(await page.evaluate(() => document.querySelector('.e20-journey-status')?.textContent ?? ''), /Piloto listo para revisar/)

  await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1, isMobile: false, hasTouch: false })
  await page.evaluate((key) => {
    const state = JSON.parse(localStorage.getItem(key) ?? '{}')
    state.version = 3
    state.mode = 'classroom'
    state.pilot = state.pilot ?? {}
    localStorage.setItem(key, JSON.stringify(state))
  }, storageKey)
  await page.goto({ url: `${baseUrl}#/ia/esenciales/1?classroom=720`, timeout: 15_000 })
  await waitFor('.e20-classroom-question')
  const classroom720 = await page.evaluate(() => {
    const header = document.querySelector('.e20-header')?.getBoundingClientRect()
    const footer = document.querySelector('.e20-footer')?.getBoundingClientRect()
    return {
      documentScroll: document.documentElement.scrollHeight > document.documentElement.clientHeight,
      appScroll: document.querySelector('.essential20-app').scrollHeight > document.querySelector('.essential20-app').clientHeight,
      headerVisible: Boolean(header && header.top >= 0),
      footerVisible: Boolean(footer && footer.bottom <= innerHeight + 1),
    }
  })
  assert.equal(classroom720.documentScroll, false)
  assert.equal(classroom720.appScroll, false)
  assert.equal(classroom720.headerVisible, true)
  assert.equal(classroom720.footerVisible, true)
  await screenshot('04-classroom-1280x720')

  await page.setViewport({ width: 320, height: 720, deviceScaleFactor: 1, isMobile: true, hasTouch: true })
  await page.goto({ url: `${baseUrl}#/ia/esenciales`, timeout: 15_000 })
  await waitFor('.e20-cover')
  const mobile = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    minTarget: Math.min(...[...document.querySelectorAll('.essential20-app button')].map((button) => {
      const rect = button.getBoundingClientRect()
      return rect.width > 0 && rect.height > 0 ? Math.min(rect.width, rect.height) : Number.POSITIVE_INFINITY
    })),
  }))
  assert.equal(mobile.overflow, false)
  assert.equal(mobile.minTarget >= 44, true, `Target mínimo: ${mobile.minTarget}px`)

  await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1, isMobile: false, hasTouch: false })
  await page.goto({ url: `${baseUrl}#/ia/esenciales/1?modal=1`, timeout: 15_000 })
  await waitFor('.essential20-app')
  await page.evaluate(() => {
    const trigger = document.querySelector('[aria-label="Abrir índice"]')
    if (!(trigger instanceof HTMLButtonElement)) throw new Error('No existe botón de índice.')
    trigger.click()
  })
  await waitFor('#e20-index-dialog')
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Cerrar índice')
  await press('Tab', 'Tab', 8)
  assert.match(await page.evaluate(() => document.activeElement?.textContent ?? ''), /20/)
  await press('Tab', 'Tab')
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Cerrar índice')
  await press('Escape', 'Escape')
  assert.equal(await page.evaluate(() => Boolean(document.querySelector('#e20-index-dialog'))), false)
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'Abrir índice')

  await page._client().send('Emulation.setEmulatedMedia', {
    media: 'screen',
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
  })
  await page.goto({ url: `${baseUrl}#/ia/esenciales?reduced=1`, timeout: 15_000 })
  await waitFor('.e20-cover')
  const reduced = await page.evaluate(() => getComputedStyle(document.querySelector('.e20-primary-button')).transitionDuration)
  assert.match(reduced, /0\.00001s|1e-05s|0\.01ms|0s/)
  await clickText('Ver cómo funciona')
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
  assert.deepEqual(severeLogs, [])
  const warningLogs = browserLogs.filter((log) => log.type === 'warning')
  assert.deepEqual(warningLogs, [])
  assert.equal(
    browserLogs.some((log) => JSON.stringify(log).includes('EncodingError')),
    false,
    'Remotion no debe emitir advertencias de decodificación.',
  )
  console.log('QA Essential20 v4 OK · logo y temas AECODE, Remotion bajo demanda, aula efímera, cierre íntegro, 1280x720, 320px, foco y rutas legacy.')
} finally {
  await page.close().catch(() => undefined)
  await browser.close({ silent: true }).catch(() => undefined)
}
