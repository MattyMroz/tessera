import { readPillar } from '../../behavior/pillar'

export type SelectDrive = {
  readonly attachValue: (value: HTMLElement | null) => void
  readonly attachLayer: (layer: HTMLElement | null) => void
  readonly readDown: () => number
  readonly readAcross: () => number
}

type Words = { readonly value: DOMRect; readonly row: DOMRect; readonly field: DOMRect; readonly layer: DOMRect }

const FINGER = '(pointer: coarse)'
const FIELD = "[data-block='box']"
const CHOSEN = "[data-block='row'][aria-selected='true'] [data-slot='label']"
const ANY = "[data-block='row'] [data-slot='label']"

export function createSelectDrive(): SelectDrive {
  let value: HTMLElement | null = null
  let layer: HTMLElement | null = null

  const measure = (row: string): Words | undefined => {
    const [label, field] = [layer?.querySelector(row), value?.closest(FIELD)]
    if (!value || !layer || !label || !field) return undefined
    return { value: value.getBoundingClientRect(), row: label.getBoundingClientRect(), field: field.getBoundingClientRect(), layer: layer.getBoundingClientRect() }
  }

  return {
    attachValue: (next) => void (value = next),
    attachLayer: (next) => void (layer = next),
    readDown() {
      const near = layer ? readPillar(layer, '--ts-fit-near') : 0
      const words = matchMedia(FINGER).matches ? undefined : measure(CHOSEN)
      if (!words) return near
      const top = middleOf(words.value) - (middleOf(words.row) - words.layer.top)
      const fits = top >= near && top + words.layer.height <= innerHeight - near
      return fits ? top - words.field.bottom : near
    },
    readAcross() {
      const words = measure(CHOSEN) ?? measure(ANY)
      if (!words) return 0
      const isMirrored = value ? getComputedStyle(value).direction === 'rtl' : false
      const [start, sign] = isMirrored ? (['right', -1] as const) : (['left', 1] as const)
      return (words.value[start] - words.field[start] - (words.row[start] - words.layer[start])) * sign
    },
  }
}

function middleOf({ top, bottom }: DOMRect): number {
  return (top + bottom) / 2
}
