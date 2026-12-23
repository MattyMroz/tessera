import { expect, test, type Locator, type Page } from '@playwright/test'
import { openScene } from '../../../test/browser/behavior/open-scene'
import { finishAll, freezeAt, listMarks, measureGap, readBox, readPill } from '../../../test/browser/behavior/pill'

const UNSEEN = 0.25

function thingIn(page: Page, host: string, name: string): Locator {
  return page.locator(`${host} button`, { hasText: name })
}

async function choose(thing: Locator): Promise<void> {
  await thing.evaluate((element) => element instanceof HTMLElement && element.click())
}

async function mark(thing: Locator, attribute: string, value: string): Promise<void> {
  await thing.evaluate((element, [name, text]) => element.setAttribute(name, text), [attribute, value] as const)
}

async function waitForFrames(page: Page): Promise<void> {
  await page.evaluate(async () => {
    for (let frame = 0; frame < 3; frame += 1) await new Promise((resolve) => requestAnimationFrame(resolve))
  })
}

test('a row that comes in above the target ends the flight on the place the target has now', async ({ page }) => {
  await openScene(page, 'sliding')
  await choose(thingIn(page, '#list', 'New page'))
  await choose(thingIn(page, '#list', 'Duplicate'))
  await freezeAt(page, 60)
  expect(await listMarks(page)).toHaveLength(2)
  await page.locator('#list').evaluate((list) => list.querySelector('button')?.before(Object.assign(document.createElement('div'), { textContent: 'New' })))
  await waitForFrames(page)
  expect(await listMarks(page)).toEqual([])
})

test('a track that changes its size ends the flight', async ({ page }) => {
  await openScene(page, 'sliding')
  await choose(thingIn(page, '#track', 'Monthly'))
  await freezeAt(page, 60)
  await page.locator('#track').evaluate((track) => track instanceof HTMLElement && (track.style.paddingInlineStart = '20px'))
  await waitForFrames(page)
  expect(await listMarks(page)).toEqual([])
})

test('a target that disappears takes the highlight with it and the next choice stands at once', async ({ page }) => {
  await openScene(page, 'sliding')
  await choose(thingIn(page, '#track', 'Monthly'))
  await freezeAt(page, 60)
  await thingIn(page, '#track', 'Monthly').evaluate((tile) => tile.remove())
  expect(await listMarks(page)).toEqual([])
  await choose(thingIn(page, '#track', 'Never'))
  expect(await listMarks(page)).toEqual([])
  await choose(thingIn(page, '#track', 'Daily'))
  expect(await listMarks(page)).toEqual(['data-flying on chosen', 'data-flown=chosen on Daily'])
})

test('the plate under the pointer fades in place while the chosen one flies to it', async ({ page }) => {
  await openScene(page, 'sliding')
  const never = thingIn(page, '#track', 'Never')
  await never.hover()
  await finishAll(page)
  await choose(never)
  expect(await listMarks(page)).toContain('data-flying on hover')
  await freezeAt(page, 75)
  const pill = page.locator("#track > [data-look='hover']")
  const plate = await readPill(pill)
  expect(plate.opacity).toBeGreaterThan(0)
  expect(plate.opacity).toBeLessThan(1)
  expect(measureGap(plate, await readBox(never))).toBeLessThan(UNSEEN)
  await pill.evaluate((element) => element.getAnimations().forEach((run) => run.finish()))
  await waitForFrames(page)
  expect(await listMarks(page)).toEqual(['data-flying on chosen', 'data-flown=chosen on Never', 'data-lit on Never'])
  await finishAll(page)
  expect(await listMarks(page)).toEqual(['data-lit on Never'])
})

test('a chosen thing drawn again as a new node is known to the next flight', async ({ page }) => {
  await openScene(page, 'sliding')
  await thingIn(page, '#track', 'Daily').evaluate((tile) => tile.replaceWith(tile.cloneNode(true)))
  expect(await listMarks(page)).toEqual([])
  await choose(thingIn(page, '#track', 'Never'))
  expect(await listMarks(page)).toEqual(['data-flying on chosen', 'data-flown=chosen on Never'])
})

test('a full highlight marks the label of its origin and of its target exactly while it covers them', async ({ page }) => {
  await openScene(page, 'sliding', { labels: '' })
  const turns = await page.locator('#full').evaluate(async (track) => {
    const [frame, fill] = ['frame', 'fill'].map((part) => track.querySelector(`[data-part='${part}']`))
    const seen: string[] = []
    const covers = (thing: Element): boolean => {
      const { left, width } = thing.getBoundingClientRect()
      const [outer, inner] = [frame?.getBoundingClientRect(), fill?.getBoundingClientRect()]
      const middle = left + width / 2
      return outer !== undefined && inner !== undefined && Math.max(outer.left, inner.left) <= middle && outer.right >= middle
    }
    new MutationObserver((changes) => {
      for (const { target } of changes) {
        if (!(target instanceof Element)) continue
        const marked = target.hasAttribute('data-covered')
        seen.push(`${target.textContent} ${marked ? 'covered' : 'open'}${marked === covers(target) ? '' : ' in the wrong moment'}`)
      }
    }).observe(track, { subtree: true, attributes: true, attributeFilter: ['data-covered'] })
    track.querySelectorAll('button')[3]?.click()
    await Promise.resolve()
    for (const run of document.getAnimations()) run.playbackRate = 0.25
    await new Promise((resolve) => setTimeout(resolve, 1700))
    return seen
  })
  expect(turns.toSorted()).toEqual(['Daily covered', 'Daily open', 'Monthly covered', 'Monthly open'])
  expect(await listMarks(page)).toEqual([])
})

test('a popup keeps its opener highlighted, passes the highlight on and fades it when it closes', async ({ page }) => {
  await openScene(page, 'sliding')
  const [file, edit, view] = [thingIn(page, '#bar', 'File'), thingIn(page, '#bar', 'Edit'), thingIn(page, '#bar', 'View')]
  await file.hover()
  await mark(file, 'aria-expanded', 'true')
  await page.mouse.move(1, 1)
  expect(await listMarks(page)).toEqual([])
  await edit.evaluate((element) => {
    element.previousElementSibling?.setAttribute('aria-expanded', 'false')
    element.setAttribute('aria-expanded', 'true')
  })
  expect(await listMarks(page)).toEqual(['data-flying on hover', 'data-flown=lit on Edit'])
  await finishAll(page)
  await view.hover()
  expect(await listMarks(page)).toEqual(['data-lit on View'])
  await page.mouse.move(1, 1)
  expect(await listMarks(page)).toEqual(['data-flying on hover'])
  await finishAll(page)
  await mark(edit, 'aria-expanded', 'false')
  expect(await listMarks(page)).toEqual(['data-flying on hover'])
})

test('a highlight that is stopped cleans up and lights nothing more', async ({ page }) => {
  await openScene(page, 'sliding')
  await thingIn(page, '#track', 'Never').hover()
  await choose(thingIn(page, '#track', 'Monthly'))
  await page.evaluate(() => dispatchEvent(new Event('stop')))
  expect(await listMarks(page)).toEqual([])
  await thingIn(page, '#track', 'Every').hover()
  await choose(thingIn(page, '#track', 'Daily'))
  expect(await listMarks(page)).toEqual([])
})
