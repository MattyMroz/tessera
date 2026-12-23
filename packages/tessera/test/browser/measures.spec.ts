import { expect, test, type Page } from '@playwright/test'
import { openLab, withLab, type Lab } from '../perf/lab'
import { listLayers } from '../perf/layers'
import { findNew, listSharedListeners } from '../perf/listeners'
import { atPace, measureChange, MODE } from '../perf/main-thread'
import { analyzeMotion } from '../perf/motion-frames'
import { COMMIT_MARK } from '../perf/react-commits'
import { recordTrace } from '../perf/trace'
import { touchPiece } from '../perf/visit'
import { waitForStage } from './open'

const STYLES = `
  :root { --ink: #141417 } [data-mode='dark'] { --ink: #f2f2f2 }
  button { appearance: none; width: 120px; height: 32px; border: 0; background: #ebebee } i { color: var(--ink) }
  [data-piece='slides'] button { transition: translate 240ms } [data-piece='slides'] button:hover { translate: 24px 0 }
  [data-piece='grows'] button { transition: width 240ms } [data-piece='grows'] button:hover { width: 200px }
  [data-piece='promoted'] button { will-change: transform }
  [data-piece='spins'] button { animation: spin 1s linear infinite } @keyframes spin { to { rotate: 1turn } }
  [data-piece='scrolls'] button { animation: fade linear both; animation-timeline: scroll() } @keyframes fade { to { opacity: 0.5 } }`

const SCRIPT = `
  const find = (piece) => document.querySelector('[data-piece=' + piece + '] button')
  find('walks').addEventListener('pointerenter', ({ currentTarget }) => {
    let step = 0
    const walk = () => { currentTarget.style.translate = step + 'px'; step += 1; if (step < 20) requestAnimationFrame(walk) }
    walk()
  })
  find('waits').addEventListener('click', () => { const start = performance.now(); while (performance.now() - start < 100); })
  find('chooses').addEventListener('click', () => console.debug('${COMMIT_MARK}', 'chooses'))
  find('opens').addEventListener('click', () => { document.body.append(document.createElement('aside')); console.debug('${COMMIT_MARK}', 'page') })
  if (location.search === '?listens') document.addEventListener('keydown', () => undefined)`

const PIECES = ['slides', 'grows', 'walks', 'waits', 'chooses', 'opens', 'promoted', 'spins', 'scrolls']

test.skip(({ browserName }) => browserName !== 'chromium', 'the measures read the trace and the layers of Chromium')

async function openPieces(page: Page, search = ''): Promise<Lab> {
  const buttons = PIECES.map((piece) => `<div data-piece="${piece}"><button>${piece}</button></div>`).join('')
  const body = `<!doctype html><html data-mode="light"><style>${STYLES}</style><body>${buttons}${'<i>word</i> '.repeat(3000)}<script>${SCRIPT}</script></body></html>`
  await page.route('**/measures*', (route) => route.fulfill({ contentType: 'text/html', body }))
  const lab = await openLab(page, await page.context().newCDPSession(page))
  await page.goto(`/measures${search}`)
  return lab
}

test('a motion of the width and a motion walked by a script are found on the main thread, a slide is not', async ({ page }) => {
  const lab = await openPieces(page)
  expect(await touchPiece(lab, 'slides')).toMatchObject({ motion: { worst: 0, causes: [] } })
  expect((await touchPiece(lab, 'grows')).motion.causes).toContain('width on the main thread')
  expect((await touchPiece(lab, 'walks')).motion.causes).toEqual(['a new style from requestAnimationFrame in every frame'])
})

test('a slide is counted as a motion, so a missing motion cannot pass for a clean one', async ({ page }) => {
  const lab = await openPieces(page)
  const events = await recordTrace(lab, () => page.locator('[data-piece="slides"] button').hover())
  expect(analyzeMotion(events).motions).toBe(1)
})

test('a layer that a piece keeps at rest is found, one of a spinning thing is not', async ({ page }) => {
  const layers = await listLayers(await openPieces(page))
  expect(layers.map(({ piece }) => piece).toSorted()).toEqual(['promoted', 'scrolls'])
  expect(layers.find(({ piece }) => piece === 'promoted')?.reasons).toEqual(['WillChangeTransform'])
})

test('a listener added to the document is found', async ({ page }) => {
  const few = await listSharedListeners(await openPieces(page))
  await page.goto('/measures?listens')
  const cdp = await page.context().newCDPSession(page)
  expect(findNew(few, await listSharedListeners({ ...(await openPieces(page, '?listens')), cdp }))).toEqual(['keydown on document'])
})

test('a slow answer to a click and the cost of a new mode are measured', async ({ page }) => {
  const lab = await openPieces(page)
  expect(await lab.answer(() => page.locator('[data-piece="waits"] button').click())).toBeGreaterThanOrEqual(80)
  expect(await atPace(lab.cdp, 4, () => measureChange(lab, MODE))).toBeGreaterThan(await measureChange(lab, MODE))
})

test('the render of a choice and the renders of something that opens are counted apart', async ({ page }) => {
  const lab = await openPieces(page)
  expect(await touchPiece(lab, 'chooses')).toMatchObject({ choice: 1, opening: 0 })
  expect(await touchPiece(lab, 'opens')).toMatchObject({ choice: 0, opening: 1 })
})

test('React names the pieces it renders', async ({ browser, baseURL }) => {
  const rendered = await withLab({ browser, origin: baseURL ?? '' }, { pieces: 'each' }, ({ page, commits }) => {
    return commits(async () => {
      await page.reload()
      await waitForStage(page)
    })
  })
  expect(rendered.join(' ')).not.toBe('')
})
