'use client'

import { Slider } from '@mattymroz/tessera/slider'
import { Text } from '@mattymroz/tessera/text'
import { useRef, useState } from 'react'
import { Blueprint, Line } from '../blueprint'
import { useBothModes } from '../color-measure'
import { ColorScope, type Mode } from '../color-scope'
import { Painted, Scope } from '../paint'
import { DrawingBoard } from '../stage'
import { useReading } from '../use-reading'
import { LEVELS, readLevels, type LevelReading } from './levels'

// ── Constants ─────────────────────────────────────────────────────────────────

const APART = { min: 0, max: 44, start: 36 }
const TILT = 58
const TURN = -42
const LIFT = Math.sin((TILT * Math.PI) / 180)
const NARROWER = 7
const BEND = 10
const MODES = [
  { mode: 'light', title: 'Light: the shadow does the work' },
  { mode: 'dark', title: 'Dark: the fill does the work' },
] as const satisfies readonly { readonly mode: Mode; readonly title: string }[]
const PARTS = [
  { part: 'fill', title: 'Fill', color: '--ts-color-label' },
  { part: 'shadow', title: 'Shadow', color: '--ts-color-tertiary-label' },
] as const

// ── Drawing ───────────────────────────────────────────────────────────────────

type Lead = { readonly from: { readonly x: number; readonly y: number }; readonly to: { readonly x: number; readonly y: number } }

function readLeads(host: HTMLElement): readonly Lead[] {
  const origin = host.getBoundingClientRect()
  const names = new Map(Array.from(host.querySelectorAll('[data-name]'), (name) => [name.getAttribute('data-name'), name.getBoundingClientRect()]))
  return Array.from(host.querySelectorAll('[data-plate]')).flatMap((plate) => {
    const name = names.get(plate.getAttribute('data-plate'))
    const box = plate.getBoundingClientRect()
    if (!name) return []
    return [
      {
        from: { x: box.right - origin.left, y: box.top + box.height / 2 - origin.top },
        to: { x: name.left - origin.left - 8, y: name.top + name.height / 2 - origin.top },
      },
    ]
  })
}

function Stack({ apart }: { readonly apart: number }) {
  const down = (apart * LIFT * (LEVELS.length - 1)) / 2
  return (
    <Scope
      className="relative size-28 sm:size-36"
      values={{ '--_pose': `translateY(${down.toFixed(1)}px) rotateX(${TILT}deg) rotateZ(${TURN}deg)`, '--_solid': 'preserve-3d' }}
      paint={{ transform: '--_pose', transformStyle: '--_solid' }}
    >
      {LEVELS.map(({ name }, index) => (
        <Painted
          key={name}
          data-plate={name}
          className="absolute block"
          values={{ '--_up': `translateZ(${index * apart}px)`, '--_in': `${index * NARROWER}%` }}
          paint={{ inset: '--_in', transform: '--_up', background: `--ts-depth-${name}-bg`, boxShadow: `--ts-depth-${name}-shadow`, borderRadius: '--ts-space-card' }}
        />
      ))}
    </Scope>
  )
}

function Bar({ share, color, value }: { readonly share: number; readonly color: (typeof PARTS)[number]['color']; readonly value: number }) {
  return (
    <span className="flex h-3 items-center gap-inset">
      <Painted className="block h-1" values={{ '--_share': `${(share * 60).toFixed(1)}%` }} paint={{ width: '--_share', background: color, borderRadius: '--ts-shape-stroke' }} />
      <span data-recipe="code">{value.toFixed(1)}</span>
    </span>
  )
}

function Levels({ mode, title, apart, readings }: { readonly mode: Mode; readonly title: string; readonly apart: number; readonly readings: readonly LevelReading[] }) {
  const board = useRef<HTMLDivElement>(null)
  const leads = useReading(board, readLeads)
  const most = Math.max(1, ...readings.flatMap(({ fill, shadow }) => [Math.abs(fill), Math.abs(shadow)]))
  return (
    <div className="flex min-w-0 flex-col gap-group">
      <Text as="p" variant="label">
        {title}
      </Text>
      <ColorScope mode={mode}>
        <DrawingBoard ref={board}>
          <div className="absolute inset-y-0 left-0 flex w-3/5 items-center justify-center">
            <Stack apart={apart} />
          </div>
          <ul className="absolute inset-y-8 right-0 flex w-2/5 flex-col-reverse justify-between pr-group">
            {LEVELS.map(({ name, title: level }, index) => {
              const reading = readings[index]
              return (
                <li key={name} className="flex flex-col">
                  <span data-name={name}>
                    <Text variant="label">{level}</Text>
                  </span>
                  {PARTS.map(({ part, color }) => (
                    <Bar key={part} color={color} value={reading?.[part] ?? 0} share={Math.abs(reading?.[part] ?? 0) / most} />
                  ))}
                </li>
              )
            })}
          </ul>
          <Blueprint>
            {leads?.map(({ from, to }) => {
              const bend = { x: to.x - BEND, y: from.y }
              return (
                <g key={to.y}>
                  <Line from={from} to={bend} hue="outer" />
                  <Line from={bend} to={to} hue="outer" />
                </g>
              )
            })}
          </Blueprint>
        </DrawingBoard>
      </ColorScope>
    </div>
  )
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function TwoModes() {
  const [apart, setApart] = useState(APART.start)
  const [probes, readings] = useBothModes(readLevels)
  return (
    <div className="flex flex-col gap-card">
      {probes}
      <div className="flex flex-wrap items-end gap-x-8 gap-y-card">
        <div className="w-72 max-w-full">
          <Slider label="Pull the levels apart" min={APART.min} max={APART.max} value={apart} onValueChange={setApart} format={(value) => `${value} px`} />
        </div>
        <div className="flex flex-wrap items-center gap-x-card gap-y-inset">
          {PARTS.map(({ part, title, color }) => (
            <span key={part} className="flex shrink-0 items-center gap-group">
              <Painted aria-hidden="true" className="block h-1 w-4" paint={{ background: color, borderRadius: '--ts-shape-stroke' }} />
              <Text variant="description">{title}</Text>
            </span>
          ))}
          <Text variant="description">Points of lightness from the page</Text>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-card lg:grid-cols-2">
        {MODES.map(({ mode, title }) => (
          <Levels key={mode} mode={mode} title={title} apart={apart} readings={readings?.[mode] ?? []} />
        ))}
      </div>
    </div>
  )
}
