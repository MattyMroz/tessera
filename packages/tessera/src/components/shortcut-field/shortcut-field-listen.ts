'use client'

import { useEffect, useLayoutEffect, useRef, useSyncExternalStore } from 'react'
import { isShortcut, worksWhileTyping } from './shortcut-field-keys'

// ── Constants ─────────────────────────────────────────────────────────────────

const APPLE = /mac|iphone|ipad/i
const ALT_GRAPH = 'AltGraph'
const PLAIN_LETTER = /^[a-z\d]$/i
const TEXT_FIELD = "textarea, select, input:not([type='button'], [type='checkbox'], [type='color'], [type='file'], [type='radio'], [type='range'], [type='reset'], [type='submit'])"

// ── Platform ──────────────────────────────────────────────────────────────────

function never(): () => void {
  return () => undefined
}

function readApple(): boolean {
  return APPLE.test(navigator.platform)
}

export function useApple(): boolean {
  return useSyncExternalStore(never, readApple, () => false)
}

// ── Listening ─────────────────────────────────────────────────────────────────

function isTextField(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && (target.isContentEditable || target.matches(TEXT_FIELD))
}

function writesLetter(event: KeyboardEvent): boolean {
  return event.getModifierState(ALT_GRAPH) && event.key.length === 1 && !PLAIN_LETTER.test(event.key)
}

export function useShortcut(shortcut: string | undefined, onPress: () => void): void {
  const latest = useRef(onPress)

  useLayoutEffect(() => {
    latest.current = onPress
  })

  useEffect(() => {
    if (!shortcut) return
    const apple = readApple()
    const hear = (event: KeyboardEvent): void => {
      if (event.defaultPrevented || event.repeat || event.isComposing || writesLetter(event)) return
      if (isTextField(event.target) && !worksWhileTyping(event)) return
      if (!isShortcut(event, shortcut, apple)) return
      event.preventDefault()
      latest.current()
    }
    document.addEventListener('keydown', hear)
    return () => document.removeEventListener('keydown', hear)
  }, [shortcut])
}
