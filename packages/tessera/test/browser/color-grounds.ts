import type { Page } from '@playwright/test'
import { layOver } from './contrast'
import type { MODES } from './open'
import { toColor, type Color } from './pillar-values'

export type Theme = { readonly mode: (typeof MODES)[number]; readonly accent: string; readonly own?: string }

export type Palette = {
  readonly level: (typeof LEVELS)[number]
  readonly read: (paint: string, isOnFill?: boolean) => Color
}

type Question = { readonly theme: Theme; readonly levels: typeof LEVELS; readonly paints: readonly string[]; readonly ownAccent: string }

const LEVELS = ['page', 'canvas', 'card', 'popup', 'window', 'ink'] as const
const GROUND = 'own-ground'
const OWN_ACCENT = '--ts-axis-accent'
const PAINTS = [
  GROUND,
  ...['ink', 'quiet', 'danger', 'accent', 'on-accent', 'mark-edge'].map((name) => `color-${name}`),
  ...['1', '2', '3', 'danger-1', 'danger-2', 'danger-3', 'full-hover-solid', 'full-press-solid'].map((name) => `state-${name}`),
  ...['tile', 'raised'].map((name) => `depth-${name}`),
  ...['ring', 'edge'].map((name) => `focus-${name}-color`),
]

export async function readPalettes(page: Page, theme: Theme): Promise<Palette[]> {
  const texts = await page.evaluate(computePaints, { theme, levels: LEVELS, paints: PAINTS, ownAccent: OWN_ACCENT })
  return LEVELS.map((level, index) => {
    const read = (paint: string, isOnFill = false): Color => {
      const text = texts[index]?.[isOnFill ? 'fill' : 'open'][PAINTS.indexOf(paint)]
      if (text === undefined) throw new Error(`nobody asked the browser for ${paint}`)
      return toColor(text)
    }
    return { level, read }
  })
}

export function layDown({ read }: Palette, layers: readonly string[]): Color {
  return layers.reduce<Color>((ground, layer, index) => layOver(read(layer, index > 0), ground), read(GROUND))
}

function computePaints({ theme: { mode, accent, own }, levels, paints, ownAccent }: Question): { readonly open: string[]; readonly fill: string[] }[] {
  const { documentElement: root, body } = document
  root.setAttribute('data-mode', mode)
  root.setAttribute('data-accent', accent)
  if (own === undefined) root.style.removeProperty(ownAccent)
  else root.style.setProperty(ownAccent, own)
  const readAt = (place: Element): string[] => {
    const probe = place.appendChild(document.createElement('div'))
    probe.setAttribute('data-block', '')
    return paints.map((paint) => {
      probe.style.setProperty('color', `color-mix(in srgb, var(--ts-${paint}), var(--ts-${paint}))`)
      return getComputedStyle(probe).color
    })
  }
  return levels.map((level) => {
    const place = body.appendChild(document.createElement('div'))
    const block = place.appendChild(document.createElement('div'))
    const fill = block.appendChild(document.createElement('div'))
    place.setAttribute('data-ground', level)
    block.setAttribute('data-block', '')
    fill.setAttribute('data-ground', 'fill')
    const texts = { open: readAt(place), fill: readAt(fill) }
    place.remove()
    return texts
  })
}
