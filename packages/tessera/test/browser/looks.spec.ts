import { expect, test, type Page } from '@playwright/test'
import { open, openStill } from './open'
import { lengthOf } from './number-words'
import { readValues } from './pillar-values'

const LETTER_STEP = 1
const MOST_LETTERS = 75
const [PAD, INSET, SEAM, SIDE, CORNER] = ['--ts-fit-pad', '--ts-fit-inset', '--ts-fit-seam', '--ts-fit-side', '--ts-shape-surface'] as const
const EDGED = "[data-ring='edge'], [data-block='track'], [data-block='mark'] > [data-part='frame']"

async function readLengths<Name extends string>(page: Page, names: readonly Name[]): Promise<Readonly<Record<string, number>>> {
  const look = await readValues(page, {}, names)
  return Object.fromEntries(names.map((name) => [name, lengthOf(look, name)]))
}

test('a card has as much room over its first letters and under its last sign as at its sides', async ({ page }) => {
  await openStill(page, 'looks/Cards')
  const { [PAD]: pad = 0 } = await readLengths(page, [PAD])
  const rooms = await page.locator("[data-block='surface']").evaluateAll((cards) =>
    cards.map((card) => {
      const texts = [...card.querySelectorAll("[data-block='text']")].map((text) => {
        const letter = document.createElement('i')
        letter.style.cssText = 'display: inline-block; block-size: 1cap'
        text.append(letter)
        const box = letter.getBoundingClientRect()
        letter.remove()
        return box
      })
      const things = [...card.querySelectorAll("[data-block='mark'][data-frame], [data-look='field'], [data-block='bar'], [data-block='media']")]
      const boxes = [...texts, ...things.map((thing) => thing.getBoundingClientRect())]
      const { top, bottom } = card.getBoundingClientRect()
      return { over: Math.min(...boxes.map((box) => box.top)) - top, under: bottom - Math.max(...boxes.map((box) => box.bottom)) }
    }),
  )
  expect(rooms.flatMap(({ over, under }) => [over, under]).filter((room) => Math.abs(room - pad) > LETTER_STEP)).toEqual([])
})

test('a description stands at one distance under its title and under the words of a sign', async ({ page }) => {
  await openStill(page, 'looks/Cards')
  const { [INSET]: inset = 0 } = await readLengths(page, [INSET])
  const heads = await page.locator("[data-slot='description']").evaluateAll((all) =>
    all.map((description) => description.getBoundingClientRect().top - (description.previousElementSibling?.getBoundingClientRect().bottom ?? 0)),
  )
  expect(heads.map((gap) => Math.round(gap - inset))).toEqual([0, 0])
  const signs = await page.locator("[data-look='bare'] [data-block='text']").evaluateAll((all) =>
    all.map((description) => {
      const { top, bottom } = description.previousElementSibling?.getBoundingClientRect() ?? new DOMRect()
      const { top: start, bottom: end } = description.getBoundingClientRect()
      return Math.round(((start + end) / 2 - (top + bottom) / 2) * 10)
    }),
  )
  expect(signs).toHaveLength(2)
  expect(new Set(signs).size).toBe(1)
})

test('all letters are smoothed alike, in a cell and out of it', async ({ page }) => {
  await openStill(page, 'looks/Cards')
  const scales = await page
    .locator("[data-block='text']:not([data-block='text'] *), [data-slot='fallback'], [data-block='cell']")
    .evaluateAll((all) => all.filter((one) => getComputedStyle(one).display !== 'inline').map((one) => getComputedStyle(one).scale))
  expect(scales.length).toBeGreaterThan(10)
  expect(new Set(scales).size).toBe(1)
})

test('a mistake draws an edge on every control', async ({ page }) => {
  await openStill(page, 'looks/Mistakes')
  const edges = await page.locator(`[data-slot='control'] :is(${EDGED})`).evaluateAll((all) => {
    const read = (role: string): string => {
      const probe = document.body.appendChild(document.createElement('i'))
      probe.style.setProperty('color', `var(--ts-color-${role})`)
      const { color } = getComputedStyle(probe)
      probe.remove()
      return color
    }
    const wanted = [read('danger'), read('error-edge')]
    const isDrawn = (one: Element): boolean => wanted.some((color) => getComputedStyle(one).boxShadow.includes(color))
    return all.map((one) => isDrawn(one) && [...one.querySelectorAll(":scope > [data-part='fill']")].every(isDrawn))
  })
  expect(edges).toEqual([true, true, true, true, true])
})

