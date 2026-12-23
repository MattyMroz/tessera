import { listThings } from '../things'

export const FOLLOWED = ['lit', 'chosen'] as const

export type Followed = (typeof FOLLOWED)[number]

export type Look<Thing> = { readonly marked: Thing | undefined; readonly open: Thing | undefined }

export type Step = 'stay' | 'appear' | 'fly' | 'leave'

export const LIT = 'data-lit'
export const HIGHLIGHTED = '[data-highlighted]'

export const STATES: Readonly<Record<Followed, readonly string[]>> = {
  lit: [LIT, 'data-highlighted', 'aria-expanded', 'data-open', 'data-flown'],
  chosen: ['aria-pressed', 'aria-checked', 'aria-selected', 'aria-current', 'data-chosen'],
}

const TICKED = "[aria-pressed='true'], [aria-pressed='mixed'], [aria-checked='true'], [aria-checked='mixed'], [aria-selected='true']"
const CHOSEN = `:is(${TICKED}, [aria-current]:not([aria-current='false']), [data-chosen])`
const OPEN = ":is([aria-haspopup][aria-expanded='true'], [data-open])"
const REACHED_BY_CHOICE = "[data-flown~='chosen']"

export function readLook(host: Element, followed: Followed): Look<Element> {
  if (followed === 'chosen') return { marked: takeOnly(listThings(host, CHOSEN)), open: undefined }
  const highlighted = listThings(host, HIGHLIGHTED)
  const marked = takeOnly(highlighted.length > 0 ? highlighted : listThings(host, `[${LIT}]`))
  return { marked: marked?.matches(REACHED_BY_CHOICE) ? undefined : marked, open: takeOnly(listThings(host, OPEN)) }
}

export function placeOf<Thing>({ marked, open }: Look<Thing>): Thing | undefined {
  return marked ?? open
}

export function chooseStep<Thing>(before: Look<Thing>, now: Look<Thing>): Step {
  const from = placeOf(before)
  const to = placeOf(now)
  const fallsBackToOpen = now.marked === undefined && now.open === before.open
  const originStaysOpen = before.marked === undefined && now.open === from
  if (from === to) return 'stay'
  if (to === undefined || fallsBackToOpen) return 'leave'
  return from === undefined || originStaysOpen ? 'appear' : 'fly'
}

function takeOnly<Thing>([first, ...others]: readonly Thing[]): Thing | undefined {
  return others.length === 0 ? first : undefined
}
