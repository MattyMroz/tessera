'use client'

import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Slider } from '@mattymroz/tessera/slider'
import { Text } from '@mattymroz/tessera/text'
import { LEAST } from '@mattymroz/tessera/theme/color-spec'
import { useRef, useState } from 'react'
import { Bench } from '../bench'
import { Blueprint, Label, Ruler } from '../blueprint'
import { useColorReading } from '../color-measure'
import { OptionSwitch } from '../option-switch'
import { Painted, Scope } from '../paint'
import { cornerOf, shown, type Corner } from '../shape/corners'
import { DrawingBoard } from '../stage'
import { SwapText } from '../swap-text'
import { useReading } from '../use-reading'
import { overridesOf, readShares, readSteps, STEPS, type Shares, type StepReading } from './steps'

// ── Constants ─────────────────────────────────────────────────────────────────

const POINTS = 100
const STEP = { min: 1, max: 8 }
const TALL = 'calc(var(--_share) * 1100px)'
const SURFACES = {
  page: { title: 'Page', color: 'var(--ts-color-background)' },
  card: { title: 'Card', color: 'var(--ts-depth-raised-bg)' },
  track: { title: 'Track', color: 'var(--ts-depth-sunken-bg)' },
  window: { title: 'Popup', color: 'var(--ts-depth-modal-bg)' },
} as const
const TITLES = Object.fromEntries(Object.entries(SURFACES).map(([name, { title }]) => [name, title]))
const VERDICTS = {
  seen: `Every step is at least ${shown(LEAST.step * POINTS)} points of lightness, so you see it without looking for it.`,
  weak: `A step under ${shown(LEAST.step * POINTS)} points gets lost. You move the pointer and nothing seems to happen.`,
}

type Surface = keyof typeof SURFACES

function isSurface(name: string): name is Surface {
  return Object.hasOwn(SURFACES, name)
}

// ── Drawing ───────────────────────────────────────────────────────────────────

function readStairs(host: HTMLElement): readonly Corner[] {
  return Array.from(host.querySelectorAll('[data-stair]'), (stair) => cornerOf(stair, host))
}

function Rises({ stairs, steps }: { readonly stairs: readonly Corner[]; readonly steps: readonly StepReading[] }) {
  return (
    <Blueprint>
      {stairs.slice(1).map((stair, index) => {
        const before = stairs[index]
        const x = stair.x + 8
        if (!before) return null
        return (
          <g key={stair.x}>
            <Ruler from={{ x, y: before.y }} to={{ x, y: stair.y }} hue="inner" />
            <Label at={{ x: x + 10, y: (before.y + stair.y) / 2 }} hue="inner" anchor="start">
              {shown(steps[index + 1]?.step ?? 0)}
            </Label>
          </g>
        )
      })}
    </Blueprint>
  )
}

function Stairs({ steps }: { readonly steps: readonly StepReading[] }) {
  return (
    <ul className="flex items-end">
      {STEPS.map(({ name, title }, index) => (
        <li key={name} className="flex min-w-0 flex-1 flex-col gap-group">
          <Painted
            data-stair={name}
            className="block"
            values={{ '--_share': `var(--ts-state-${name})`, '--_tall': TALL, '--_ink-share': 'color-mix(in oklab, var(--ts-state-ink) calc(var(--_share) * 100%), transparent)' }}
            paint={{ height: '--_tall', background: '--_ink-share' }}
          />
          <span className="flex flex-col items-center">
            <Text variant="label">{title}</Text>
            <Text variant="description">{`${shown(steps[index]?.share ?? 0)}% ink`}</Text>
          </span>
        </li>
      ))}
    </ul>
  )
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function Ladder() {
  const host = useRef<HTMLDivElement>(null)
  const [own, setOwn] = useState<number>()
  const [surface, setSurface] = useState<Surface>('card')
  const pillar = useReading(host, readShares)
  const steps = useColorReading(host, readSteps) ?? []
  const stairs = useReading(host, readStairs) ?? []
  const step = own ?? Math.round(((pillar?.hover ?? 0) - (pillar?.rest ?? 0)) * POINTS)
  const rest = pillar?.rest ?? 0
  const shares: Shares = { rest, hover: rest + step / POINTS, press: rest + (step * 2) / POINTS }
  const seen = steps.slice(1).every((reading) => reading.step >= LEAST.step * POINTS)

  return (
    <Bench
      drawing={
        <DrawingBoard>
          <Scope ref={host} values={{ '--_surface': SURFACES[surface].color, ...(own === undefined ? {} : overridesOf(shares)) }} paint={{ background: '--_surface' }} className="absolute inset-0 flex flex-col justify-between p-card">
            <div className="flex justify-center pt-group">
              <Button variant="soft">Try it here</Button>
            </div>
            <Stairs steps={steps} />
            <Rises stairs={stairs} steps={steps} />
          </Scope>
        </DrawingBoard>
      }
    >
      <OptionSwitch label="Lies on" options={TITLES} value={surface} onValueChange={(name) => isSurface(name) && setSurface(name)} />
      <Slider label="Ink added by every step" min={STEP.min} max={STEP.max} value={step} onValueChange={setOwn} format={(value) => `${value}%`} />
      <div className="flex flex-col items-start gap-group">
        <Badge size="sm" tone={seen ? 'success' : 'warning'} dot>
          {seen ? 'You see it' : 'Too weak'}
        </Badge>
        <SwapText texts={VERDICTS} shown={seen ? 'seen' : 'weak'} />
      </div>
    </Bench>
  )
}
