import type { Locator, Page } from '@playwright/test'
import { layOver, lightnessOf } from './contrast'
import { colorAt, takePicture } from './picture'
import { toColor, type Color } from './pillar-values'
import type { Kind } from './state-table'

export type Thing = Kind & {
  readonly name: string
  readonly key: string
  readonly box: Locator
  readonly isChosen: boolean
  readonly isOpen: boolean
  readonly isBusy: boolean
  readonly isDisabled: boolean
  readonly isBending: boolean
  readonly hasEnd: boolean
}

export type Sight = {
  readonly around: Color
  readonly background: Color
  readonly letters: Color
  readonly end: Color | undefined
  readonly shadow: string
  readonly scale: string
  readonly place: string
}

type Found = Omit<Thing, 'box' | 'letters' | 'key'> & { readonly isColored: boolean; readonly isCovered: boolean }

type Measured = Pick<Sight, 'shadow' | 'scale' | 'place'> & {
  readonly letters: string
  readonly end: string | undefined
  readonly grounds: readonly string[]
  readonly x: number
  readonly y: number
}

const BOXES = "[data-block='box']"
const ON_ACCENT = 'var(--ts-color-on-accent)'
const WHITE: Color = [1, 1, 1, 1]

export async function listThings(page: Page): Promise<Thing[]> {
  const boxes = await page.locator(BOXES).all()
  const things = await Promise.all(boxes.map(readThing))
  const kinds = new Map(things.flatMap((thing) => (thing ? [[thing.key, thing] as const] : [])).toReversed())
  return [...kinds.values()].toReversed()
}

export async function readThing(box: Locator): Promise<Thing | undefined> {
  if ((await box.count()) === 0) return undefined
  const { isColored, isCovered, ...thing } = await box.evaluate(describeThing)
  if (isCovered) return undefined
  const [onAccent] = isColored ? await readColors(box, [ON_ACCENT]) : []
  const letters = !onAccent ? 'ink' : lightnessOf(onAccent) > 0.5 ? 'white' : 'dark'
  return { ...thing, box, letters, key: JSON.stringify({ ...thing, letters, name: '' }) }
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
  const { x, y, grounds, letters, end, ...sight } = await box.evaluate(measureSight)
  const background = colorAt(await takePicture(page, { x, y, width: 1, height: 1 }), 0, 0)
  const around = grounds.map(toColor).reduceRight<Color>((under, ground) => layOver(ground, under), WHITE)
  return { ...sight, around, background, letters: toColor(letters), end: end === undefined ? undefined : toColor(end) }
}

function fitScreen([red, green, blue, alpha]: Color): Color {
  const fit = (channel: number): number => Math.min(1, Math.max(0, channel))
  return [fit(red), fit(green), fit(blue), alpha]
}

function describeThing(box: Element): Found {
  const isOn = (state: string): boolean => box.getAttribute(`aria-${state}`) === 'true'
  const accent = box.closest('[data-accent]')?.getAttribute('data-accent') ?? 'ink'
  const look = box.closest("[data-block='track'][data-look='well']") ? 'tile' : (box.getAttribute('data-look') ?? '')
  const words = box.getAttribute('aria-label') ?? box.querySelector('input')?.getAttribute('aria-label') ?? box.textContent?.trim().slice(0, 30)
  const example = (box.closest('[data-demo]') ?? document.querySelector('[data-demo]'))?.getAttribute('data-demo')
  const { left, top, width, height } = box.getBoundingClientRect()
  const isBusy = isOn('busy')
  return {
    name: `${look === 'solid' ? `${accent} ` : ''}${look} "${words}" in ${example}`,
    look,
    tone: box.getAttribute('data-tone') ?? '',
    isChosen: ['pressed', 'checked', 'selected'].some(isOn) || (box.getAttribute('aria-current') ?? 'false') !== 'false' || box.hasAttribute('data-chosen'),
    isOpen: box.hasAttribute('aria-haspopup') && isOn('expanded'),
    isBusy,
    isDisabled: box.matches(":disabled, [aria-disabled='true'], [data-disabled]") && !isBusy,
    isBending: box.hasAttribute('data-press') && box.getAttribute('role') !== 'combobox' && !box.closest("[data-block='track']"),
    hasEnd: box.querySelector("[data-slot='end']") !== null,
    isColored: look === 'solid' && accent !== 'ink',
    isCovered: !box.contains(document.elementFromPoint(left + width / 2, top + height / 2)),
  }
}

function measureSight(box: Element): Measured {
  const cell = box.querySelector("[data-block='cell']")
  if (!(cell instanceof HTMLElement)) throw new Error('This box has no cell to look at')
  const { left, top, height } = cell.getBoundingClientRect()
  const first = cell.querySelector('[data-slot]')?.getBoundingClientRect().left ?? left
  const own = box.getBoundingClientRect()
  const { boxShadow, scale } = getComputedStyle(cell)
  const inkOf = (part: Element | null): string | undefined => {
    if (!(part instanceof HTMLElement)) return undefined
    part.style.setProperty('outline-color', 'color-mix(in srgb, currentcolor, currentcolor)')
    const { outlineColor } = getComputedStyle(part)
    part.style.removeProperty('outline-color')
    return outlineColor
  }
  const place = [own.left, own.top, own.right, own.bottom].join(' ')
  const colors = { letters: inkOf(cell) ?? '', end: inkOf(cell.querySelector("[data-slot='end']")) }
  const grounds: string[] = []
  for (let around = box.parentElement; around; around = around.parentElement) grounds.push(getComputedStyle(around).backgroundColor)
  return { x: (left + first) / 2, y: top + height / 2, grounds, shadow: boxShadow, scale, place, ...colors }
}
