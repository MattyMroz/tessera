import type { Locator, Page } from '@playwright/test'
import { layOver } from './contrast'
import { colorAt, takePicture } from './picture'
import { toColor, type Color } from './pillar-values'

export type Sight = {
  readonly around: Color
  readonly background: Color
  readonly letters: Color | undefined
  readonly quiets: readonly Color[]
  readonly shadow: string
  readonly scale: string
  readonly place: string
  readonly isLit: boolean
}

type Measured = Pick<Sight, 'shadow' | 'scale' | 'place' | 'isLit'> & {
  readonly letters: string | undefined
  readonly quiets: readonly string[]
  readonly grounds: readonly string[]
  readonly point: readonly [x: number, y: number]
}

const WHITE: Color = [1, 1, 1, 1]

export async function lookAt(page: Page, box: Locator): Promise<Sight> {
  const { point, grounds, letters, quiets, ...sight } = await box.evaluate(measureSight)
  const [x, y] = point
  const background = colorAt(await takePicture(page, { x, y, width: 1, height: 1 }), 0, 0)
  const around = grounds.map(toColor).reduceRight<Color>((under, ground) => layOver(ground, under), WHITE)
  return { ...sight, around, background, letters: letters === undefined ? undefined : toColor(letters), quiets: quiets.map(toColor) }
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

function fitScreen([red, green, blue, alpha]: Color): Color {
  const fit = (channel: number): number => Math.min(1, Math.max(0, channel))
  return [fit(red), fit(green), fit(blue), alpha]
}

function measureSight(box: Element): Measured {
  const inside = box.querySelector("[data-block='cell'], [data-part='frame']")
  if (!inside) throw new Error('This thing has no inside to look at')
  const { left, right, top, height } = inside.getBoundingClientRect()
  const fill = inside.querySelector(":scope > [data-part='fill']")
  const isFull = fill !== null && getComputedStyle(fill).opacity === '1'
  const thumb = fill === null ? null : inside.querySelector("[data-part='seat'][data-chosen]")
  const pointOf = (): readonly [number, number] => {
    const middle = top + height / 2
    const [first, second] = [...inside.querySelectorAll(':scope > [data-slot]')].map((part) => part.getBoundingClientRect())
    if (box.getAttribute('data-look') === 'bare' && first && second) return [(first.right + second.left) / 2, middle]
    if (fill === null) return [(left + (first?.left ?? left)) / 2, middle]
    const seat = thumb?.getBoundingClientRect()
    if (!seat) return [left + 2, top + height * 0.35]
    return [seat.left - left > right - seat.right ? left + 4 : right - 4, middle]
  }
  const inkOf = (part: Element | null): string | undefined => {
    if (!(part instanceof HTMLElement)) return undefined
    part.style.setProperty('outline-color', 'color-mix(in srgb, currentcolor, currentcolor)')
    const { outlineColor } = getComputedStyle(part)
    part.style.removeProperty('outline-color')
    return outlineColor
  }
  const inkOfMark = thumb ? getComputedStyle(thumb).backgroundColor : isFull ? inkOf(inside.querySelector("[data-part='sign']")) : undefined
  const { boxShadow, scale } = getComputedStyle(inside)
  const own = box.getBoundingClientRect()
  const grounds: string[] = []
  for (let around = box.parentElement; around; around = around.parentElement) grounds.push(getComputedStyle(around).backgroundColor)
  return {
    point: pointOf(),
    grounds,
    shadow: isFull ? 'none' : boxShadow,
    scale,
    place: [own.left, own.top, own.right, own.bottom].join(' '),
    isLit: box.hasAttribute('data-highlighted'),
    letters: fill === null ? inkOf(inside) : inkOfMark,
    quiets: [...inside.querySelectorAll("[data-slot='end'], [data-slot='description'], [data-slot='label'] [data-block='text']")].flatMap((part) => inkOf(part) ?? []),
  }
}
