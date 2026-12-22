'use client'

import { Button } from '@mattymroz/tessera/button'
import { ButtonGroup, type ButtonGroupVariant } from '@mattymroz/tessera/button-group'
import { Slider } from '@mattymroz/tessera/slider'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { THEME_CONFIG } from '@mattymroz/tessera/theme/theme'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { useRef, useState } from 'react'
import { Bench } from '../bench'
import { Blueprint, Ring } from '../blueprint'
import { Scope } from '../paint'
import { DrawingBoard } from '../stage'
import { useReading } from '../use-reading'
import { arcsOf, closedCurve, pixelsOf, type Arc } from './corners'
import { CORNER_TITLES } from './titles'

// ── Constants ─────────────────────────────────────────────────────────────────

const ZOOM = 2.5
const NAMES = ['Copy', 'Cut', 'Paste', 'Move', 'Lock']
const COUNT = { min: 1, max: 4, start: 3 }
const SEAM = { min: 0, max: 8 }
const { corners: CORNERS, size: SIZES } = THEME_CONFIG.axes

const WAYS = {
  tiles: { title: 'Tiles', variant: 'soft', text: 'Each button is a tile. A free corner keeps its own curve, a corner that meets a neighbour gets the small joint.' },
  track: { title: 'Track', variant: 'ghost', text: 'The buttons lie in one sunken track. Its end is the button plus the gap.' },
  joined: { title: 'Joined', variant: 'soft', text: 'One plate without gaps. Only the ends of the plate are round.' },
} as const satisfies Record<ButtonGroupVariant, unknown>

const isWay = (value: string): value is ButtonGroupVariant => Object.hasOwn(WAYS, value)

// ── Reading ───────────────────────────────────────────────────────────────────

type Joined = { readonly arcs: readonly (Arc & { readonly free: boolean })[]; readonly seam: number }

const FREE = ['start-start', 'start-end', 'end-start', 'end-end'] as const

function readJoined(host: HTMLElement): Joined | undefined {
  const group = host.querySelector('[role="group"]')
  if (!group) return undefined
  const shapes = [...(group.matches('[data-surface]') ? [group] : []), ...group.querySelectorAll('[data-recipe="control"]')]
  const arcs = shapes.flatMap((shape) => arcsOf(shape, host).map((arc, index) => ({ ...arc, free: pixelsOf(shape, `--ts-shape-free-${FREE[index] ?? FREE[0]}`) === 1 })))
  return { arcs: arcs.filter(({ radius }) => radius > 0), seam: pixelsOf(group, 'column-gap') }
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function Joining() {
  const board = useRef<HTMLDivElement>(null)
  const [way, setWay] = useState<ButtonGroupVariant>('tiles')
  const [count, setCount] = useState(COUNT.start)
  const [corners, setCorners] = useState(CORNERS.indexOf('full'))
  const [size, setSize] = useState(SIZES.indexOf('lg'))
  const [seam, setSeam] = useState<number>()
  const [rings, setRings] = useState(true)
  const reading = useReading(board, readJoined)

  return (
    <Bench
      drawing={
        <DrawingBoard ref={board}>
          <Scope
            zoom={ZOOM}
            data-size={SIZES[size]}
            data-corners={CORNERS[corners]}
            values={seam === undefined ? {} : { '--ts-space-segment': `${seam}px` }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <ButtonGroup aria-label="Edit" variant={way}>
              {NAMES.slice(0, count).map((name) => (
                <Button key={name} variant={WAYS[way].variant}>
                  {name}
                </Button>
              ))}
            </ButtonGroup>
          </Scope>
          {rings && reading && (
            <Blueprint>
              {reading.arcs.map(({ center, radius, power, free }, index) => (
                <Ring key={index} d={closedCurve(center, radius, power)} hue={free ? 'outer' : 'inner'} />
              ))}
            </Blueprint>
          )}
        </DrawingBoard>
      }
    >
      <ToggleGroup aria-label="Way of joining" value={way} onValueChange={(value) => isWay(value) && setWay(value)}>
        {Object.entries(WAYS).map(([value, { title }]) => (
          <ToggleGroupItem key={value} value={value}>
            {title}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="grid">
        {Object.entries(WAYS).map(([value, { text }]) => (
          <div key={value} className={`col-start-1 row-start-1 ${value === way ? '' : 'invisible'}`}>
            <Text as="p">{text}</Text>
          </div>
        ))}
      </div>
      <Slider label="Buttons" min={COUNT.min} max={COUNT.max} value={count} onValueChange={setCount} />
      <Slider label="Corners" min={0} max={CORNERS.length - 1} value={corners} onValueChange={setCorners} format={(value) => CORNER_TITLES[CORNERS[value] ?? 'full']} />
      <Slider label="Size" min={0} max={SIZES.length - 1} value={size} onValueChange={setSize} format={(value) => SIZES[value] ?? ''} />
      <Slider label="Seam" min={SEAM.min} max={SEAM.max} value={seam ?? reading?.seam ?? SEAM.min} onValueChange={setSeam} format={(value) => `${value} px`} disabled={way === 'joined'} />
      <Switch checked={rings} onCheckedChange={setRings}>
        Show the circles
      </Switch>
    </Bench>
  )
}
