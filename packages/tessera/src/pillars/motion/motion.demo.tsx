'use client'

import { Group } from '@mattymroz/tessera/group'
import { Slider } from '@mattymroz/tessera/slider'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { useState, type CSSProperties, type ReactNode } from 'react'

type PaceProps = { readonly times: number; readonly children: ReactNode }

type RangeProps = { readonly label: string; readonly range: string; readonly onPick: (range: string) => void }

const RANGES = ['Day', 'Week', 'Month', 'Year'] as const
const PACES = [0.5, 1, 1.6] as const
const MOVE = 240

function Pace({ times, children }: PaceProps) {
  const pace: CSSProperties & Record<`--${string}`, string> = { '--_ts-motion-move': `${MOVE * times}ms` }
  return (
    <div data-motion="on" style={pace}>
      {children}
    </div>
  )
}

function Range({ label, range, onPick }: RangeProps) {
  return (
    <ToggleGroup label={label} value={range} onValueChange={onPick}>
      {RANGES.map((name) => (
        <ToggleGroupItem key={name} value={name}>
          {name}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

function Trio({ paces }: { readonly paces: readonly number[] }) {
  const [range, setRange] = useState<string>('Week')
  return (
    <Group axis="column" gap="near">
      {paces.map((times, place) => (
        <Pace key={times === 1 ? place : times} times={times}>
          <Range label={`Range ${place + 1}`} range={range} onPick={setRange} />
        </Pace>
      ))}
    </Group>
  )
}

export function Preview() {
  const [times, setTimes] = useState(1)
  const [range, setRange] = useState<string>('Week')
  return (
    <Group axis="column" gap="section">
      <Slider label="Time" min={0.5} max={4} step={0.5} dots value={times} onValueChange={setTimes} format={(value) => `×${value}`} />
      <Pace times={times}>
        <Range label="Range" range={range} onPick={setRange} />
      </Pace>
    </Group>
  )
}

export function Right() {
  return <Trio paces={[1, 1, 1]} />
}

export function Wrong() {
  return <Trio paces={PACES} />
}
