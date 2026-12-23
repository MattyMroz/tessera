'use client'

import { useSyncExternalStore } from 'react'
import { THEME, type Choices } from './choices'
import { readSaved } from './start-theme'

const NOTHING_CHOSEN: Choices = {}

let saved: Choices | undefined

function readChoices(): Choices {
  saved ??= readSaved(THEME.storageKey)
  return saved
}

function followChoices(notify: () => void): () => void {
  const reread = (): void => {
    saved = undefined
    notify()
  }
  addEventListener('storage', reread)
  addEventListener(THEME.changeEvent, notify)
  return () => {
    removeEventListener('storage', reread)
    removeEventListener(THEME.changeEvent, notify)
  }
}

export function saveChoices(change: Choices): void {
  saved = { ...readChoices(), ...change }
  try {
    localStorage.setItem(THEME.storageKey, JSON.stringify(saved))
  } finally {
    dispatchEvent(new CustomEvent(THEME.changeEvent, { detail: saved }))
  }
}

export function useTheme(): readonly [Choices, (change: Choices) => void] {
  const choices = useSyncExternalStore(followChoices, readChoices, () => NOTHING_CHOSEN)
  return [choices, saveChoices]
}
