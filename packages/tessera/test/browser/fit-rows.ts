import type { Page } from '@playwright/test'
import { compareLengths, type Finding } from './findings'
import { lengthOf } from './number-words'
import type { Look } from './pillar-values'

type Part = { readonly slot: string; readonly left: number; readonly right: number; readonly middle: number }

type Row = {
  readonly name: string
  readonly kind: 'row' | 'title' | 'line'
  readonly isDescribed: boolean
  readonly holdsControl: boolean
  readonly left: number
  readonly right: number
  readonly top: number
  readonly bottom: number
  readonly underWords: number
  readonly parts: readonly Part[]
}

export type List = {
  readonly name: string
  readonly rows: readonly Row[]
  readonly surface: Pick<Row, 'left' | 'right' | 'top' | 'bottom'> | undefined
}

const [CELL, BAR, ICON, TIP] = ['--ts-size-cell', '--ts-size-bar', '--ts-size-icon', '--ts-size-tip-side']
const [SIDE, INSET, SEAM, GAP, STACK] = ['side', 'inset', 'seam', 'gap', 'stack'].map((name) => `--ts-fit-${name}`)
const [NAME_LINE, DESCRIPTION_LINE] = ['--ts-type-label-line', '--ts-type-caption-line']
const LEADING: ReadonlySet<string> = new Set(['icon', 'cells'])

export const ROW_NUMBERS: readonly string[] = [BAR, ICON, TIP, SIDE, NAME_LINE, DESCRIPTION_LINE].flatMap((name) => name ?? [])

export async function readLists(page: Page): Promise<List[]> {
  return page.locator("[data-part='rows']").evaluateAll(measureLists)
}

export function judgeList({ name, rows, surface }: List, look: Look, where: string): Finding[] {
  const read = (length: string | undefined): number => lengthOf(look, length ?? '')
  const [first, last] = [rows[0], rows.at(-1)]
  if (!first || !last) return []
  const onSurface = surface
    ? [
        ...compareLengths(`the list ${name} does not stand ${INSET} from the left edge of its surface`, first.left - surface.left, read(INSET), where),
        ...compareLengths(`the list ${name} does not stand ${INSET} from the right edge of its surface`, surface.right - first.right, read(INSET), where),
        ...compareLengths(`the list ${name} does not stand ${INSET} under the top edge of its surface`, first.top - surface.top, read(INSET), where),
        ...compareLengths(`the list ${name} does not stand ${INSET} over the bottom edge of its surface`, surface.bottom - last.bottom, read(INSET), where),
      ]
    : []
  const isTall = rows.some(({ holdsControl }) => holdsControl)
  const isMarked = rows.some(({ parts }) => LEADING.has(parts[0]?.slot ?? ''))
  const labelAt = read(SIDE) + (isMarked ? read(ICON) + read(GAP) : 0)
  return [...onSurface, ...rows.flatMap((row, index) => [...judgeRow(row, { read, labelAt, height: read(isTall ? BAR : CELL) }, where), ...judgeDistance(rows[index - 1], row, read, where)])]
}

type Rules = { readonly read: (length: string | undefined) => number; readonly labelAt: number; readonly height: number }

function judgeRow({ name, kind, isDescribed, left, right, top, bottom, underWords, parts }: Row, { read, labelAt, height }: Rules, where: string): Finding[] {
  if (kind === 'line') return []
  if (kind === 'title')
    return [
      ...compareLengths(`the title ${name} is not as high as ${CELL}`, bottom - top, read(CELL), where),
      ...compareLengths(`the words of the title ${name} do not stand ${INSET} over its end`, underWords, read(INSET), where),
    ]
  const wanted = isDescribed ? 2 * read(GAP) + read(NAME_LINE) + read(DESCRIPTION_LINE) : height
  const line = isDescribed ? read(GAP) + read(NAME_LINE) / 2 : height / 2
  return [
    ...compareLengths(`the row ${name} is not as high as the others of its kind`, bottom - top, wanted, where),
    ...parts.flatMap((part) => judgePart(part, { left, right, top, bottom, name }, { read, labelAt, height, line }, where)),
    ...judgeRoom(parts, name, read(STACK), where),
  ]
}

function judgePart({ slot, left, right, middle }: Part, row: Pick<Row, 'name' | 'left' | 'right' | 'top' | 'bottom'>, { read, labelAt, line }: Rules & { readonly line: number }, where: string): Finding[] {
  const ends: Readonly<Record<string, number>> = { end: read(SIDE), iconEnd: read(SIDE) - read(TIP) }
  const end = ends[slot]
  return [
    ...(slot === 'label' ? compareLengths(`the words of the row ${row.name} do not start on the line of the list`, left - row.left, labelAt, where) : compareLengths(`the ${slot} of the row ${row.name} is not in the middle of its line`, middle - row.top, line, where)),
    ...(LEADING.has(slot) ? compareLengths(`the ${slot} of the row ${row.name} does not stand ${SIDE} from its edge`, left - row.left, read(SIDE), where) : []),
    ...(end === undefined ? [] : compareLengths(`the ${slot} of the row ${row.name} does not end where it has to`, row.right - right, end, where)),
  ]
}

function judgeRoom(parts: readonly Part[], name: string, least: number, where: string): Finding[] {
  const [label, end] = [parts.find(({ slot }) => slot === 'label'), parts.find(({ slot }) => slot === 'end')]
  const room = label && end ? end.left - label.right : least
  return compareLengths(`the end of the row ${name} stands closer than ${STACK} to its words`, Math.min(room, least), least, where)
}

function judgeDistance(before: Row | undefined, row: Row, read: Rules['read'], where: string): Finding[] {
  if (!before) return []
  const isAtLine = [before.kind, row.kind].includes('line')
  const wanted = isAtLine ? read(INSET) : read(SEAM)
  return compareLengths(`${row.name} does not stand where it has to under ${before.name}`, row.top - before.bottom, wanted, where)
}

function measureLists(lists: readonly Element[]): List[] {
  const kinds = { "[data-block='row']": 'row', "[data-part='rowtitle']": 'title', "[data-block='split']": 'line' } as const
  const edgesOf = (thing: Element): Pick<Row, 'left' | 'right' | 'top' | 'bottom'> => {
    const { left, right, top, bottom } = thing.getBoundingClientRect()
    return { left, right, top, bottom }
  }
  return lists.map((list) => {
    const example = (list.closest('[data-demo]') ?? document.querySelector('[data-demo]'))?.getAttribute('data-demo')
    const surface = list.closest("[data-block='layer']") ? list.closest("[data-block='surface']") : null
    const rows = [...list.querySelectorAll(Object.keys(kinds).join(', '))].map((row) => {
      const parts = [...row.querySelectorAll(":scope > [data-block='cell'] > [data-slot]:not([data-slot='description'])")].map((part) => {
        const { left, right, top, bottom } = part.getBoundingClientRect()
        return { slot: part.getAttribute('data-slot') ?? '', left, right, middle: (top + bottom) / 2 }
      })
      return {
        name: `"${row.textContent?.trim().slice(0, 30)}"`,
        kind: Object.entries(kinds).find(([selector]) => row.matches(selector))?.[1] ?? 'row',
        isDescribed: row.hasAttribute('data-described'),
        holdsControl: row.querySelector("[data-slot^='cells'] > [data-block='box']") !== null,
        ...edgesOf(row),
        underWords: row.getBoundingClientRect().bottom - (row.firstElementChild?.getBoundingClientRect().bottom ?? 0),
        parts,
      }
    })
    return { name: `in ${example}`, rows, surface: surface ? edgesOf(surface) : undefined }
  })
}
