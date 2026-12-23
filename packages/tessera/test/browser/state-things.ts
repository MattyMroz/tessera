import type { Locator, Page } from '@playwright/test'
import { THEME } from '../../src/theme/choices'
import { lightnessOf } from './contrast'
import { colorAt, takePicture } from './picture'
import { toColor, type Color } from './pillar-values'
import type { Kind } from './state-table'

export type Thing = Kind & {
  readonly name: string
  readonly box: Locator
  readonly isChosen: boolean
  readonly isOpen: boolean
  readonly isBusy: boolean
  readonly isDisabled: boolean
  readonly isBending: boolean
}

export type Sight = {
  readonly background: Color
  readonly letters: Color
  readonly shadow: string
  readonly scale: string
  readonly place: string
}

type Found = Omit<Thing, 'box' | 'letters'> & { readonly index: number; readonly isColored: boolean }

const BOXES = "[data-block='box']"
const ON_ACCENT = 'var(--ts-color-on-accent)'

export async function listThings(page: Page): Promise<Thing[]> {
  const found = await page.locator(BOXES).evaluateAll(findThings)
  const kinds = new Map(found.map((thing) => [JSON.stringify({ ...thing, name: '', index: 0 }), thing] as const).toReversed())
  return Promise.all(
    [...kinds.values()].map(async ({ index, isColored, ...thing }) => {
      const box = page.locator(BOXES).nth(index)
      const [onAccent] = isColored ? await readColors(box, [ON_ACCENT]) : []
      return { ...thing, box, letters: !onAccent ? 'ink' : lightnessOf(onAccent) > 0.5 ? 'white' : 'dark' } as const
    }),
  )
}

export async function stopMotion(page: Page): Promise<void> {
  await page.evaluate((hold) => document.documentElement.setAttribute(hold, ''), THEME.holdAttribute)
}

export async function readColors(box: Locator, styles: readonly string[]): Promise<Color[]> {
  const texts = await box.evaluate((element, wanted) => {
    if (!(element instanceof HTMLElement)) throw new Error('This thing has no style to read')
    return wanted.map((style) => {
      element.style.setProperty('color', `color-mix(in srgb, ${style}, ${style})`)
      const { color } = getComputedStyle(element)
      element.style.removeProperty('color')
      return color
    })
  }, styles)
  return texts.map((text) => fitScreen(toColor(text)))
}

export async function readShadow(box: Locator, style: string): Promise<string> {
  return box.evaluate((element, shadow) => {
    if (!(element instanceof HTMLElement)) throw new Error('This thing has no style to read')
    element.style.setProperty('box-shadow', shadow)
    const { boxShadow } = getComputedStyle(element)
    element.style.removeProperty('box-shadow')
    return boxShadow
  }, style)
}

export async function lookAt(page: Page, box: Locator): Promise<Sight> {
  const { x, y, letters, ...sight } = await box.evaluate(measureSight)
  const background = colorAt(await takePicture(page, { x, y, width: 1, height: 1 }), 0, 0)
  return { ...sight, background, letters: toColor(letters) }
}

function fitScreen([red, green, blue, alpha]: Color): Color {
  const fit = (channel: number): number => Math.min(1, Math.max(0, channel))
  return [fit(red), fit(green), fit(blue), alpha]
}

function findThings(boxes: readonly Element[]): Found[] {
  return boxes.map((box, index) => {
    const isOn = (state: string): boolean => box.getAttribute(`aria-${state}`) === 'true'
    const accent = box.closest('[data-accent]')?.getAttribute('data-accent') ?? 'ink'
    const look = box.getAttribute('data-look') ?? ''
    const words = box.getAttribute('aria-label') ?? box.textContent?.trim().slice(0, 30)
    return {
      index,
      name: `${look === 'solid' ? `${accent} ` : ''}${look} "${words}" in ${box.closest('[data-demo]')?.getAttribute('data-demo')}`,
      look,
      tone: box.getAttribute('data-tone') ?? '',
      isChosen: ['pressed', 'checked', 'selected'].some(isOn) || (box.getAttribute('aria-current') ?? 'false') !== 'false' || box.hasAttribute('data-chosen'),
      isOpen: box.hasAttribute('aria-haspopup') && isOn('expanded'),
      isBusy: box.hasAttribute('data-busy'),
      isDisabled: box.matches(":disabled, [aria-disabled='true'], [data-disabled]") && !box.hasAttribute('data-busy'),
      isBending: box.hasAttribute('data-press') && !box.hasAttribute('aria-haspopup') && !box.closest("[data-block='track']"),
      isColored: look === 'solid' && accent !== 'ink',
    }
  })
}

function measureSight(box: Element): Omit<Sight, 'background' | 'letters'> & { readonly letters: string; readonly x: number; readonly y: number } {
  const cell = box.querySelector("[data-block='cell']")
  if (!(cell instanceof HTMLElement)) throw new Error('This box has no cell to look at')
  const { left, top, height } = cell.getBoundingClientRect()
  const first = cell.querySelector('[data-slot]')?.getBoundingClientRect().left ?? left
  const outside = box.getBoundingClientRect()
  const { boxShadow, scale } = getComputedStyle(cell)
  cell.style.setProperty('outline-color', 'color-mix(in srgb, currentcolor, currentcolor)')
  const { outlineColor } = getComputedStyle(cell)
  cell.style.removeProperty('outline-color')
  const place = [outside.left, outside.top, outside.right, outside.bottom].join(' ')
  return { x: (left + first) / 2, y: top + height / 2, shadow: boxShadow, letters: outlineColor, scale, place }
}
