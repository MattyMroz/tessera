import type { Page } from '@playwright/test'
import { compareLengths, round, type Finding } from './findings'

type Side = { readonly name: string; readonly given: number; readonly wanted: number }

type Mark = {
  readonly name: string
  readonly sides: readonly Side[]
  readonly edges: readonly number[]
}

const FRAMED = "[data-block='mark'][data-frame]"
const LOST_ON_THE_WAY = 0.1

export async function readMarks(page: Page): Promise<Mark[]> {
  return page.locator(FRAMED).evaluateAll(measureMarks)
}

export function judgeMark({ name, sides, edges }: Mark, where: string): Finding[] {
  return [
    ...sides.flatMap(({ name: side, given, wanted }) => compareLengths(`the ${side} of ${name} is wrong`, given, wanted, where)),
    ...edges
      .filter((edge) => Math.abs(edge - Math.round(edge)) > LOST_ON_THE_WAY)
      .map((edge) => ({ what: `${name} has an edge between two pixels of the screen`, where: `${round(edge)} from the edge of its box ${where}` })),
  ]
}

function measureMarks(marks: readonly Element[]): Mark[] {
  const middleOf = ({ left, right, top, bottom }: DOMRect): readonly [number, number] => [(left + right) / 2, (top + bottom) / 2]
  return marks.map((mark) => {
    const read = (name: string): number => {
      const probe = mark.appendChild(document.createElement('i'))
      probe.style.cssText = `position: absolute; inline-size: var(${name})`
      const { width } = probe.getBoundingClientRect()
      probe.remove()
      return width
    }
    const isCapsule = mark.getAttribute('data-frame') === 'capsule'
    const frame = mark.querySelector("[data-part='frame']")?.getBoundingClientRect() ?? new DOMRect()
    const { top: edgeOfBox } = (mark.parentElement?.closest("[data-block='box'], [data-block='row']") ?? mark).getBoundingClientRect()
    const [across, along] = middleOf(frame)
    const seats = [...mark.querySelectorAll("[data-part='seat']")].map((seat) => seat.getBoundingClientRect())
    const [first, last] = [seats[0] ?? new DOMRect(), seats.at(-1) ?? new DOMRect()]
    const [signAcross, signAlong] = middleOf(mark.querySelector("[data-part='sign']")?.getBoundingClientRect() ?? new DOMRect())
    const [thumb, edge] = [read('--ts-size-thumb'), read('--ts-size-thumb-edge')]
    const words = mark.getAttribute('aria-label') ?? mark.closest('label')?.textContent?.trim().slice(0, 30)
    const example = (mark.closest('[data-demo]') ?? document.querySelector('[data-demo]'))?.getAttribute('data-demo')
    return {
      name: `the mark "${words}" in ${example}`,
      edges: [frame.top, frame.bottom].map((side) => (side - edgeOfBox) * devicePixelRatio),
      sides: [
        { name: 'width', given: frame.width, wanted: read(isCapsule ? '--ts-size-switch' : '--ts-size-icon') },
        { name: 'height', given: frame.height, wanted: read(isCapsule ? '--ts-size-inner' : '--ts-size-icon') },
        ...(isCapsule
          ? [
              { name: 'size of the thumb', given: first.height, wanted: thumb },
              { name: 'space over the thumb', given: first.top - frame.top, wanted: edge },
              { name: 'space under the thumb', given: frame.bottom - first.bottom, wanted: edge },
              { name: 'space before the thumb that is off', given: first.left - frame.left, wanted: edge },
              { name: 'space after the thumb that is on', given: frame.right - last.right, wanted: edge },
            ]
          : [
              { name: 'middle of the sign across', given: signAcross - across, wanted: 0 },
              { name: 'middle of the sign along', given: signAlong - along, wanted: 0 },
            ]),
      ],
    }
  })
}
