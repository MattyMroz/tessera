import { expect, test, type Locator, type Page } from '@playwright/test'
import { clearRenders, hydrated, installCommitProbe, settle, visit } from './helpers'

const PAGE = '/lab/components'
const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const TOLERANCE = 0.5
const STILL = 0.01
const STEP_TOLERANCE = 1.5
const DRAG = 40
const NEAR = 6
const FAR = 300
const BAND_SHARE = 2 / 7
const EARLY = 60
const FROZEN_GRIP = "[data-slot='grip'] > [data-slot='bar'] { transition: none !important; scale: none !important; background: gray !important; }"

type Side = { readonly left: number; readonly right: number; readonly width: number; readonly height: number }

type Parts = {
  readonly track: Side
  readonly lane: Side
  readonly cap: Side
  readonly bar: Side
  readonly grip: number
  readonly middle: number
}

function slider(page: Page, id: string): Locator {
  return page.getByTestId(id).getByRole('slider').first()
}

function parts(control: Locator): Promise<Parts> {
  return control.evaluate((element) => {
    const rect = (selector: string): DOMRect => {
      const part = selector === '' ? element : [...element.querySelectorAll(selector)].at(-1)
      if (!part) throw new Error(`no ${selector}`)
      return part.getBoundingClientRect()
    }
    const side = ({ left, right, width, height }: DOMRect): { left: number; right: number; width: number; height: number } => ({ left, right, width, height })
    const track = rect('')
    const grip = rect("[data-variant='grip'] [data-slot='grip']")
    return {
      track: side(track),
      lane: side(rect("[data-variant='fill'] > [data-slot='lane']")),
      cap: side(rect("[data-variant='fill'] > [data-slot='lane'] > [data-slot='cap']")),
      bar: side(rect("[data-variant='fill'] > [data-slot='lane'] > [data-slot='bar']")),
      grip: grip.left + grip.width / 2,
      middle: track.top + track.height / 2,
    }
  })
}

function valueOf(control: Locator): Promise<number> {
  return control.evaluate((element) => Number(element.getAttribute('aria-valuenow')))
}

test.beforeEach(async ({ page }) => {
  await visit(page, PAGE)
  await page.getByRole('region', { name: 'Slider', exact: true }).scrollIntoViewIfNeeded()
})

test('names a slider, tells its range and value and keeps a disabled one out of the tab order', async ({ page }) => {
  const opacity = slider(page, 'slider-opacity')
  await expect(opacity).toHaveAccessibleName('Opacity')
  await expect(opacity).toHaveAttribute('aria-valuemin', '0')
  await expect(opacity).toHaveAttribute('aria-valuemax', '100')
  await expect(opacity).toHaveAttribute('aria-valuenow', '40')
  await expect(opacity).toHaveAttribute('aria-valuetext', '40%')
  await expect(opacity).toHaveAttribute('tabindex', '0')
  const disabled = page.getByRole('slider', { name: 'Disabled', exact: true })
  await expect(disabled).toHaveAttribute('aria-disabled', 'true')
  await expect(disabled).toHaveAttribute('tabindex', '-1')
  const before = await parts(disabled)
  await page.mouse.click(before.track.left + before.track.width / 4, before.middle)
  await settle(page)
  expect(Math.abs((await parts(disabled)).grip - before.grip)).toBeLessThan(STILL)
  await expect(disabled).toHaveAttribute('aria-valuenow', '60')
})

test('centres the grip on the value in every size and keeps the end of the fill as far from the grip as from the end of the track', async ({ page }) => {
  for (const size of SIZES) {
    const control = slider(page, `slider-size-${size}`)
    const half = await parts(control)
    expect(Math.abs(half.grip - (half.lane.left + half.lane.width / 2)), `${size}: grip at the value`).toBeLessThan(TOLERANCE)
    expect(half.bar.right - half.cap.left, `${size}: the end covers the seam`).toBeGreaterThan(TOLERANCE)
    await control.focus()
    await page.keyboard.press('End')
    await settle(page)
    const full = await parts(control)
    const wrap = (full.track.height - full.cap.height) / 2
    expect(Math.abs(full.track.right - full.cap.right - wrap), `${size}: the full fill keeps the padding of the track`).toBeLessThan(TOLERANCE)
    expect(Math.abs(full.cap.right - full.grip - (half.cap.right - half.grip)), `${size}: the grip keeps its place in the fill`).toBeLessThan(TOLERANCE)
  }
})

