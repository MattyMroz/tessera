import { expect, test, type Locator, type Page } from '@playwright/test'
import { openScene } from '../../../test/browser/behavior/open-scene'
import { finishAll, freezeAt, listMarks, measureGap, readBox, readPill } from '../../../test/browser/behavior/pill'

const UNSEEN = 0.25

function thingIn(page: Page, host: string, name: string): Locator {
  return page.locator(`${host} button`, { hasText: name })
}

function pillIn(page: Page, host: string, look: string): Locator {
  return page.locator(`${host} > [data-look='${look}']`)
}

async function choose(thing: Locator): Promise<void> {
  await thing.evaluate((element) => element instanceof HTMLElement && element.click())
}

async function mark(thing: Locator, attribute: string, value: string): Promise<void> {
  await thing.evaluate((element, [name, text]) => element.setAttribute(name, text), [attribute, value] as const)
}

test('a choice flies from the old thing to the new one and leaves no mark behind', async ({ page }) => {
  await openScene(page, 'sliding')
  const pill = pillIn(page, '#track', 'chosen')
  expect(await listMarks(page)).toEqual([])
  await choose(thingIn(page, '#track', 'Monthly'))
  expect(await freezeAt(page, 0)).toBe(2)
  expect(await listMarks(page)).toEqual(['data-flying on chosen', 'data-flown=chosen on Monthly'])
  expect(measureGap(await readPill(pill), await readBox(thingIn(page, '#track', 'Daily')))).toBeLessThan(UNSEEN)
  await freezeAt(page, 335.9)
  expect(measureGap(await readPill(pill), await readBox(thingIn(page, '#track', 'Monthly')))).toBeLessThan(UNSEEN)
  await finishAll(page)
  expect(await listMarks(page)).toEqual([])
})

test('a flight taken over starts from where the highlight is', async ({ page }) => {
  await openScene(page, 'sliding')
  const pill = pillIn(page, '#track', 'chosen')
  await choose(thingIn(page, '#track', 'Monthly'))
  await freezeAt(page, 60)
  const caught = await readPill(pill)
  await choose(thingIn(page, '#track', 'Never'))
  await freezeAt(page, 0)
  expect(measureGap(await readPill(pill), caught)).toBeLessThan(UNSEEN)
  expect(await listMarks(page)).toEqual(['data-flying on chosen', 'data-flown=chosen on Never'])
})

test('a highlight that leaves the group fades in place and comes back from there with the strength it has', async ({ page }) => {
  await openScene(page, 'sliding')
  const pill = pillIn(page, '#track', 'hover')
  await thingIn(page, '#track', 'Never').hover()
  await finishAll(page)
  await page.mouse.move(1, 1)
  await freezeAt(page, 60)
  const fading = await readPill(pill)
  expect(measureGap(fading, await readBox(thingIn(page, '#track', 'Never')))).toBeLessThan(UNSEEN)
  expect(fading.opacity).toBeGreaterThan(0.2)
  expect(fading.opacity).toBeLessThan(0.8)
  await thingIn(page, '#track', 'Every').hover()
  await freezeAt(page, 0)
  const back = await readPill(pill)
  expect(back.opacity).toBeCloseTo(fading.opacity, 2)
  expect(measureGap(back, fading)).toBeLessThan(UNSEEN)
  await freezeAt(page, 150)
  expect((await readPill(pill)).opacity).toBe(1)
  await finishAll(page)
  expect(await listMarks(page)).toEqual(['data-lit on Every two weeks'])
})

test('a highlight that comes back after the fade stands on its thing at once', async ({ page }) => {
  await openScene(page, 'sliding')
  await thingIn(page, '#track', 'Never').hover()
  await page.mouse.move(1, 1)
  await finishAll(page)
  expect(await listMarks(page)).toEqual([])
  await thingIn(page, '#track', 'Every').hover()
  expect(await listMarks(page)).toEqual(['data-lit on Every two weeks'])
})

test('a highlight that leaves in flight goes on to its thing while it fades', async ({ page }) => {
  await openScene(page, 'sliding')
  const pill = pillIn(page, '#track', 'hover')
  await thingIn(page, '#track', 'Every').hover()
  await thingIn(page, '#track', 'Monthly').hover()
  await freezeAt(page, 40)
  const flying = await readPill(pill)
  await page.mouse.move(1, 1)
  const leaving = await readPill(pill)
  expect(measureGap(leaving, flying)).toBeLessThan(UNSEEN)
  expect(leaving.flying).toBe(true)
  await finishAll(page)
  expect(await listMarks(page)).toEqual([])
})

test('two chosen things have no flight and neither has the one left of them', async ({ page }) => {
  await openScene(page, 'sliding')
  await mark(thingIn(page, '#track', 'Monthly'), 'aria-checked', 'true')
  expect(await listMarks(page)).toEqual([])
  await mark(thingIn(page, '#track', 'Daily'), 'aria-checked', 'false')
  expect(await listMarks(page)).toEqual([])
  await choose(thingIn(page, '#track', 'Never'))
  expect(await listMarks(page)).toEqual(['data-flying on chosen', 'data-flown=chosen on Never'])
})

test('a switch turned on inside a row is not the choice of the list, and a choice flies into a group', async ({ page }) => {
  await openScene(page, 'sliding')
  await choose(thingIn(page, '#list', 'Rename'))
  await thingIn(page, '#list', 'New page').evaluate((row) => row.append(Object.assign(document.createElement('i'), { id: 'switch' })))
  await mark(page.locator('#switch'), 'aria-checked', 'true')
  expect(await listMarks(page)).toEqual([])
  await choose(thingIn(page, '#list', 'Export'))
  expect(await listMarks(page)).toEqual(['data-flying on chosen', 'data-flown=chosen on Export'])
})

test('turned off motion stands the choice at once and still fades the highlight', async ({ page }) => {
  await openScene(page, 'sliding', { motion: 'off' })
  await choose(thingIn(page, '#track', 'Monthly'))
  expect(await listMarks(page)).toEqual([])
  await thingIn(page, '#track', 'Never').hover()
  await page.mouse.move(1, 1)
  expect(await listMarks(page)).toEqual(['data-flying on hover'])
})

for (const dir of ['ltr', 'rtl']) {
  test(`a flight in a ${dir} page lands on its thing and never makes the view wider`, async ({ page }) => {
    await openScene(page, 'sliding', { dir })
    await choose(thingIn(page, '#track', 'On my own'))
    await choose(thingIn(page, '#list', 'New page'))
    const width = (): Promise<number> => page.locator('.view').evaluate((view) => view.scrollWidth)
    const before = await width()
    await choose(thingIn(page, '#list', 'Duplicate'))
    for (const time of [0, 60, 120, 239.9]) {
      await freezeAt(page, time)
      expect(await width()).toBe(before)
    }
    expect(measureGap(await readPill(pillIn(page, '#list', 'chosen')), await readBox(thingIn(page, '#list', 'Duplicate')))).toBeLessThan(UNSEEN)
    await freezeAt(page, 335.9)
    expect(measureGap(await readPill(pillIn(page, '#track', 'chosen')), await readBox(thingIn(page, '#track', 'On my own')))).toBeLessThan(UNSEEN)
  })
}
