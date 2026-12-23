import { readPillar, type PillarName } from '../../behavior/pillar'

export type SelectDrive = {
  readonly attachValue: (value: HTMLElement | null) => void
  readonly attachLayer: (layer: HTMLElement | null) => void
  readonly readDown: () => number
  readonly readAcross: () => number
}

type Words = {
  readonly value: DOMRect
  readonly field: DOMRect
  readonly row: DOMRect
  readonly list: DOMRect
  readonly passed: number
  readonly hidden: number
}

const FINGER = '(pointer: coarse)'
const FIELD = "[data-block='box']"
const CHOSEN = "[data-block='row'][aria-selected='true'] [data-slot='label']"
const SCROLLER = "[data-block='view'] > [data-part='content']"
const BEYOND = '--_beyond'

export function createSelectDrive(): SelectDrive {
  let value: HTMLElement | null = null
  let layer: HTMLElement | null = null

  const measure = (): Words | undefined => {
    const [label, scroller, field] = [layer?.querySelector(CHOSEN), layer?.querySelector(SCROLLER), value?.closest(FIELD)]
    if (!value || !layer || !label || !scroller || !field) return undefined
    return {
      value: value.getBoundingClientRect(),
      field: field.getBoundingClientRect(),
      row: label.getBoundingClientRect(),
      list: layer.getBoundingClientRect(),
      passed: scroller.scrollTop,
      hidden: scroller.scrollHeight - scroller.clientHeight,
    }
  }

  const read = (pillar: PillarName): number => (layer ? readPillar(layer, pillar) : 0)

  const layOver = (): { readonly down: number; readonly across: number } | undefined => {
    const near = read('--ts-fit-near')
    const words = matchMedia(FINGER).matches ? undefined : measure()
    if (!words) return undefined
    const top = middleOf(words.value) - (middleOf(words.row) + words.passed - words.list.top)
    if (top < near || top + words.list.height + words.hidden > innerHeight - near) return undefined
    const isMirrored = value ? getComputedStyle(value).direction === 'rtl' : false
    const [start, sign] = isMirrored ? (['right', -1] as const) : (['left', 1] as const)
    const across = (words.value[start] - words.field[start] - (words.row[start] - words.list[start])) * sign
    return { down: top - words.field.bottom, across }
  }

  return {
    attachValue: (next) => void (value = next),
    attachLayer: (next) => void (layer = next),
    readDown: () => layOver()?.down ?? read('--ts-fit-near'),
    readAcross() {
      const across = layOver()?.across
      layer?.style.setProperty(BEYOND, `${across === undefined ? 0 : read('--ts-fit-inset') - across}px`)
      return across ?? 0
    },
  }
}

function middleOf({ top, bottom }: DOMRect): number {
  return (top + bottom) / 2
}
