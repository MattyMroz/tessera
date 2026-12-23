import type { Locator } from '@playwright/test'

type Amounts = Readonly<Record<string, number>>
type Level = { readonly amounts: Amounts; readonly edges: readonly number[] }

export type LevelRow = { readonly levels: readonly Level[]; readonly text: number }

const SIZE = '--ts-own-size'
const CORNER = '--ts-own-corner'
const SIDE = '--ts-own-side'
const ICON = '--ts-own-icon'
const INSET = '--ts-fit-inset'

const NAMED_LEVELS: readonly Readonly<Record<string, string>>[] = [
  { [SIZE]: '--ts-size-cell', [CORNER]: '--ts-shape-cell', [SIDE]: '--ts-fit-side', [ICON]: '--ts-size-icon' },
  { [SIZE]: '--ts-size-inner', [CORNER]: '--ts-shape-inner', [ICON]: '--ts-size-icon' },
  { [SIZE]: '--ts-size-second', [ICON]: '--ts-size-icon-small' },
]

const MEASURED = [...new Set([INSET, ...NAMED_LEVELS.flatMap((names) => Object.entries(names).flat())])]
const CLOSE = 0.02

export async function readLevelRows(rows: Locator): Promise<LevelRow[]> {
  return rows.evaluateAll(measureRows, MEASURED)
}

export function judgeLevels({ levels, text }: LevelRow): string[] {
  const start = levels[0]?.amounts ?? {}
  const problems = levels.flatMap(({ amounts, edges }, depth) => [
    ...Object.entries(NAMED_LEVELS[depth] ?? {}).flatMap(([own, named]) => judge(`level ${depth}: ${own} is not ${named}`, amounts[own], amounts[named])),
    ...edges.flatMap((edge) => judge(`level ${depth}: the edge is not ${depth} insets from the first level`, edge, depth * (start[INSET] ?? 0))),
  ])
  const steps = levels.slice(1).flatMap(({ amounts }, depth) => judgeStep(levels[depth]?.amounts ?? {}, amounts, depth + 1))
  return [...problems, ...steps, ...judge('the text does not start where the text of a cell alone starts', text, start[SIDE])]
}

function judgeStep(outer: Amounts, inner: Amounts, depth: number): string[] {
  const [size = 0, corner = 0, side = 0, inset = 0] = [SIZE, CORNER, SIDE, INSET].map((name) => outer[name])
  return [
    ...judge(`level ${depth}: the size is not the size around it without two insets`, inner[SIZE], size - 2 * inset),
    ...judge(`level ${depth}: the corner has another center than the corner around it`, inner[CORNER], Math.round(Math.max(corner - inset, corner / 2))),
    ...judge(`level ${depth}: the side is not the side around it without an inset`, inner[SIDE], side - inset),
  ]
}

function judge(problem: string, given: number | undefined, wanted: number | undefined): string[] {
  return given !== undefined && wanted !== undefined && Math.abs(given - wanted) <= CLOSE ? [] : [`${problem}: ${given}px instead of ${wanted}px`]
}

function measureRows(rows: readonly (HTMLElement | SVGElement)[], names: readonly string[]): LevelRow[] {
  const round = (length: number): number => Math.round(length * 100) / 100
  const measure = (block: HTMLElement | SVGElement, name: string): number => {
    block.style.setProperty('text-indent', `var(${name})`)
    const length = Number.parseFloat(getComputedStyle(block).textIndent)
    block.style.removeProperty('text-indent')
    return round(length)
  }
  return rows.map((row) => {
    const outside = row.getBoundingClientRect()
    const levels = [row, ...row.querySelectorAll<HTMLElement>("[data-block='']")].map((block) => {
      const { top, right, bottom, left } = block.getBoundingClientRect()
      const edges = [top - outside.top, outside.right - right, outside.bottom - bottom, left - outside.left].map(round)
      return { edges, amounts: Object.fromEntries(names.map((name) => [name, measure(block, name)])) }
    })
    const words = document.createRange()
    words.selectNodeContents(row.querySelector("[data-block='text']") ?? row)
    return { levels, text: round(words.getBoundingClientRect().left - outside.left) }
  })
}
