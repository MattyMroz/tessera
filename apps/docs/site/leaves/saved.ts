'use client'

import { LEAVES_LOOKS, repairLayout, type LeavesLayout, type LeavesLook } from '@mattymroz/tessera/leaves'
import { useSyncExternalStore } from 'react'
import { LAYOUTS } from './layouts'
import { PANES } from './panes'

// ── Types ─────────────────────────────────────────────────────────────────────

type Saved = { readonly layout: LeavesLayout; readonly look: LeavesLook }

const KEY = 'tessera-leaves'
const START: Saved = { layout: LAYOUTS.design, look: 'islands' }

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
  const { layout, look } = typeof found === 'object' && found !== null ? (found as { readonly layout?: unknown; readonly look?: unknown }) : {}
  return { layout: repairLayout(layout, START.layout, Object.keys(PANES)), look: LEAVES_LOOKS.find((known) => known === look) ?? START.look }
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
  return useSyncExternalStore(subscribe, now, () => START)
}
