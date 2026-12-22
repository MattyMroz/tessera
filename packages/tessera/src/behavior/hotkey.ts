'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'

// ── Types ─────────────────────────────────────────────────────────────────────

export type HotkeyPress = Pick<KeyboardEvent, 'key' | 'code' | 'ctrlKey' | 'metaKey' | 'altKey' | 'shiftKey' | 'repeat' | 'isComposing'>

// ── Keys ──────────────────────────────────────────────────────────────────────

const APPLE = /mac|iphone|ipad/i

export function isHotkey(event: HotkeyPress, hotkey: string, apple: boolean): boolean {
  if (event.repeat || event.isComposing) return false
  const parts = hotkey.toLowerCase().split('+')
  const key = parts.at(-1) ?? ''
  const wants = (name: string): boolean => parts.slice(0, -1).includes(name)
  const mod = wants('mod')
  return (
    (event.key.toLowerCase() === key || event.code === `Key${key.toUpperCase()}`) &&
    event.ctrlKey === (wants('ctrl') || (mod && !apple)) &&
    event.metaKey === (wants('meta') || (mod && apple)) &&
    event.altKey === wants('alt') &&
    event.shiftKey === wants('shift')
  )
}

export function useHotkey(hotkey: string | undefined, onPress: () => void): void {
  const latest = useRef(onPress)

  useLayoutEffect(() => {
    latest.current = onPress
  })

  useEffect(() => {
    if (hotkey === undefined) return
    const apple = APPLE.test(navigator.platform)
    const press = (event: KeyboardEvent): void => {
      if (event.defaultPrevented || !isHotkey(event, hotkey, apple)) return
      event.preventDefault()
      latest.current()
    }
    document.addEventListener('keydown', press)
    return () => document.removeEventListener('keydown', press)
  }, [hotkey])
}