test('writes the value in the fill at its start and never lets the fill become narrower than the longest value', async ({ page }) => {
  const control = slider(page, 'slider-weight')
  const value = control.locator("[data-slot='swap-in']")
  await expect(value).toHaveText('400')
  await control.focus()
  await page.keyboard.press('Home')
  await settle(page)
  const [text, { grip }] = [await value.boundingBox(), await parts(control)]
  if (!text) throw new Error('no value text')
  expect(text.x + text.width).toBeLessThan(grip - NEAR)
})

test('keeps every pixel of a slider on a press of the grip and on a held pointer that wobbles across', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'pixel equality of a press is measured in Chromium')
  await page.addStyleTag({ content: FROZEN_GRIP })
  for (const id of ['slider-opacity', 'slider-effort', 'slider-weight']) {
    const control = slider(page, id)
    const { grip, middle, track } = await parts(control)
    const clip = { x: Math.floor(track.left) - NEAR, y: Math.floor(middle - track.height / 2) - NEAR, width: Math.ceil(track.width) + NEAR + NEAR, height: Math.ceil(track.height) + NEAR + NEAR }
    await page.mouse.move(grip + 1, middle)
    await settle(page)
    const rest = await page.screenshot({ clip })
    await page.mouse.down()
    await settle(page)
    expect((await page.screenshot({ clip })).equals(rest), `${id}: press`).toBe(true)
    await page.mouse.move(grip + 1, middle + 1)
    await settle(page)
    expect((await page.screenshot({ clip })).equals(rest), `${id}: wobble`).toBe(true)
    await expect(control).not.toHaveAttribute('data-moving')
    await page.mouse.up()
    await settle(page)
  }
})

test('follows the pointer one to one from a grab of the grip', async ({ page }) => {
  const control = slider(page, 'slider-opacity')
  const before = await parts(control)
  await page.mouse.move(before.grip + NEAR, before.middle)
  await page.mouse.down()
  await expect(control).toHaveAttribute('data-dragging')
  expect(Math.abs((await parts(control)).grip - before.grip)).toBeLessThan(STILL)
  await page.mouse.move(before.grip + NEAR + DRAG, before.middle, { steps: 5 })
  const during = await parts(control)
  expect(Math.abs(during.grip - before.grip - DRAG)).toBeLessThan(TOLERANCE)
  expect(Math.abs(during.cap.right - during.grip - (before.cap.right - before.grip)), 'the fill stays with the grip in the hand').toBeLessThan(TOLERANCE)
  await expect(control).toHaveAttribute('data-moving')
  await page.mouse.up()
  await settle(page)
  await expect(control).not.toHaveAttribute('data-dragging')
  await expect(control).not.toHaveAttribute('data-moving')
  expect(Math.abs((await parts(control)).grip - before.grip - DRAG)).toBeLessThan(STEP_TOLERANCE)
})

test('moves the grip where the track is tapped, next to the grip and far from it', async ({ page }) => {
  const control = slider(page, 'slider-opacity')
  for (const by of [NEAR, -NEAR - NEAR, DRAG + DRAG]) {
    const before = await parts(control)
    await page.mouse.click(before.grip + by, before.middle)
    await settle(page)
    expect(Math.abs((await parts(control)).grip - before.grip - by), `tap ${by} px from the grip`).toBeLessThan(STEP_TOLERANCE)
  }
})

