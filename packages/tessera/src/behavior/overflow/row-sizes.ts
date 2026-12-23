import { isRightToLeft } from '../direction'

export type RowSizes = { readonly room: number; readonly all: number; readonly more: number; readonly things: readonly number[] }

export type WidthWatch = { readonly restart: () => void; readonly stop: () => void }

const NATURAL = { 'inline-size': 'max-content', 'max-inline-size': 'none', flex: 'none' }
const GREEDY = { ...NATURAL, 'inline-size': '100000px' }
const OUT_OF_ROW = { position: 'absolute' }

export function measureRow(row: HTMLElement, more: HTMLElement, things: readonly HTMLElement[]): RowSizes {
  const room = measureWidth(row)
  const fitRow = overrideStyle(row, NATURAL)
  const putMoreBack = overrideStyle(more, OUT_OF_ROW)
  const all = measureWidth(row)
  const spans = measureSpans(things, isRightToLeft(row))
  putMoreBack()
  const withMore = measureWidth(row)
  fitRow()
  return { room, all, more: withMore - all, things: spans }
}

export function measureWidth(element: Element): number {
  return element.getBoundingClientRect().width
}

export function listAround(row: HTMLElement): readonly Element[] {
  const ancestors = listAncestors(row)
  const before = ancestors.map(measureWidth)
  const fitRow = overrideStyle(row, GREEDY)
  const after = ancestors.map(measureWidth)
  fitRow()
  const firm = before.findIndex((width, index) => width > 0 && width === after[index])
  return ancestors.slice(0, firm + 1).flatMap((ancestor) => [ancestor, ...ancestor.children])
}

export function watchWidths(listElements: () => readonly Element[], onChange: () => void): WidthWatch {
  const widths = new Map<Element, number | undefined>()
  let frame = 0
  const resizes = new ResizeObserver((entries) => {
    const now = entries.map(({ target, borderBoxSize: [size] }) => [target, size?.inlineSize] as const)
    const hasChanged = now.some(([element, width]) => widths.get(element) !== width)
    for (const [element, width] of now) widths.set(element, width)
    if (hasChanged) onChange()
  })
  const stop = (): void => {
    cancelAnimationFrame(frame)
    resizes.disconnect()
  }
  return {
    restart() {
      stop()
      frame = requestAnimationFrame(() => {
        for (const element of new Set(listElements())) resizes.observe(element, { box: 'border-box' })
      })
    },
    stop,
  }
}

export function overrideStyle(element: HTMLElement, style: Readonly<Record<string, string>>): () => void {
  const before = Object.keys(style).map((name) => [name, element.style.getPropertyValue(name)] as const)
  for (const [name, value] of Object.entries(style)) element.style.setProperty(name, value)
  return () => before.forEach(([name, value]) => element.style.setProperty(name, value))
}

function listAncestors(element: Element): readonly Element[] {
  const parent = element.parentElement
  return parent ? [parent, ...listAncestors(parent)] : []
}

function measureSpans(things: readonly HTMLElement[], mirrored: boolean): readonly number[] {
  const places = things.map((thing) => {
    const { left, right } = thing.getBoundingClientRect()
    return mirrored ? { start: -right, end: -left } : { start: left, end: right }
  })
  return places.map(({ start, end }, index) => {
    const [before, after] = [places[index - 1], places[index + 1]]
    return after ? after.start - start : end - (before?.end ?? start)
  })
}
