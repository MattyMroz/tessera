import Check from 'lucide-react/icons/check'
import Plus from 'lucide-react/icons/plus'
import type { ComponentType } from 'react'
import { Painted, type PillarValue } from './paint'
import type { PillarName } from './pillars'

// ── Constants ─────────────────────────────────────────────────────────────────

const ROLES = ['label', 'secondary-label', 'success', 'warning', 'danger', 'info'] as const
const DISTANCES = ['inset', 'group', 'card-small', 'card', 'dialog'] as const
const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const LEVELS = ['sunken', 'base', 'raised', 'overlay', 'modal'] as const
const STATES = [
  { title: 'Rest', state: {} },
  { title: 'Hover', state: { 'data-popup-open': '' } },
  { title: 'Press', state: { 'data-pressing': '' } },
] as const

// ── Samples ───────────────────────────────────────────────────────────────────

function ColorSample() {
  return (
    <span className="flex gap-inset">
      {ROLES.map((role) => (
        <Painted key={role} className="block size-7" paint={{ background: `--ts-color-${role}`, borderRadius: '--ts-shape-surface' }} />
      ))}
    </span>
  )
}

function TypeSample() {
  return (
    <span className="flex items-baseline gap-card">
      <span data-recipe="text" data-variant="hero">
        Aa
      </span>
      <span data-recipe="text" data-variant="screen-title">
        Aa
      </span>
      <span data-recipe="text">Aa</span>
    </span>
  )
}

function SpaceSample() {
  return (
    <span className="flex items-center">
      <Painted className="block h-10 w-2" paint={{ background: '--ts-color-label' }} />
      {DISTANCES.map((distance) => (
        <Painted key={distance} className="block h-10" paint={{ borderInlineEndWidth: '--ts-space-group', borderInlineEndStyle: 'solid', borderInlineEndColor: '--ts-color-label', paddingInlineStart: `--ts-space-${distance}` }} />
      ))}
    </span>
  )
}

function SizeSample() {
  return (
    <span className="flex items-center gap-group">
      {SIZES.map((size) => (
        <span key={size} data-recipe="control" data-variant="raised" data-size={size}>
          <span data-slot="icon">
            <Plus />
          </span>
        </span>
      ))}
    </span>
  )
}

function LayoutSample() {
  return (
    <span className="grid h-24 w-36 grid-cols-3 grid-rows-2 gap-inset">
      {['col-span-2', '', '', 'col-span-2'].map((place, index) => (
        <Painted key={index} className={`block ${place}`} paint={{ background: '--ts-color-quaternary-label', borderRadius: '--ts-shape-box' }} />
      ))}
    </span>
  )
}

function ShapeSample() {
  return (
    <span className="relative block" data-size="xl">
      <Painted className="block" paint={{ filter: '--ts-depth-raised-drop' }}>
        <Painted data-cut="start" className="block h-18 w-36" paint={{ mask: '--ts-shape-cut-mask', background: '--ts-depth-raised-bg' }} />
      </Painted>
      <Painted data-cut="start" className="absolute" paint={{ top: '--ts-shape-cut-inset', left: '--ts-shape-cut-inset' }}>
        <span data-recipe="control" data-slot="box" role="img" aria-label="Chosen" data-variant="solid">
          <Check />
        </span>
      </Painted>
    </span>
  )
}

function DepthSample() {
  return (
    <span className="flex">
      {LEVELS.map((level, index) => (
        <Painted
          key={level}
          className={index === 0 ? 'block size-12' : '-ml-4 mt-2 block size-12'}
          paint={{ background: `--ts-depth-${level}-bg`, boxShadow: `--ts-depth-${level}-shadow`, borderRadius: '--ts-shape-control' }}
        />
      ))}
    </span>
  )
}

function StateSample() {
  return (
    <span className="flex gap-inset">
      {STATES.map(({ title, state }) => (
        <span key={title} data-recipe="control" data-variant="soft" data-hug="" {...state}>
          <span data-slot="label">{title}</span>
        </span>
      ))}
    </span>
  )
}

const RING: PillarValue = '--ts-focus-color'

function FocusSample() {
  return (
    <Painted
      data-recipe="control"
      data-variant="soft"
      paint={{ outlineColor: RING, outlineStyle: 'solid', outlineWidth: '--ts-focus-width', outlineOffset: '--ts-focus-offset' }}
    >
      <span data-slot="label">Save</span>
    </Painted>
  )
}

function MotionSample() {
  return (
    <span className="flex items-center gap-inset">
      {[0, 1, 2].map((step) => (
        <span key={step} data-recipe="control" data-variant="raised" data-disabled={step < 2 ? '' : undefined}>
          <span data-slot="label">{'Day'}</span>
        </span>
      ))}
    </span>
  )
}

export const CARD_SAMPLES: Readonly<Record<PillarName, ComponentType>> = {
  color: ColorSample,
  type: TypeSample,
  space: SpaceSample,
  size: SizeSample,
  layout: LayoutSample,
  shape: ShapeSample,
  depth: DepthSample,
  state: StateSample,
  focus: FocusSample,
  motion: MotionSample,
}
