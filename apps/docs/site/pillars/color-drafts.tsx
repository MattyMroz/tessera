import './color-drafts.css'
import type { PillarOverrides } from './paint'

// ── Types ─────────────────────────────────────────────────────────────────────

export type Draft = { readonly values: PillarOverrides; readonly inner?: PillarOverrides }

type Planes = { readonly page: string; readonly stage: string; readonly card: string }

// ── Ladders ───────────────────────────────────────────────────────────────────

function ladder({ page, stage, card }: Planes, rest: PillarOverrides = {}): Draft {
  return {
    values: {
      '--ts-color-background': page,
      '--ts-color-secondary-background': stage,
      '--ts-color-raised-background': card,
      '--ts-color-inverse-label': page,
      '--ts-color-tooltip-label': page,
      ...rest,
    },
  }
}

export const NOW: Draft = { values: {} }

export const LIGHT = {
  former: ladder({ page: '#fdfdfe', stage: '#f9f9fb', card: '#ffffff' }, { '--ts-depth-base-bg': '#fdfdfe', '--ts-color-secondary-label': '#64646d', '--ts-color-hint-label': '#64646d' }),
  firm: { values: { '--ts-depth-sunken-bg': '#e7e7ea', '--ts-state-rest': 0.06, '--ts-state-hover': 0.1, '--ts-state-press': 0.14 } },
  islands: ladder({ page: '#f7f7f9', stage: '#ffffff', card: '#f7f7f9' }, { '--ts-depth-base-shadow': 'none', '--ts-depth-raised-shadow': 'none' }),
} as const satisfies Record<string, Draft>

const FORMER_PILL: PillarOverrides = { '--ts-state-selected-pill': 'var(--ts-depth-raised-bg)' }

export const DARK = {
  former: ladder(
    { page: '#080808', stage: '#0d0d0d', card: '#282828' },
    {
      '--ts-depth-base-bg': '#131313',
      '--ts-depth-sunken-bg': '#121212',
      '--ts-depth-overlay-bg': '#333333',
      '--ts-depth-modal-bg': '#333333',
      '--ts-color-separator': 'rgb(139 139 139 / 0.24)',
      '--ts-color-opaque-separator': '#2d2d2d',
      '--ts-color-control-border': 'rgb(139 139 139 / 0.74)',
      '--ts-color-secondary-label': '#b9b9b9',
      '--ts-state-indicator-track': 0.025,
      ...FORMER_PILL,
    },
  ),
  charcoal: ladder({ page: '#121212', stage: '#171717', card: '#212121' }, { '--ts-color-opaque-separator': '#343434' }),
  graphite: ladder(
    { page: '#1e1e1e', stage: '#242424', card: '#303030' },
    { '--ts-color-opaque-separator': '#3e3e3e', '--ts-color-control-border': 'rgb(158 158 158 / 0.84)', '--ts-color-secondary-label': '#c4c4c4' },
  ),
} as const satisfies Record<string, Draft>

// ── Chosen pills ──────────────────────────────────────────────────────────────

export const PILLS = {
  former: { values: FORMER_PILL },
  white: {
    values: {
      '--ts-state-selected-pill': 'var(--ts-color-label)',
      '--_draft-pill-label': 'var(--ts-color-background)',
      '--_draft-fill': 'color-mix(in srgb, var(--ts-state-ink) 16%, var(--ts-color-background))',
    },
  },
} as const satisfies Record<string, Draft>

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
