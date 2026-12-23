import { expect, type Page } from '@playwright/test'
import { takeFilm, test, type Film, type Line } from '../../../test/browser/behavior/film'
import { openScene } from '../../../test/browser/behavior/open-scene'

const TRACK: Line = { selector: '#track', axis: 'x', paint: 'red' }
const LIST: Line = { selector: '.view', axis: 'y', paint: 'red' }

test.skip(({ browserName }) => browserName !== 'chromium', 'only Chromium gives the frames of its screen')

function countFrames(film: Film): { readonly none: number; readonly many: number } {
  return { none: film.filter((runs) => runs.length === 0).length, many: film.filter((runs) => runs.length > 1).length }
}

function countPlaces(film: Film): number {
  return new Set(film.map(String)).size
}

async function chooseInTurn(page: Page, host: string, turns: readonly number[], pause: number): Promise<void> {
  await page.locator(host).evaluate(
    async (element, { order, wait }) => {
      for (const index of order) {
        element.querySelectorAll('button')[index]?.click()
        await new Promise((resolve) => setTimeout(resolve, wait))
      }
    },
    { order: turns, wait: pause },
  )
}

test('one choice across the track has one highlight in every frame', async ({ filmed: page }) => {
  await openScene(page, 'sliding')
  const film = await takeFilm(page, TRACK, () => chooseInTurn(page, '#track', [3], 0))
  expect(countFrames(film)).toEqual({ none: 0, many: 0 })
  expect(countPlaces(film)).toBeGreaterThan(6)
})

test('three choices 40 ms apart make one highlight that never steps back', async ({ filmed: page }) => {
  await openScene(page, 'sliding')
  const film = await takeFilm(page, TRACK, () => chooseInTurn(page, '#track', [1, 2, 3], 40))
  expect(countFrames(film)).toEqual({ none: 0, many: 0 })
  const starts = film.map(([run]) => run?.[0] ?? 0)
  expect(starts.toSorted((first, second) => first - second)).toEqual(starts)
})

test('twenty choices a second have one highlight in every frame', async ({ filmed: page }) => {
  await openScene(page, 'sliding')
  const turns = Array.from({ length: 24 }, (_, turn) => (turn * 3 + 1) % 5)
  const film = await takeFilm(page, TRACK, () => chooseInTurn(page, '#track', turns, 50))
  expect(countFrames(film)).toEqual({ none: 0, many: 0 })
  expect(countPlaces(film)).toBeGreaterThan(20)
})

test('a list that scrolls in flight keeps one highlight', async ({ filmed: page }) => {
  await openScene(page, 'sliding')
  await chooseInTurn(page, '#list', [0], 0)
  const film = await takeFilm(page, LIST, async () => {
    await chooseInTurn(page, '#list', [4], 0)
    await page.locator('.view').evaluate(async (view) => {
      for (let step = 1; step <= 10; step += 1) {
        await new Promise((resolve) => requestAnimationFrame(resolve))
        view.scrollTop = step * 8
      }
    })
  })
  expect(countFrames(film)).toEqual({ none: 0, many: 0 })
})

test('a flight goes on while the page is busy for 200 ms', async ({ filmed: page }) => {
  await openScene(page, 'sliding')
  const film = await takeFilm(page, TRACK, () =>
    page.locator('#track').evaluate(async (track) => {
      track.querySelectorAll('button')[3]?.click()
      await new Promise((resolve) => setTimeout(resolve, 40))
      const end = performance.now() + 200
      while (performance.now() < end) Math.random()
    }),
  )
  expect(countFrames(film)).toEqual({ none: 0, many: 0 })
  expect(countPlaces(film)).toBeGreaterThan(6)
})

for (const [host, axis, last] of [
  ['#track', 'x', 4],
  ['.view', 'y', 3],
] as const) {
  test(`a mouse that sweeps over ${host} carries one highlight`, async ({ filmed: page }) => {
    await openScene(page, 'sliding')
    await page.locator(host).evaluate((element) => element.querySelectorAll('[aria-checked]').forEach((tile) => tile.setAttribute('aria-checked', 'false')))
    const boxes = await page.locator(`${host} button`).evaluateAll((all) => all.map((thing) => thing.getBoundingClientRect().toJSON()))
    const [first, end] = [boxes[0], boxes[last]]
    await page.mouse.move(first.x + 20, first.y + 12)
    await page.waitForTimeout(100)
    const film = await takeFilm(page, { selector: host, axis, paint: 'blue' }, async () => {
      for (let step = 0; step <= 40; step += 1) {
        await page.mouse.move(first.x + 20 + ((end.x - first.x) * step) / 40, first.y + 12 + ((end.y - first.y) * step) / 40)
      }
    })
    expect(countFrames(film)).toEqual({ none: 0, many: 0 })
    expect(countPlaces(film)).toBeGreaterThan(6)
  })
}

test('a held arrow key moves the highlight row by row without a tail', async ({ filmed: page }) => {
  await openScene(page, 'sliding')
  await page.locator('#list button').first().focus()
  await page.keyboard.press('ArrowDown')
  await page.waitForTimeout(400)
  const film = await takeFilm(page, { ...LIST, paint: 'blue' }, async () => {
    for (let turn = 0; turn < 8; turn += 1) {
      await page.keyboard.down('ArrowDown')
      await page.waitForTimeout(33)
    }
    await page.keyboard.up('ArrowDown')
  })
  expect(countFrames(film)).toEqual({ none: 0, many: 0 })
  expect(countPlaces(film)).toBeGreaterThan(4)
})
