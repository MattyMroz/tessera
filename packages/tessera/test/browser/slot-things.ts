import type { Page } from '@playwright/test'
import { CLOSE, round, type Finding } from './findings'
import type { SlotName } from './slot-names'

type Place = { readonly root: string; readonly thing: string; readonly line: string; readonly frame: string }

type Stand = {
  readonly name: string
  readonly isWide: boolean
  readonly isColumn: boolean
  readonly isTall: boolean
  readonly endsWithWords: boolean
  readonly away: number
  readonly step: number
  readonly side: number
  readonly start: number
  readonly end: number
  readonly top: number
  readonly bottom: number
}

const SURFACE = "[data-block='surface']"
const PLACES: Readonly<Record<SlotName, Place>> = {
  aside: { root: "[data-block='field']", thing: "[data-slot='control'] > *", line: "[data-slot='label'] > *", frame: "[data-slot='control']" },
  name: { root: "[data-block='group']", thing: "[data-slot='value'] > [data-block='text'] > *", line: "[data-slot='label'] > *", frame: '[data-in]' },
  fields: { root: "[data-block='group']", thing: "[data-block='field'] ~ *", line: "[data-slot='control'] > *", frame: '[data-in]' },
  end: { root: "[data-look='field']", thing: "[data-slot='cellsEnd'] > *", line: "[data-block='cell']", frame: "[data-block='cell']" },
  words: { root: '[data-press]', thing: "[data-slot='label'] > *", line: "[data-block='cell']", frame: "[data-block='cell']" },
  head: { root: SURFACE, thing: "[data-slot='close'] > *", line: "[data-slot='title'] > *", frame: SURFACE },
  actions: { root: SURFACE, thing: '[data-below] > :first-child + *', line: '[data-below] > :first-child', frame: SURFACE },
  alert: { root: SURFACE, thing: "[data-slot='actions'] > :first-child + *", line: "[data-slot='actions'] > :first-child", frame: SURFACE },
}
const FARTHEST = 0.5

export async function holdsControl(page: Page, slot: SlotName): Promise<boolean> {
  const { root, thing } = PLACES[slot]
  return page.locator(`[data-in] ${root}`).first().locator(thing).first().evaluate((one) => {
    const CONTROL = "a, button, input, [role='button'], [role='slider']"
    return one.matches(CONTROL) || one.querySelector(CONTROL) !== null
  })
}

export async function readStands(page: Page, slot: SlotName): Promise<Stand[]> {
  return page.locator(`[data-in='${slot}']`).evaluateAll(measureStands, PLACES[slot])
}

export function judgeStand(stand: Stand, slot: SlotName, where: string): Finding[] {
  const { name, isWide, isColumn, isTall, endsWithWords, away, step, side, start, end, top, bottom } = stand
  const what = `${name} in ${slot}`
  const least = Math.min(start, end, top, bottom)
  const wanted = slot === 'aside' ? 0 : endsWithWords ? side : top
  const stands = slot === 'aside' && isColumn ? start : end
  const isUnder = (slot === 'alert' && isWide) || (slot === 'name' && isTall)
  return [
    ...(Math.abs(step) <= CLOSE || isUnder ? [] : [{ what: `${what} moves a control off the line of its row`, where: `by ${round(step)}px ${where}` }]),
    ...(Math.abs(away) <= FARTHEST + CLOSE || isUnder ? [] : [{ what: `${what} does not stand on the line of what is beside it`, where: `${round(away)}px away ${where}` }]),
    ...(least >= -CLOSE ? [] : [{ what: `${what} reaches out of its place`, where: `by ${round(-least)}px ${where}` }]),
    ...((slot === 'aside' || (slot === 'end' && !isWide && !isColumn)) && Math.abs(stands - wanted) > FARTHEST
      ? [{ what: `${what} does not stand at the right distance from the end`, where: `${round(stands)}px instead of ${round(wanted)}px ${where}` }]
      : []),
  ]
}

function measureStands(mains: readonly Element[], { root, thing, line, frame }: Place): Stand[] {
  const bodyOf = (one: Element): Element => {
    if (one.matches("[data-block='text']:has(> input)")) return one.querySelector('input') ?? one
    if (one.matches("[data-block='field']")) return one.querySelector(":scope > [data-slot='control']") ?? one
    if (one.matches("[data-axis='column']")) return bodyOf(one.firstElementChild ?? one)
    return one.matches("[data-block='box']") ? (one.firstElementChild ?? one) : one
  }
  const middleOf = ({ top, bottom }: DOMRect): number => (top + bottom) / 2
  return mains.flatMap((main) => {
    const roots = [...main.querySelectorAll(`:scope ${root}`)].filter((one) => !main.contains(one.parentElement?.closest(root) ?? null))
    return roots.flatMap((one) => {
      const [stood, beside, around] = [one.querySelector(thing), one.querySelector(line), one.matches(frame) ? one : (one.querySelector(frame) ?? one.closest(frame))]
      if (!stood || !beside || !around) return []
      const [body, box] = [bodyOf(stood).getBoundingClientRect(), around.getBoundingClientRect()]
      const neighbour = beside.matches("[data-block='text']") ? document.createRange() : undefined
      neighbour?.selectNodeContents(beside)
      const letters = one.querySelector('input')?.getBoundingClientRect()
      const controls = [...one.querySelectorAll(":scope > [data-block='field'] > [data-slot='control']")].map((control) => control.getBoundingClientRect().top)
      return [
        {
          name: main.getAttribute('data-demo') ?? '',
          isWide: stood.matches("[data-look='field'], [data-block='field'], [data-typed]"),
          isColumn: stood.matches("[data-axis='column']"),
          isTall: stood.matches("[data-axis='column'], [data-block='field']"),
          endsWithWords: stood.matches("[data-block='text'], [data-look='bare'], [data-axis='column']"),
          away: middleOf(body) - middleOf((neighbour ?? bodyOf(beside)).getBoundingClientRect()),
          step: (controls.at(-1) ?? 0) - (controls[0] ?? 0),
          side: letters ? letters.left - box.left : 0,
          start: body.left - box.left,
          end: box.right - body.right,
          top: body.top - box.top,
          bottom: box.bottom - body.bottom,
        },
      ]
    })
  })
}