test('a quiet end of a row in a row and a lone switch end on the line of the content', async ({ page }) => {
  await openStill(page, 'looks/Ends')
  const ends = await page.locator("[data-spread] :is([data-look='ghost'] svg, [data-block='mark'][data-frame])").evaluateAll((all) =>
    all.map((one) => Math.round((one.closest('[data-spread]')?.getBoundingClientRect().right ?? 0) - one.getBoundingClientRect().right)),
  )
  expect(ends).toEqual([0, 0])
})

test('initials stand in the middle of what is seen of an avatar in a pile', async ({ page }) => {
  await openStill(page, 'looks/Ends')
  const { [SEAM]: seam = 0 } = await readLengths(page, [SEAM])
  const [first, second] = await page.locator("[data-pile] [data-slot='fallback']").evaluateAll((all) =>
    all.map((one) => {
      const words = document.createRange()
      words.selectNodeContents(one)
      const [box, letters] = [one.getBoundingClientRect(), words.getBoundingClientRect()]
      return { left: box.left, middle: (letters.left + letters.right) / 2 }
    }),
  )
  const seen = ((first?.left ?? 0) + (second?.left ?? 0) - seam) / 2
  expect(Math.abs(seen - (first?.middle ?? 0))).toBeLessThanOrEqual(LETTER_STEP / 2)
})

test('the thumb of a long list stays on the straight side of its popup', async ({ page }) => {
  await page.setViewportSize({ width: 400, height: 360 })
  await open(page, 'menu/Long')
  await page.getByRole('button').first().click()
  const { [CORNER]: corner = 0 } = await readLengths(page, [CORNER])
  const [popup, thumb] = await Promise.all([page.locator("[data-level='popup']").boundingBox(), page.locator("[data-part='thumb']").boundingBox()])
  expect((thumb?.y ?? 0) - (popup?.y ?? 0)).toBeGreaterThanOrEqual(corner - 0.1)
})

test('a button with a chevron has the side of a button before its words', async ({ page }) => {
  await openStill(page, 'menu/Preview')
  const { [SIDE]: side = 0 } = await readLengths(page, [SIDE])
  const starts = await page.locator("[aria-haspopup] [data-slot='label']").evaluateAll((all) =>
    all.map((label) => Math.round(label.getBoundingClientRect().left - (label.closest('[aria-haspopup]')?.getBoundingClientRect().left ?? 0))),
  )
  expect(starts).toEqual([side, side])
})

test('a paragraph ends at about 65 letters and a line of code does not', async ({ page }) => {
  await page.setViewportSize({ width: 1600, height: 900 })
  await openStill(page, 'looks/Words')
  const [words = 0, code = 0] = await page.locator('main > p').evaluateAll((all) =>
    all.map((text) => {
      const range = document.createRange()
      range.selectNodeContents(text)
      return (text.textContent ?? '').length / new Set([...range.getClientRects()].map(({ top }) => Math.round(top))).size
    }),
  )
  expect(words).toBeLessThan(MOST_LETTERS)
  expect(code).toBeGreaterThan(MOST_LETTERS)
})

test('the dot of a label stands as far from its side as from its word', async ({ page }) => {
  await openStill(page, 'badge/Preview')
  const steps = await page.locator("[data-height='line'][data-start='icon']").evaluateAll((labels) =>
    labels.map((label) => {
      const [box, dot, words] = [label, label.querySelector("[data-height='dot']"), label.querySelector("[data-slot='label']")].map((one) => one?.getBoundingClientRect())
      return Math.round((dot?.left ?? 0) - (box?.left ?? 0) - (words?.left ?? 0) + (dot?.right ?? 0))
    }),
  )
  expect(steps).toEqual([0, 0, 0, 0])
})

test('the keys of a shortcut keep their order from right to left', async ({ page }) => {
  await openStill(page, 'kbd/InRow', { dir: 'rtl' })
  const [first, second] = await page.locator("[data-shape='key']").evaluateAll((keys) => keys.map((key) => key.getBoundingClientRect().left))
  expect(first).toBeLessThan(second ?? 0)
})

test('the icon of a field is quiet and a button in a field keeps the weight of its letters', async ({ page }) => {
  await openStill(page, 'looks/Words')
  const [icon, hint] = await page.getByRole('textbox', { name: 'Find a page' }).evaluate((input) => {
    const slot = input.closest("[data-block='cell']")?.querySelector("[data-slot='icon']")
    return [slot && getComputedStyle(slot).color, getComputedStyle(input, '::placeholder').color]
  })
  expect(icon).toBe(hint)
  const weights = await page.getByRole('button', { name: 'Apply' }).evaluateAll((all) => all.map((button) => getComputedStyle(button).fontWeight))
  expect(weights).toHaveLength(2)
  expect(new Set(weights).size).toBe(1)
})
