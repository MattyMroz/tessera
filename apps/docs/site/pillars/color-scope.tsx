'use client'

import { mangashift } from '@mattymroz/tessera/theme/mangashift'
import { THEME_CONFIG, type Choices } from '@mattymroz/tessera/theme/theme'
import { useTheme } from '@mattymroz/tessera/theme/use-theme'
import { useSyncExternalStore, type ComponentProps, type CSSProperties } from 'react'
import type { PillarOverrides } from './paint'

// ── Types ─────────────────────────────────────────────────────────────────────

export type Mode = Exclude<Choices['mode'], 'system'>

export type ColorScopeProps = Omit<ComponentProps<'div'>, 'style'> & {
  readonly mode?: Mode | undefined
  readonly accent?: Choices['accent'] | undefined
  readonly values?: PillarOverrides | undefined
}

// ── Page ──────────────────────────────────────────────────────────────────────

function watchTheme(listener: () => void): () => void {
  window.addEventListener(THEME_CONFIG.changeEvent, listener)
  return () => window.removeEventListener(THEME_CONFIG.changeEvent, listener)
}

function shownMode(): Mode {
  return document.documentElement.getAttribute('data-mode') === 'dark' ? 'dark' : 'light'
}

export function usePageMode(): Mode {
  return useSyncExternalStore(watchTheme, shownMode, () => 'light')
}

// ── Scope ─────────────────────────────────────────────────────────────────────

const NO_TRIAL: PillarOverrides = {
  '--_draft-pill-label': 'initial',
  '--_draft-fill': 'initial',
  '--_draft-button': 'initial',
  '--_draft-button-label': 'initial',
  '--_draft-button-glow': 'initial',
}

export function AccentScope({ accent, ...div }: Omit<ColorScopeProps, 'mode' | 'values'>) {
  return <ColorScope {...div} accent={accent} />
}

function isNamed(accent: Choices['accent']): boolean {
  return THEME_CONFIG.axes.accent.some((name) => name === accent)
}

export function ColorScope({ mode, accent, values, ...div }: ColorScopeProps) {
  const { choices } = useTheme(mangashift)
  const ownColor = accent !== undefined && !isNamed(accent)
  const chosen = accent ?? (mode === undefined ? undefined : choices.accent)
  const style = { ...(mode !== undefined && { colorScheme: mode }), ...NO_TRIAL, ...(ownColor && { [THEME_CONFIG.accentInput]: accent }), ...values }
  return (
    <div
      {...div}
      data-mode={mode}
      data-accent={chosen === undefined || isNamed(chosen) ? chosen : THEME_CONFIG.customAccent}
      data-neutral={choices.neutral}
      style={style as CSSProperties}
    />
  )
}
