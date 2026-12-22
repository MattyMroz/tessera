import Check from 'lucide-react/icons/check'
import Plus from 'lucide-react/icons/plus'
import type { ComponentType } from 'react'
import { Painted, type PillarValue } from './paint'
import type { PillarName } from './pillars'
import { FROZEN, STEPS } from './state/steps'

// ── Constants ─────────────────────────────────────────────────────────────────

const ROLES = ['label', 'secondary-label', 'success', 'warning', 'danger', 'info'] as const
const DISTANCES = ['inset', 'group', 'card-small', 'card', 'dialog'] as const
const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const LEVELS_OVER_TRAY = ['base', 'raised', 'overlay', 'modal'] as const
const FLIGHT = [
  { at: '0%', long: '24%', seen: 0.25 },
  { at: '10%', long: '58%', seen: 0.35 },
  { at: '42%', long: '50%', seen: 0.5 },
  { at: '76%', long: '24%', seen: 1 },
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
        <Painted data-cut="start" className="block h-20 w-40" paint={{ mask: '--ts-shape-cut-mask', background: '--ts-depth-raised-bg', borderRadius: '--ts-shape-folder' }} />
      </Painted>
      <Painted
        data-cut="start"
        className="absolute grid place-items-center"
        paint={{
          top: '--ts-shape-cut-inset',
          left: '--ts-shape-cut-inset',
          width: '--ts-size-box',
          height: '--ts-size-box',
          borderRadius: '--ts-shape-track',
          background: '--ts-color-label',
          color: '--ts-color-inverse-label',
        }}
      >
        <Check className="size-3" />
      </Painted>
    </span>
  )
}

function DepthSample() {
  return (
    <span className="flex">
      {LEVELS_OVER_TRAY.map((level, index) => (
        <Painted
          key={level}
          className={index === 0 ? 'block size-14' : '-ml-6 block size-14'}
          paint={{ background: `--ts-depth-${level}-bg`, boxShadow: `--ts-depth-${level}-shadow`, borderRadius: '--ts-shape-control' }}
        />
      ))}
    </span>
  )
}

function StateSample() {
  return (
    <span className="flex gap-group">
      {STEPS.map(({ name, title }) => (
        <Painted key={name} data-recipe="control" data-variant="soft" data-size="sm" values={FROZEN[name]}>
          <span data-slot="label">{title}</span>
        </Painted>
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
    <span className="relative block h-9 w-full max-w-72">
      {FLIGHT.map(({ at, long, seen }) => (
        <Painted
          key={at}
          className="absolute inset-y-0 block"
          values={{ '--_at': at, '--_long': long, '--_seen': seen }}
          paint={{ left: '--_at', width: '--_long', opacity: '--_seen', background: '--ts-depth-raised-bg', boxShadow: '--ts-depth-raised-shadow', borderRadius: '--ts-shape-surface' }}
        />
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
