import { findCutText } from './find-cut-text'

export const TIP_SIDES = ['top', 'right', 'bottom', 'left'] as const

export type TipSide = (typeof TIP_SIDES)[number]

export type Tip = {
  readonly anchor: HTMLElement
  readonly label: string
  readonly side: TipSide
  readonly shortcut?: string | undefined
}

export type TipMarks = {
  readonly 'data-tip': string
  readonly 'data-tip-side': TipSide | undefined
  readonly 'data-tip-shortcut': string | undefined
}

const NAMED = '[data-tip], [data-square][aria-label]'
const WITH_OPEN_POPUP = "[aria-haspopup][aria-expanded='true']"
const CONTROL = "[data-block='box'], [data-block='row']"
const WORDS_OF_SIGN = 'label'

export function findTip(target: EventTarget | null): Tip | undefined {
  if (!(target instanceof Element)) return undefined
  const named = findNamed(target)
  const cut = findCutText(target)
  if (cut && !(named && cut.element.contains(named))) return { anchor: cut.element.closest<HTMLElement>(CONTROL) ?? cut.element, label: cut.text, side: 'top' }
  return named instanceof HTMLElement && !named.matches(WITH_OPEN_POPUP) ? readTip(named) : undefined
}

function findNamed(target: Element): Element | null | undefined {
  const near = target.closest(`${NAMED}, ${WORDS_OF_SIGN}`)
  return near?.matches(NAMED) ? near : (near?.querySelector(NAMED) ?? near?.closest(NAMED))
}

function readTip(anchor: HTMLElement): Tip | undefined {
  const label = anchor.dataset['tip'] ?? anchor.getAttribute('aria-label') ?? ''
  const side = TIP_SIDES.find((one) => one === anchor.dataset['tipSide']) ?? 'bottom'
  return label === '' ? undefined : { anchor, label, side, shortcut: anchor.dataset['tipShortcut'] }
}
