import type { Axis } from '@mattymroz/tessera/theme/theme'

// ── Types ─────────────────────────────────────────────────────────────────────

export const PILLAR_NAMES = ['color', 'type', 'space', 'size', 'layout', 'shape', 'depth', 'state', 'focus', 'motion'] as const

export type PillarName = (typeof PILLAR_NAMES)[number]

export type Pillar = {
  readonly name: PillarName
  readonly title: string
  readonly text: string
  readonly axes: readonly Axis[]
  readonly ready: boolean
}

// ── Pillars ───────────────────────────────────────────────────────────────────

const FACTS: Readonly<Record<PillarName, Omit<Pillar, 'name'>>> = {
  color: {
    title: 'Color',
    text: 'Every color is named after its job. Black and white carry the page, one accent points the way.',
    axes: ['mode', 'accent', 'neutral'],
    ready: true,
  },
  type: {
    title: 'Type',
    text: 'A few roles instead of free sizes, so text of one kind looks the same on every screen.',
    axes: ['typeset'],
    ready: true,
  },
  space: {
    title: 'Space',
    text: 'Named distances that grow together. Things that belong together stand closer.',
    axes: ['density'],
    ready: true,
  },
  size: {
    title: 'Size',
    text: 'Five heights. Each one brings its own text, icon, gap and stroke.',
    axes: ['size'],
    ready: true,
  },
  layout: {
    title: 'Layout',
    text: 'How boxes share the room: as many columns as fit, and no panel under its least width.',
    axes: ['density'],
    ready: false,
  },
  shape: {
    title: 'Shape',
    text: 'Corners built from circles. An inner corner is the outer one minus the distance between them.',
    axes: ['corners', 'curve'],
    ready: true,
  },
  depth: {
    title: 'Depth',
    text: 'Five levels told apart by fill and shadow, never by an outline.',
    axes: ['material', 'neon'],
    ready: true,
  },
  state: {
    title: 'State',
    text: 'One ladder of rest, hover and press for everything you can click.',
    axes: ['platform'],
    ready: true,
  },
  focus: {
    title: 'Focus',
    text: 'One ring, drawn only while you use the keyboard.',
    axes: [],
    ready: true,
  },
  motion: {
    title: 'Motion',
    text: 'One set of times and curves, a soft press, and a pill that travels to the choice.',
    axes: ['motion', 'sliding'],
    ready: true,
  },
}

export function pillarOf(name: PillarName): Pillar {
  return { name, ...FACTS[name] }
}

export const PILLARS: readonly Pillar[] = PILLAR_NAMES.map(pillarOf)