test('runs the grip ahead of the fill after a tap and lands both together', async ({ page }) => {
  const control = slider(page, 'slider-size-lg')
  const before = await parts(control)
  await page.evaluate(() => {
    const animate = Element.prototype.animate
    Element.prototype.animate = function (...args) {
      const animation = animate.apply(this, args)
      if (this.closest("[role='slider']")) animation.pause()
      return animation
    }
  })
  await page.mouse.click(before.lane.right - NEAR, before.middle)
  await control.evaluate((element, time) => element.getAnimations({ subtree: true }).forEach((animation) => (animation.currentTime = time)), EARLY)
  const early = await parts(control)
  expect(early.grip - before.grip).toBeGreaterThan(DRAG)
  expect(early.grip - early.bar.right, 'the fill is still on its way').toBeGreaterThan(NEAR)
  await control.evaluate((element) => element.getAnimations({ subtree: true }).forEach((animation) => animation.finish()))
  const after = await parts(control)
  expect(Math.abs(after.grip - after.bar.right)).toBeLessThan(TOLERANCE)
})

test('brings the grip under a pointer that presses the middle of the fill and keeps it there', async ({ page }) => {
  const control = slider(page, 'slider-opacity')
  await control.focus()
  await page.keyboard.press('End')
  await settle(page)
  const { lane, middle } = await parts(control)
  const pressed = lane.left + lane.width / 4
  await page.mouse.move(pressed, middle)
  await page.mouse.down()
  await settle(page)
  expect(Math.abs((await parts(control)).grip - pressed)).toBeLessThan(TOLERANCE)
  await page.mouse.move(pressed + DRAG, middle, { steps: 5 })
  expect(Math.abs((await parts(control)).grip - pressed - DRAG)).toBeLessThan(TOLERANCE)
  await page.mouse.up()
})

test('keeps the grip of a stepped slider on its step until the pointer reaches the next one, never ahead of the pointer', async ({ page }) => {
  const control = slider(page, 'slider-effort')
  const start = await parts(control)
  const step = start.lane.width / 3
  await page.mouse.move(start.grip, start.middle)
  await page.mouse.down()
  for (let moved = 4; moved < step - 4; moved += 4) {
    await page.mouse.move(start.grip + moved, start.middle)
    await expect(control).toHaveAttribute('aria-valuetext', 'Medium')
    expect((await parts(control)).grip, `pointer ${moved} px along`).toBeLessThanOrEqual(start.grip + moved + TOLERANCE)
  }
  await page.mouse.move(start.grip + step + 1, start.middle)
  await expect(control).toHaveAttribute('aria-valuetext', 'High')
  await settle(page)
  expect(Math.abs((await parts(control)).grip - start.grip - step)).toBeLessThan(TOLERANCE)
  await page.mouse.move(start.grip + 4, start.middle, { steps: 6 })
  await expect(control).toHaveAttribute('aria-valuetext', 'High')
  await page.mouse.move(start.grip - 1, start.middle)
  await expect(control).toHaveAttribute('aria-valuetext', 'Medium')
  await page.mouse.up()
  await settle(page)
  expect(Math.abs((await parts(control)).grip - start.grip)).toBeLessThan(TOLERANCE)
})

test('stretches the track past an end up to two sevenths of the height of the fill and springs back', async ({ page }) => {
  const control = slider(page, 'slider-opacity')
  const rest = await parts(control)
  await page.mouse.move(rest.grip, rest.middle)
  await page.mouse.down()
  await page.mouse.move(rest.track.right + FAR, rest.middle, { steps: 6 })
  await expect(control).toHaveAttribute('data-over')
  await expect(control).toHaveAttribute('data-wall', 'end')
  await expect(control).toHaveAttribute('aria-valuenow', '100')
  const stretched = await parts(control)
  expect(Math.abs(stretched.track.width - rest.track.width - rest.cap.height * BAND_SHARE)).toBeLessThan(TOLERANCE)
  expect(Math.abs(stretched.track.left - rest.track.left)).toBeLessThan(TOLERANCE)
  await page.mouse.move(rest.track.right + FAR + FAR, rest.middle, { steps: 3 })
  expect(Math.abs((await parts(control)).track.width - stretched.track.width)).toBeLessThan(TOLERANCE)
  await page.mouse.up()
  await settle(page)
  await expect(control).not.toHaveAttribute('data-over')
  expect(Math.abs((await parts(control)).track.width - rest.track.width)).toBeLessThan(TOLERANCE)
})

