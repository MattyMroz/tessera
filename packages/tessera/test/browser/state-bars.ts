import type { Locator, Page } from '@playwright/test'
import { layOver } from './contrast'
import { colorAt, takePicture, type Box, type Point } from './picture'
import { showColor, toColor, type Color } from './pillar-values'
import { readColors, readShadow } from './state-sight'

type Seen = {
  readonly name: string
  readonly look: string
  readonly isOff: boolean
  readonly grounds: readonly string[]
  readonly shadow: string
  readonly box: Box
  readonly track: Point | undefined
  readonly fill: Point | undefined
}

type Bar = { readonly bar: Locator; readonly seen: Seen }

const CLOSE = 2.5 / 255
const WHITE: Color = [1, 1, 1, 1]
const PAINTS = {
  well: { track: 'var(--ts-state-1)', fill: 'var(--ts-depth-tile)', offFill: 'var(--ts-state-1)' },
  rail: { track: 'var(--ts-state-3)', fill: 'var(--ts-color-accent)', offFill: 'var(--ts-color-accent)' },
} as const
const EDGE = 'inset 0 0 0 var(--ts-size-pixel) var(--ts-color-fill-edge)'

export async function judgeBars(page: Page): Promise<string[]> {
  const bars = await page.locator("[data-block='bar']").all()
  const problems: string[] = []
  for (const bar of bars) {
    await page.mouse.move(0, 0)
    const seen = await bar.evaluate(describeBar)
    problems.push(...(await judgeBar(page, { bar, seen }, 'at rest')))
    await bar.hover({ force: true })
    problems.push(...(await judgeBar(page, { bar, seen }, 'under the cursor')))
  }
  return problems
}

async function judgeBar(page: Page, { bar, seen }: Bar, state: string): Promise<string[]> {
  const { name, look, isOff, grounds, shadow, box, track, fill } = seen
  const paints = PAINTS[look === 'well' ? 'well' : 'rail']
  const around = grounds.map(toColor).reduceRight<Color>((under, ground) => layOver(ground, under), WHITE)
  const [trackPaint, fillPaint] = await readColors(bar.locator("[data-part='fill'], [data-part='tile']").first(), [paints.track, isOff ? paints.offFill : paints.fill])
  if (!trackPaint || !fillPaint) return [`${name} has no paint`]
  const ground = layOver(trackPaint, around)
  const wantedShadow = await readShadow(bar, EDGE)
  const picture = await takePicture(page, box)
  const scale = picture.width / box.width
  const compareAt = (point: Point | undefined, wanted: Color, what: string): string[] => {
    if (!point) return []
    const given = colorAt(picture, Math.floor((point.x - box.x) * scale), Math.floor((point.y - box.y) * scale))
    const isSame = given.every((channel, index) => Math.abs(channel - (wanted[index] ?? 0)) <= CLOSE)
    return isSame ? [] : [`${what} is ${showColor(given)} instead of ${showColor(wanted)}`]
  }
  return [
    ...compareAt(track, ground, `the track of ${name} ${state}`),
    ...compareAt(fill, layOver(fillPaint, ground), `the filled part of ${name} ${state}`),
    ...(look === 'well' && shadow !== wantedShadow ? [`${name} has the shadow ${shadow} instead of ${wantedShadow}`] : []),
  ]
}

function describeBar(bar: Element): Seen {
  const [NEAR, FAR] = [4, 40]
  const { left, right, top, height } = bar.getBoundingClientRect()
  const look = bar.getAttribute('data-look') ?? ''
  const middle = top + height / 2
  const isWell = look === 'well'
  const spanOf = (frame: Element | undefined, part: Element | null | undefined): readonly [number, number] => {
    const [around, own] = [frame, part].map((one) => one?.getBoundingClientRect() ?? new DOMRect())
    return [Math.max(around?.left ?? 0, own?.left ?? 0), Math.min(around?.right ?? 0, own?.right ?? 0)]
  }
  const frames = [...bar.querySelectorAll(isWell ? "[data-part='frame']" : "[data-part='window']")]
  const [first, last] = [frames[0], frames.at(-1)].map((frame) => spanOf(frame, frame?.querySelector(isWell ? "[data-part='tile']" : "[data-part='fill']")))
  const [start, end] = [first?.[0] ?? left, last?.[1] ?? left]
  const filled = (first?.[1] ?? left) - start
  const isStill = !bar.hasAttribute('data-unknown')
  const grounds: string[] = []
  for (let around = bar.parentElement; around; around = around.parentElement) grounds.push(getComputedStyle(around).backgroundColor)
  const example = (bar.closest('[data-demo]') ?? document.querySelector('[data-demo]'))?.getAttribute('data-demo')
  return {
    name: `the ${look} "${bar.getAttribute('aria-label') ?? bar.closest('[aria-label]')?.getAttribute('aria-label')}" in ${example}`,
    look,
    isOff: bar.getAttribute('aria-disabled') === 'true',
    grounds,
    shadow: getComputedStyle(bar).boxShadow,
    box: { x: Math.floor(left), y: Math.floor(top), width: Math.ceil(right) - Math.floor(left), height: Math.ceil(top + height) - Math.floor(top) },
    track: isStill && end < right - (isWell ? FAR : NEAR) ? { x: right - (isWell ? FAR : NEAR) / 2, y: middle } : undefined,
    fill: isStill && filled > NEAR ? { x: start + NEAR / 2, y: middle } : undefined,
  }
}
