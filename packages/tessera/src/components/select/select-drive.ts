import { isRightToLeft } from '../../behavior/direction'
import { readPillar } from '../../behavior/pillar'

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
const ANY = "[data-block='row'] [data-slot='label']"
const SCROLLER = "[data-block='view'] > [data-part='content']"

export function createSelectDrive(): SelectDrive {
  let value: HTMLElement | null = null
  let layer: HTMLElement | null = null

  const measure = (row: string): Words | undefined => {
    const [label, scroller, field] = [layer?.querySelector(row), layer?.querySelector(SCROLLER), value?.closest(FIELD)]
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

  return {
    attachValue: (next) => void (value = next),
    attachLayer: (next) => void (layer = next),
    readDown() {
      const near = layer ? readPillar(layer, '--ts-fit-near') : 0
      const words = matchMedia(FINGER).matches ? undefined : measure(CHOSEN)
      if (!words) return near
      const top = middleOf(words.value) - (middleOf(words.row) + words.passed - words.list.top)
      const fits = top >= near && top + words.list.height + words.hidden <= innerHeight - near
      return fits ? top - words.field.bottom : near
    },
    readAcross() {
      const words = measure(CHOSEN) ?? measure(ANY)
      if (!words) return 0
      const isMirrored = value !== null && isRightToLeft(value)
      const [start, sign] = isMirrored ? (['right', -1] as const) : (['left', 1] as const)
      return (words.value[start] - words.field[start] - (words.row[start] - words.list[start])) * sign
    },
  }
}

function middleOf({ top, bottom }: DOMRect): number {
  return (top + bottom) / 2
}