test('keeps the page as wide as the window at the highest value of every slider', async ({ page }) => {
  const controls = page.getByRole('region', { name: 'Slider', exact: true }).getByRole('slider')
  for (const control of await controls.all()) {
    if ((await control.getAttribute('aria-disabled')) === 'true') continue
    await control.focus()
    await page.keyboard.press('End')
  }
  await settle(page)
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0)
})

test('takes a typed value on Enter, keeps it inside the range and gives the old one back on Escape and on a word', async ({ page }) => {
  const control = slider(page, 'slider-opacity')
  const field = page.getByTestId('slider-opacity').getByRole('textbox', { name: 'Opacity' })
  await expect(field).toHaveValue('40')
  const rest = await field.boundingBox()
  await field.click()
  expect(await field.boundingBox(), 'nothing moves when the value opens for typing').toEqual(rest)
  await expect(field).toHaveValue('40')
  await field.fill('75')
  await page.keyboard.press('Enter')
  await expect(control).toHaveAttribute('aria-valuenow', '75')
  await expect(field).toHaveValue('75')
  await settle(page)
  const { grip, lane } = await parts(control)
  expect(Math.abs(grip - (lane.left + lane.width * 0.75))).toBeLessThan(TOLERANCE)
  await field.click()
  await field.fill('400')
  await expect(field).toHaveAttribute('aria-invalid', 'true')
  await page.keyboard.press('Enter')
  await expect(control).toHaveAttribute('aria-valuenow', '100')
  await field.click()
  await field.fill('12')
  await page.keyboard.press('Escape')
  await expect(control).toHaveAttribute('aria-valuenow', '100')
  await field.click()
  await field.fill('half')
  await page.keyboard.press('Enter')
  await expect(control).toHaveAttribute('aria-valuenow', '100')
  await expect(field).toHaveValue('100')
})

test('moves the grip one to one with a value dragged sideways and commits once', async ({ page }) => {
  const control = slider(page, 'slider-opacity')
  const before = await parts(control)
  const box = await page.getByTestId('slider-opacity').getByRole('textbox', { name: 'Opacity' }).boundingBox()
  if (!box) throw new Error('no value')
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + DRAG, y, { steps: 5 })
  expect(Math.abs((await parts(control)).grip - before.grip - DRAG)).toBeLessThan(STEP_TOLERANCE)
  await page.mouse.up()
  await expect(page.getByTestId('slider-opacity').getByRole('textbox')).not.toBeFocused()
  expect(await valueOf(control)).toBeGreaterThan(40)
})

test('steps with the keys, mirrors the horizontal arrows from right to left and commits each key', async ({ page }) => {
  const control = slider(page, 'slider-controlled')
  await control.focus()
  for (const [key, value] of [
    ['ArrowRight', 31],
    ['ArrowLeft', 30],
    ['ArrowUp', 31],
    ['ArrowDown', 30],
    ['PageUp', 40],
    ['PageDown', 30],
    ['End', 100],
    ['Home', 0],
  ] as const) {
    await page.keyboard.press(key)
    await expect(control, key).toHaveAttribute('aria-valuenow', String(value))
    await expect(page.getByTestId('slider-volume')).toHaveText(String(value))
  }
  await page.getByTestId('slider-controlled').evaluate((element) => element.setAttribute('dir', 'rtl'))
  await page.keyboard.press('ArrowLeft')
  await expect(control).toHaveAttribute('aria-valuenow', '1')
  await page.keyboard.press('ArrowRight')
  await expect(control).toHaveAttribute('aria-valuenow', '0')
})

