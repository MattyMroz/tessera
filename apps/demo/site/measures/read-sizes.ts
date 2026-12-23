import type { NamedSize, Sizes } from './thing'

const HEIGHTS = [
  ['H', '--ts-size-cell'],
  ['inner', '--ts-size-inner'],
  ['second', '--ts-size-second'],
  ['bar', '--ts-size-bar'],
  ['tall', '--ts-size-tall'],
  ['line', '--ts-type-body-line'],
] as const

const GAPS = [
  ['seam', '--ts-fit-seam'],
  ['inset', '--ts-fit-inset'],
  ['gap', '--ts-fit-gap'],
  ['near', '--ts-fit-near'],
  ['stack', '--ts-fit-stack'],
  ['section', '--ts-fit-section'],
  ['pad', '--ts-fit-pad'],
] as const

const PIXELS = /^(-?[\d.]+(?:e-?\d+)?)px$/

export type SizeReader = (element: Element) => Sizes

export function createSizeReader(probe: SVGSVGElement): SizeReader {
  const known = new Map<string, number>()
  const resolve = (name: string, written: string): number => {
    const size = known.get(written) ?? parsePixels(written) ?? measureWith(probe, written)
    if (size === undefined) throw new Error(`${name} is "${written}", not a length`)
    known.set(written, size)
    return size
  }
  return (element) => {
    const style = getComputedStyle(element)
    const read = (list: typeof HEIGHTS | typeof GAPS): readonly NamedSize[] =>
      list.map(([name, variable]) => ({ name, size: resolve(variable, style.getPropertyValue(variable).trim()) }))
    const gaps = read(GAPS)
    return { heights: read(HEIGHTS), gaps, pad: gaps.find(({ name }) => name === 'pad')?.size ?? 0 }
  }
}

function parsePixels(written: string): number | undefined {
  const [, amount] = PIXELS.exec(written) ?? []
  return amount === undefined ? undefined : Number(amount)
}

function measureWith(probe: SVGSVGElement, written: string): number | undefined {
  probe.style.textIndent = written
  const size = written === '' ? undefined : parsePixels(getComputedStyle(probe).textIndent)
  probe.style.removeProperty('text-indent')
  return size
}
