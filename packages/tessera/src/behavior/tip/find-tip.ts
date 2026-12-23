import { findCutText, type CutText } from './find-cut-text'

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

const NAMED = '[data-tip], [data-tip-shortcut], [data-square][aria-label]'
const WITH_OPEN_POPUP = "[aria-haspopup][aria-expanded='true']"
const CONTROL = "[data-block='box'], [data-block='row']"

export function findTip(target: EventTarget | null): Tip | undefined {
  if (!(target instanceof Element)) return undefined
  const named = target.closest(NAMED)
  const cut = findCutText(target)
  if (cut && !(named && cut.element.contains(named))) return tellCut(cut)
  return named instanceof HTMLElement && !named.matches(WITH_OPEN_POPUP) ? readTip(named) : undefined
}

function tellCut({ element, text }: CutText): Tip {
  const anchor = element.closest<HTMLElement>(CONTROL) ?? element
  return { anchor, label: text, side: 'top', shortcut: anchor.dataset['tipShortcut'] }
}

function readTip(anchor: HTMLElement): Tip | undefined {
  const { tip, tipSide, tipShortcut } = anchor.dataset
  const label = tip ?? anchor.getAttribute('aria-label') ?? (tipShortcut === undefined ? '' : anchor.innerText.trim())
  const side = TIP_SIDES.find((one) => one === tipSide) ?? 'bottom'
  return label === '' ? undefined : { anchor, label, side, shortcut: tipShortcut }
}
