'use client'

import { LEAVES_LOOKS, type LeavesLayout, type LeavesLook } from '@mattymroz/tessera/leaves'
import { useSyncExternalStore } from 'react'
import { repaired, START } from './layouts'

// ── Types ─────────────────────────────────────────────────────────────────────

type Saved = { readonly layout: LeavesLayout; readonly look: LeavesLook; readonly mine: LeavesLayout | null }

const KEY = 'tessera-leaves'
const FIRST: Saved = { layout: START, look: 'islands', mine: null }

// ── Store ─────────────────────────────────────────────────────────────────────

const listeners = new Set<() => void>()
let saved: Saved | undefined

function parsed(): unknown {
  try {
    return JSON.parse(window.localStorage.getItem(KEY) ?? 'null')
  } catch {
    return null
  }
}

function read(): Saved {
  const found = parsed()
  const { layout, look, mine } = typeof found === 'object' && found !== null ? (found as Partial<Record<keyof Saved, unknown>>) : {}
  return { layout: repaired(layout), look: LEAVES_LOOKS.find((known) => known === look) ?? FIRST.look, mine: mine ? repaired(mine) : null }
}

function now(): Saved {
  saved ??= read()
  return saved
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function keep(part: Partial<Saved>): void {
  saved = { ...now(), ...part }
  try {
    window.localStorage.setItem(KEY, JSON.stringify(saved))
  } finally {
    listeners.forEach((listener) => listener())
  }
}

export function useSaved(): Saved {
  return useSyncExternalStore(subscribe, now, () => FIRST)
}
