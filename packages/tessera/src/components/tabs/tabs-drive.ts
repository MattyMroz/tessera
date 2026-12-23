import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react'
import { findHeir } from '../../behavior/focus-after-removal'
import { turnWheelSideways } from '../../behavior/sideways-wheel'

type Choice = {
  readonly ids: readonly string[]
  readonly usable: readonly string[]
  readonly chosen: string | undefined
  readonly choose: (id: string) => void
}

const SCROLLER = "[data-part='tiles']"
const CHOSEN = "[role='tab'][aria-selected='true']"

export function useHeirOfClosed({ ids, usable, chosen, choose }: Choice): void {
  const before = useRef(ids)
  useLayoutEffect(() => {
    const heir = chosen === undefined || ids.includes(chosen) ? undefined : findHeir(before.current, usable, chosen)
    before.current = ids
    if (heir !== undefined) choose(heir)
  })
}

export function useStrip(chosen: string | undefined): RefObject<HTMLDivElement | null> {
  const strip = useRef<HTMLDivElement>(null)
  const held = useRef<Element>(undefined)

  useEffect(() => {
    const scroller = strip.current?.querySelector<HTMLElement>(SCROLLER)
    return scroller ? turnWheelSideways(scroller) : undefined
  }, [])
  useEffect(() => (strip.current?.parentElement ? followFocus(strip.current.parentElement, held) : undefined), [])
  useLayoutEffect(() => {
    if (!held.current || held.current.isConnected) return
    held.current = undefined
    passFocusOn(strip.current)
  }, [chosen])
  return strip
}

function followFocus(root: HTMLElement, held: RefObject<Element | undefined>): () => void {
  const listening = new AbortController()
  const forgetIfLeft = (): void => {
    if (held.current?.isConnected && !root.contains(root.ownerDocument.activeElement)) held.current = undefined
  }
  root.addEventListener('focusin', ({ target }) => (held.current = target instanceof Element ? target : undefined), { signal: listening.signal })
  root.addEventListener('focusout', () => queueMicrotask(forgetIfLeft), { signal: listening.signal })
  return () => listening.abort()
}

function passFocusOn(strip: HTMLElement | null): void {
  const focused = strip?.ownerDocument.activeElement
  if (!strip || (focused && !focused.contains(strip))) return
  strip.querySelector<HTMLElement>(CHOSEN)?.focus()
}
