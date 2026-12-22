import './color-drafts.css'
import type { PillarOverrides } from './paint'

// ── Types ─────────────────────────────────────────────────────────────────────

export type Draft = { readonly values: PillarOverrides; readonly inner?: PillarOverrides }

type Planes = {
  readonly page: string
  readonly stage: string
  readonly island: string
  readonly card: string
  readonly track: string
  readonly window: string
}

// ── Chosen pills ──────────────────────────────────────────────────────────────

const LIKE_A_CHOSEN_ROW = 'color-mix(in srgb, var(--ts-state-ink) 16%, var(--ts-depth-sunken-bg))'

const LIGHTER_PILL: PillarOverrides = { '--_draft-pill': LIKE_A_CHOSEN_ROW, '--_draft-fill': LIKE_A_CHOSEN_ROW }

export const PILLS = {
  lighter: { values: LIGHTER_PILL },
  white: { values: { ...LIGHTER_PILL, '--_draft-pill': 'var(--ts-color-label)', '--_draft-pill-label': 'var(--ts-color-background)' } },
} as const satisfies Record<string, Draft>

// ── Ladders ───────────────────────────────────────────────────────────────────

function ladder({ page, stage, island, card, track, window }: Planes, rest: PillarOverrides = {}): Draft {
  return {
    values: {
      '--ts-color-background': page,
      '--ts-color-secondary-background': stage,
      '--ts-color-inverse-label': page,
      '--ts-color-tooltip-label': page,
      '--ts-depth-base-bg': island,
      '--ts-depth-raised-bg': card,
      '--ts-depth-sunken-bg': track,
      '--ts-depth-overlay-bg': window,
      '--ts-depth-modal-bg': window,
      ...rest,
    },
  }
}

export const NOW: Draft = { values: {} }

export const LIGHT = {
  milk: ladder({ page: '#fafafb', stage: '#f6f6f8', island: '#ffffff', card: '#ffffff', track: '#ebebed', window: '#ffffff' }),
  firm: ladder(
    { page: '#fafafb', stage: '#f6f6f8', island: '#ffffff', card: '#ffffff', track: '#e7e7ea', window: '#ffffff' },
    { '--ts-state-rest': 0.06, '--ts-state-hover': 0.1, '--ts-state-press': 0.14 },
  ),
  islands: ladder(
    { page: '#f7f7f9', stage: '#ffffff', island: '#f7f7f9', card: '#f7f7f9', track: '#e8e8eb', window: '#f7f7f9' },
    { '--ts-depth-base-shadow': 'none', '--ts-depth-raised-shadow': 'none' },
  ),
} as const

export const DARK = {
  charcoal: ladder(
    { page: '#121212', stage: '#161616', island: '#191919', card: '#1f1f1f', track: '#0c0c0c', window: '#272727' },
    { '--ts-color-opaque-separator': '#2e2e2e', ...LIGHTER_PILL },
  ),
  editor: ladder(
    { page: '#181818', stage: '#1f1f1f', island: '#1f1f1f', card: '#262626', track: '#121212', window: '#2d2d2d' },
    { '--ts-color-separator': 'rgb(139 139 139 / 0.16)', '--ts-color-opaque-separator': '#333333', '--ts-color-control-border': 'rgb(139 139 139 / 0.84)', ...LIGHTER_PILL },
  ),
  graphite: ladder(
    { page: '#1c1c1c', stage: '#202020', island: '#242424', card: '#2b2b2b', track: '#141414', window: '#343434' },
    { '--ts-color-opaque-separator': '#383838', '--ts-color-control-border': 'rgb(158 158 158 / 0.84)', '--ts-color-secondary-label': '#bfbfbf', ...LIGHTER_PILL },
  ),
} as const

// ── Accent use ────────────────────────────────────────────────────────────────

export const ACCENT_USES = {
  choices: {
    values: {
      '--_draft-button': 'var(--ts-color-inverse-background)',
      '--_draft-button-label': 'var(--ts-color-inverse-label)',
      '--_draft-button-glow': '0 0 transparent',
    },
  },
  button: {
    values: { '--_own-tint': 'var(--ts-color-tint)', '--_own-label': 'var(--ts-color-on-tint)', '--_own-glow': 'var(--ts-depth-glow)' },
    inner: {
      '--_draft-button': 'var(--_own-tint)',
      '--_draft-button-label': 'var(--_own-label)',
      '--_draft-button-glow': 'var(--_own-glow)',
      '--ts-color-tint': 'var(--ts-color-inverse-background)',
      '--ts-color-on-tint': 'var(--ts-color-inverse-label)',
      '--ts-color-thumb-on': 'var(--ts-color-inverse-label)',
      '--ts-depth-glow': '0 0 transparent',
      '--ts-state-selected-fill': 'var(--_ts-state-contrast-active)',
      '--ts-state-selected-fill-color': 'var(--ts-state-ink)',
    },
  },
  soft: {
    values: {
      '--_draft-button': 'color-mix(in oklab, var(--ts-color-tint) 16%, var(--ts-depth-raised-bg))',
      '--_draft-button-label': 'var(--ts-color-tint)',
      '--_draft-button-glow': '0 0 transparent',
    },
  },
} as const satisfies Record<string, Draft>
