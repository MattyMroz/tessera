'use client'

import { Button } from '@mattymroz/tessera/button'
import { mangashift } from '@mattymroz/tessera/theme/mangashift'
import { THEME_CONFIG, type NamedAccent } from '@mattymroz/tessera/theme/theme'
import { useTheme } from '@mattymroz/tessera/theme/use-theme'
import { useSyncExternalStore } from 'react'
import { usePageMode, type Mode } from './color-scope'
import type { PillarOverrides } from './paint'

// ── Types ─────────────────────────────────────────────────────────────────────

export type Trial = {
  readonly name: string
  readonly mode?: Mode | undefined
  readonly accent?: NamedAccent | undefined
  readonly values: PillarOverrides
  readonly inner?: PillarOverrides | undefined
}

// ── Page ──────────────────────────────────────────────────────────────────────

const GRAY = 'contrast'
const listeners = new Set<() => void>()
const page: { trial?: Trial | undefined; lent?: true | undefined } = {}

function repaint({ style }: HTMLElement, before: PillarOverrides = {}, after: PillarOverrides = {}): void {
  for (const name of Object.keys(before)) style.removeProperty(name)
  for (const [name, value] of Object.entries(after)) style.setProperty(name, String(value))
}

function lend(accent: NamedAccent | undefined): void {
  const { documentElement: root } = document
  if (page.lent) root.setAttribute('data-accent', GRAY)
  page.lent = undefined
  if (accent === undefined || root.getAttribute('data-accent') !== GRAY) return
  root.setAttribute('data-accent', accent)
  page.lent = true
}

function show(next: Trial | undefined): void {
  repaint(document.documentElement, page.trial?.values, next?.values)
  repaint(document.body, page.trial?.inner, next?.inner)
  lend(next?.accent)
  page.trial = next
  for (const listener of listeners) listener()
}

function followTheme(): void {
  if (!page.trial) return
  const { mode, accent } = page.trial
  if (mode !== undefined && document.documentElement.getAttribute('data-mode') !== mode) return show(undefined)
  page.lent = undefined
  lend(accent)
}

function subscribe(listener: () => void): () => void {
  if (listeners.size === 0) window.addEventListener(THEME_CONFIG.changeEvent, followTheme)
  listeners.add(listener)
  return () => listeners.delete(listener)
}

// ── Button ────────────────────────────────────────────────────────────────────

export function TryOnSite({ name, mode, accent, values, inner }: Trial) {
  const shown = useSyncExternalStore(subscribe, () => page.trial?.name, () => undefined)
  const pageMode = usePageMode()
  const { setChoice } = useTheme(mangashift)
  const asItIs = Object.keys(values).length === 0
  const on = (mode === undefined || mode === pageMode) && (shown === undefined ? asItIs : shown === name)

  const toggle = () => {
    if (mode !== undefined && mode !== pageMode) setChoice('mode', mode)
    show(asItIs || on ? undefined : { name, mode, accent, values, inner })
  }

  return (
    <Button size="sm" hug variant="soft" aria-pressed={on} onClick={toggle}>
      Show on the whole site
    </Button>
  )
}