test('grows the fill from the right in a right to left slider and follows the pointer there', async ({ page }) => {
  const control = slider(page, 'slider-opacity')
  await page.getByTestId('slider-opacity').evaluate((element) => element.setAttribute('dir', 'rtl'))
  const before = await parts(control)
  expect(Math.abs(before.grip - (before.lane.left + before.lane.width * 0.6)), 'the grip stands at 40 % from the right').toBeLessThan(TOLERANCE)
  expect(before.cap.left, 'the end of the fill is on the left of the grip').toBeLessThan(before.grip - NEAR)
  await page.mouse.move(before.grip, before.middle)
  await page.mouse.down()
  await page.mouse.move(before.grip - DRAG, before.middle, { steps: 5 })
  expect(Math.abs((await parts(control)).grip - before.grip + DRAG)).toBeLessThan(TOLERANCE)
  expect(await valueOf(control)).toBeGreaterThan(40)
  await page.mouse.up()
  const held = await parts(control)
  await page.mouse.click(held.grip - DRAG, held.middle)
  await settle(page)
  expect(Math.abs((await parts(control)).grip - held.grip + DRAG)).toBeLessThan(STEP_TOLERANCE)
})

test('returns to the value of a consumer that turns a change down', async ({ page }) => {
  const control = slider(page, 'slider-capped')
  const before = await parts(control)
  await page.mouse.move(before.grip, before.middle)
  await page.mouse.down()
  await page.mouse.move(before.track.right - NEAR, before.middle, { steps: 6 })
  await page.mouse.up()
  await settle(page)
  await expect(control).toHaveAttribute('aria-valuenow', '50')
  await expect(control).toHaveAttribute('aria-valuetext', '50%')
  const { lane, grip } = await parts(control)
  expect(Math.abs(grip - (lane.left + lane.width / 2))).toBeLessThan(TOLERANCE)
})

test('moves the nearer of two grips, never past the other one, and names both', async ({ page }) => {
  const range = page.getByTestId('slider-range')
  const low = range.getByRole('slider', { name: 'Lowest expense', exact: true })
  const high = range.getByRole('slider', { name: 'Highest expense', exact: true })
  await expect(range.getByRole('group', { name: 'Auto-approve expenses' })).toBeVisible()
  await expect(low).toHaveAttribute('aria-valuetext', '$150')
  await expect(high).toHaveAttribute('aria-valuetext', '$350')
  const place = async (grip: Locator): Promise<{ x: number; y: number }> => {
    const box = await grip.boundingBox()
    if (!box) throw new Error('no grip')
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
  }
  const from = await place(high)
  await page.mouse.click(from.x + DRAG, from.y)
  await settle(page)
  expect(Math.abs((await place(high)).x - from.x - DRAG)).toBeLessThan(STEP_TOLERANCE * 4)
  await expect(low).toHaveAttribute('aria-valuetext', '$150')
  await low.focus()
  await page.keyboard.press('End')
  const top = await high.getAttribute('aria-valuenow')
  await expect(low).toHaveAttribute('aria-valuenow', top ?? '')
  await settle(page)
  expect((await place(high)).x, 'two equal values stay two grips').toBeGreaterThan((await place(low)).x + NEAR)
  await high.focus()
  await page.keyboard.press('Home')
  await expect(high).toHaveAttribute('aria-valuenow', top ?? '')
})

test('renders only the value text of an uncontrolled slider while the pointer drags it', async ({ page }) => {
  await page.addInitScript(installCommitProbe)
  await page.reload()
  await hydrated(page)
  const control = slider(page, 'slider-size-lg')
  await control.scrollIntoViewIfNeeded()
  await expect.poll(() => page.evaluate(() => window.labRenders?.length ?? 0)).toBeGreaterThan(0)
  const before = await parts(control)
  await page.mouse.move(before.grip, before.middle)
  await page.mouse.down()
  await clearRenders(page)
  await page.mouse.move(before.grip + DRAG, before.middle, { steps: 8 })
  await expect.poll(() => valueOf(control)).toBeGreaterThan(50)
  const hosts = await page.evaluate(() => (window.labRenders ?? []).map(({ host }) => host?.getAttribute('data-slot') ?? host?.localName ?? 'none'))
  expect(hosts.length).toBeGreaterThan(0)
  expect(hosts.filter((host) => host !== 'swap' && host !== 'span')).toEqual([])
  await page.mouse.up()
})
