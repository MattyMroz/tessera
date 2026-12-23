import type { Page } from '@playwright/test'
import { round, type Finding } from './findings'
import { settle } from './open'
import { colorAt, takePicture, type Picture } from './picture'

type Letter = {
  readonly left: number
  readonly right: number
  readonly top: number
  readonly bottom: number
  readonly middle: number
  readonly isHidden: boolean
}

const LABELS = [
  "[data-block='box']:is(:not([aria-busy='true']), [data-start='icon']) > [data-block='cell'] > [data-slot='label']",
  "[data-block='group'][data-axis='row'] > [data-block='text']:not(:has(> input))",
  "[data-block='row']:not([data-described]) > [data-block='cell'] > [data-slot='label']",
  "[data-block='box'] > [data-block='cell'] > input",
  "[data-block='group'][data-axis='row'] > [data-block='text'] > input",
].join(', ')
const STEM = 'I'
const FAINT = 0.08
const FARTHEST = 0.5
const COARSE_SCALE = 1.5
const FARTHEST_ON_COARSE = 0.7
const FARTHEST_IN_WEBKIT = { step: 'xl', limit: 0.8 } as const
const EXACT = 0.01

export async function writeStems(page: Page): Promise<string[]> {
  return page.locator(LABELS).evaluateAll((labels, stem) => {
    return labels.map((label) => {
      const example = label.closest('[data-demo]') ?? document.querySelector('[data-demo]')
      const name = `"${label.getAttribute('aria-label') ?? label.textContent?.trim().slice(0, 30)}" in ${example?.getAttribute('data-demo')}`
      if (label instanceof HTMLInputElement) label.value = stem
      const texts = document.createTreeWalker(label, NodeFilter.SHOW_TEXT)
      let letter = stem
      for (let text = texts.nextNode(); text; text = texts.nextNode()) {
        text.textContent = letter
        letter = ''
      }
      return name
    })
  }, STEM)
}

export async function findCrookedLetters(page: Page, names: readonly string[], step: string): Promise<Finding[]> {
  await settle(page)
  const letters = await page.locator(LABELS).evaluateAll(measureLetters)
  const scale = await page.evaluate(() => devicePixelRatio)
  const picture = await takePicture(page)
  const seen = letters.map((letter, index) => ({ letter, name: names[index] })).filter(({ letter }) => !letter.isHidden)
  const inks = seen.map(({ letter, name }) => ({ name, away: (findMiddleOfInk(picture, letter, scale) ?? Number.NaN) - letter.middle }))
  const isLooseInWebkit = step === FARTHEST_IN_WEBKIT.step && (await isFingerInWebkit(page))
  const limit = isLooseInWebkit ? FARTHEST_IN_WEBKIT.limit : scale === COARSE_SCALE ? FARTHEST_ON_COARSE : FARTHEST
  const crooked = inks.filter(({ away }) => !(Math.abs(away) <= limit + EXACT)).toSorted((first, second) => Math.abs(second.away) - Math.abs(first.away))
  const [farthest] = crooked
  if (!farthest) return []
  return [{ what: `the letters of ${crooked.length} of ${inks.length} labels stand more than ${limit}px from the middle at ${step}`, where: `farthest ${farthest.name}, by ${round(farthest.away)}px` }]
}

async function isFingerInWebkit(page: Page): Promise<boolean> {
  return page.context().browser()?.browserType().name() === 'webkit' && page.evaluate(() => matchMedia('(pointer: coarse)').matches)
}

function findMiddleOfInk(picture: Picture, { left, right, top, bottom }: Letter, scale: number): number | undefined {
  const [first, last] = [Math.floor(left * scale), Math.ceil(right * scale)]
  const [above, below] = [Math.floor(top * scale), Math.ceil(bottom * scale)]
  const center = Math.round((above + below) / 2)
  const ground = brightnessAt(picture, first - 1, center)
  const strengthAt = (x: number, y: number): number => Math.abs(brightnessAt(picture, x, y) - ground)
  const columns = Array.from({ length: last - first }, (_, index) => first + index)
  const stem = columns.reduce((best, x) => (strengthAt(x, center) > strengthAt(best, center) ? x : best), first)
  const full = strengthAt(stem, center)
  const covers = Array.from({ length: below - above }, (_, index) => Math.min(1, strengthAt(stem, above + index) / full))
  const [start, end] = [covers.findIndex((cover) => cover > FAINT), covers.findLastIndex((cover) => cover > FAINT)]
  if (full === 0 || start === -1) return undefined
  return (2 * above + (start + 1 - (covers[start] ?? 0)) + (end + (covers[end] ?? 0))) / 2 / scale
}

function brightnessAt(picture: Picture, x: number, y: number): number {
  const [red, green, blue] = colorAt(picture, x, y)
  return red + green + blue
}

function measureLetters(labels: readonly Element[]): Letter[] {
  const LAYER = "[data-block='layer']"
  const SHADOW = 24
  return labels.map((label) => {
    const words = document.createRange()
    const text = document.createTreeWalker(label, NodeFilter.SHOW_TEXT).nextNode()
    words.selectNodeContents(text ?? label)
    const isInput = label instanceof HTMLInputElement
    const { left, right, top, bottom } = (isInput ? label : words).getBoundingClientRect()
    const cell = label.closest("[data-block='cell']")
    const host = (cell ?? label).getBoundingClientRect()
    const edge = cell ? 2 : 0
    const { fontSize, direction } = getComputedStyle(label)
    const letter = isInput ? Number.parseFloat(fontSize) / 2 : right - left
    const start = direction === 'rtl' ? right - letter : left
    const [above, below] = [Math.max(top, host.top + edge), Math.min(bottom, host.bottom - edge)]
    const heights = [above - SHADOW, above, (above + below) / 2, below, below + SHADOW]
    const layers = heights.flatMap((height) => document.elementFromPoint(start + letter / 2, height)?.closest(LAYER) ?? [])
    const isHidden = layers.some((layer) => layer !== label.closest(LAYER)) || (!isInput && !text)
    return { left: start + scrollX, right: start + letter + scrollX, top: above + scrollY, bottom: below + scrollY, middle: (host.top + host.bottom) / 2 + scrollY, isHidden }
  })
}
