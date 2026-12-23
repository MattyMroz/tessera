import type { Page } from '@playwright/test'
import { compareLengths, round, type Finding } from './findings'
import { lengthOf } from './number-words'
import type { Look } from './pillar-values'

type Thing = {
  readonly name: string
  readonly block: string
  readonly height: string
  readonly isGrowing: boolean
  readonly isPiled: boolean
  readonly isSign: boolean
  readonly left: number
  readonly right: number
  readonly top: number
  readonly bottom: number
  readonly start: number
}

export type Group = {
  readonly axis: string
  readonly gap: string
  readonly align: string
  readonly isSpread: boolean
  readonly left: number
  readonly things: readonly Thing[]
}

const GROUPS = "[data-block='group'][data-axis]:not([data-columns])"
const PIXEL = '--ts-size-pixel'
const PILED_BY = '--ts-fit-near'
const [BETWEEN_THINGS, AFTER_A_SIGN] = ['near', 'stack']
const HEIGHTS: Readonly<Record<string, string>> = { cell: '--ts-size-cell', inner: '--ts-size-inner', line: '--ts-type-body-line', tall: '--ts-size-tall' }
const GAPS = ['seam', 'inset', 'gap', 'near', 'stack', 'section', 'pad'].map((gap) => `--ts-fit-${gap}`)
const ONE_LINE: ReadonlySet<string> = new Set(['box', 'track', 'bar', 'bare field'])
const LOST_ON_THE_WAY = 0.1
const ON_THE_LINE: ReadonlySet<string> = new Set(['', 'start', 'stretch'])

export const GROUP_NUMBERS: readonly string[] = [PIXEL, ...Object.values(HEIGHTS), ...GAPS]

export async function readGroups(page: Page): Promise<Group[]> {
  return page.locator(GROUPS).evaluateAll(measureGroups)
}

export function judgeGroup(group: Group, look: Look, where: string): Finding[] {
  return group.axis === 'row' ? judgeRow(group, look, where) : judgeColumn(group, look, where)
}

function judgeRow({ things, gap, isSpread }: Group, look: Look, where: string): Finding[] {
  const closer = things.some(({ isPiled }) => isPiled) ? lengthOf(look, PILED_BY) : 0
  return splitLines(things).flatMap((line) => {
    const tallest = line.reduce((first, second) => (second.bottom - second.top > first.bottom - first.top ? second : first))
    const middle = (tallest.top + tallest.bottom) / 2
    return line.flatMap((thing, index) => {
      const before = line[index - 1]
      const name = gap === BETWEEN_THINGS && before?.isSign ? AFTER_A_SIGN : gap
      const wanted = lengthOf(look, `--ts-fit-${name}`) - closer
      const distance = before ? thing.left - before.right : wanted
      const isPushed = isSpread && thing === things.at(-1) && distance >= wanted
      return [
        ...judgeHeight(thing, tallest.top, look, where),
        ...compareLengths(`the middle of ${thing.name} is not the middle of its row`, (thing.top + thing.bottom) / 2, middle, where),
        ...(isPushed ? [] : compareLengths(`${thing.name} does not stand --ts-fit-${name} after the thing before it`, distance, wanted, where)),
      ]
    })
  })
}

function judgeColumn({ things, gap, align, left }: Group, look: Look, where: string): Finding[] {
  const wanted = lengthOf(look, `--ts-fit-${gap}`)
  return things.flatMap((thing, index) => {
    const before = things[index - 1]
    return [
      ...judgeHeight(thing, before?.bottom ?? thing.top, look, where),
      ...(ON_THE_LINE.has(align) ? compareLengths(`${thing.name} does not start on the line of its column`, thing.start, left, where) : []),
      ...(before ? compareLengths(`${thing.name} does not stand --ts-fit-${gap} under the thing before it`, thing.top - before.bottom, wanted, where) : []),
    ]
  })
}

function judgeHeight({ name, block, height, isGrowing, top, bottom }: Thing, neighbor: number, look: Look, where: string): Finding[] {
  const wanted = HEIGHTS[height]
  if (!ONE_LINE.has(block) || wanted === undefined) return []
  const least = lengthOf(look, wanted)
  const pixel = lengthOf(look, PIXEL)
  const broken = [top, bottom].map((edge) => (edge - neighbor) / pixel).filter((edge) => Math.abs(edge - Math.round(edge)) > LOST_ON_THE_WAY)
  return [
    ...compareLengths(`${name} is not as high as ${wanted}`, isGrowing ? Math.min(bottom - top, least) : bottom - top, least, where),
    ...broken.map((edge) => ({ what: `${name} has an edge between two pixels of the screen`, where: `${round(edge)} from the thing beside it ${where}` })),
  ]
}

function splitLines(things: readonly Thing[]): Thing[][] {
  const lines: Thing[][] = []
  for (const thing of things) {
    const line = lines.at(-1)
    if (line?.some(({ top, bottom }) => thing.top < bottom && thing.bottom > top)) line.push(thing)
    else lines.push([thing])
  }
  return lines
}

function measureGroups(groups: readonly Element[]): Group[] {
  const startOf = (thing: Element): number => {
    const isGroup = thing.getAttribute('data-block') === 'group' && ['', 'start', 'stretch'].includes(thing.getAttribute('data-align') ?? '')
    const hasNoFill = thing.matches("[data-look='ghost'], [data-block='view'], [data-block='text']:has(> [data-slot='input'])")
    const first = hasNoFill ? thing.querySelector('[data-slot]') : isGroup ? thing.firstElementChild : null
    return first ? startOf(first) : thing.getBoundingClientRect().left
  }
  return groups.map((group) => {
    const example = (group.closest('[data-demo]') ?? document.querySelector('[data-demo]'))?.getAttribute('data-demo') ?? ''
    const shown = group.getAttribute('data-shown')?.split(' ') ?? []
    const isPlaced = (thing: Element): boolean => thing.checkVisibility() && !['absolute', 'fixed'].includes(getComputedStyle(thing).position) && !thing.hasAttribute('aria-owns')
    const things = [...group.children].filter(isPlaced).map((thing, index) => {
      const { top, bottom } = thing.getBoundingClientRect()
      const { left, right } = (thing.querySelector(':scope > input') ?? thing).getBoundingClientRect()
      const isSign = thing.matches("[data-look='bare'], [data-block='mark'][data-frame]")
      const isBare = thing.matches("[data-block='field']:not(:has([data-look='rail'], > :is([data-part='head'], [data-slot='label'], [data-slot='hint'], [data-slot='error']:not(:empty))))")
      const block = isBare ? 'bare field' : (thing.getAttribute('data-block') ?? '')
      const words = thing.getAttribute('aria-label') ?? thing.textContent?.trim().slice(0, 30)
      const name = shown[index] ?? `${block} "${words}" in ${example}`
      const [height, isGrowing] = [thing.getAttribute('data-height') ?? 'cell', thing.getAttribute('data-lines') === 'many']
      return { name, block, height, isGrowing, isPiled: thing.hasAttribute('data-pile'), isSign, left, right, top, bottom, start: startOf(thing) }
    })
    const { left } = group.getBoundingClientRect()
    const read = (axis: string): string => group.getAttribute(`data-${axis}`) ?? ''
    return { axis: read('axis'), gap: read('gap'), align: read('align'), isSpread: group.hasAttribute('data-spread'), left, things }
  })
}
