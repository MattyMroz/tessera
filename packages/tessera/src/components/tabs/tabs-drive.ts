import { markCutEnds } from '../../behavior/cut-ends'
import { scrollBehavior, turnWheelSideways } from '../../behavior/sideways-wheel'
import { heirOf, wayInto } from './tab-order'

// ── Constants ─────────────────────────────────────────────────────────────────

export const TAB = '[role="tab"]'
export const CLOSE_KEY = 'Delete'

const CROSS = "[data-slot='close']"
const MIDDLE_BUTTON = 1

// ── Types ─────────────────────────────────────────────────────────────────────

export type Closers = Map<string, () => void>

export type TabListDrive = {
  readonly settle: (chosen: string, choose: (value: string) => void) => HTMLElement | undefined
  readonly disconnect: () => void
}

// ── Driver ────────────────────────────────────────────────────────────────────

function valueOf({ dataset }: HTMLElement): string {
  return dataset.tab ?? ''
}

export function driveTabList(list: HTMLElement, closers: Closers): TabListDrive {
  const listeners = new AbortController()
  const { signal } = listeners
  const forgetEnds = markCutEnds(list, TAB)
  let order: readonly string[] = []
  let lost: string | undefined
  let shown: HTMLElement | undefined
  let repeat = (): void => undefined

  const show = (behavior: ScrollBehavior): void => {
    if (!shown?.isConnected) return
    const view = list.getBoundingClientRect()
    const tab = shown.getBoundingClientRect()
    const { direction, scrollPaddingLeft } = getComputedStyle(list)
    const to = list.scrollLeft + wayInto(tab.left - view.left, tab.right - view.left, view.width, Number.parseFloat(scrollPaddingLeft) || 0)
    list.scrollTo({ left: direction === 'rtl' ? Math.min(0, to) : to, behavior })
  }

  const settle: TabListDrive['settle'] = (chosen, choose) => {
    repeat = () => settle(chosen, choose)
    const tabs = [...list.querySelectorAll<HTMLElement>(TAB)]
    const find = (value: string | undefined): HTMLElement | undefined => tabs.find((tab) => valueOf(tab) === value)
    const open = tabs.filter(({ ariaDisabled }) => ariaDisabled !== 'true').map(valueOf)
    const heir = (gone: string | undefined): string | undefined => (find(gone) ? undefined : heirOf(order, open, gone))
    const next = heir(chosen)
    const focused = heir(lost)
    const current = find(chosen)
    order = tabs.map(valueOf)
    if (focused !== undefined) {
      if (!list.parentElement?.contains(document.activeElement)) find(focused)?.focus()
      lost = undefined
    }
    if (next !== undefined) choose(next)
    if (current !== shown) {
      const behavior = shown ? scrollBehavior(list) : 'instant'
      shown = current
      show(behavior)
    }
    return current
  }

  const close = (event: Event): void => {
    const target = event.target instanceof Element ? event.target : null
    const tab = target?.closest<HTMLElement>(TAB)
    const value = tab?.dataset.tab
    const wanted =
      event instanceof KeyboardEvent ? event.key === CLOSE_KEY : event instanceof MouseEvent && (event.button === MIDDLE_BUTTON || target?.closest(CROSS))
    if (value === undefined || !wanted || tab?.ariaKeyShortcuts !== CLOSE_KEY) return
    event.preventDefault()
    if (event.type === 'mousedown') return
    event.stopPropagation()
    if (tab === document.activeElement) lost = value
    closers.get(value)?.()
  }

  for (const type of ['mousedown', 'click', 'auxclick', 'keydown']) list.addEventListener(type, close, { signal, capture: true })
  turnWheelSideways(list, signal)
  const resizes = new ResizeObserver(() => show('instant'))
  const arrivals = new MutationObserver(() => repeat())
  resizes.observe(list)
  arrivals.observe(list, { childList: true })

  return {
    settle,
    disconnect: () => {
      listeners.abort()
      forgetEnds()
      resizes.disconnect()
      arrivals.disconnect()
    },
  }
}
