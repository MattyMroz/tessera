'use client'

import { Slider } from '@mattymroz/tessera/slider'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { useRef, useState } from 'react'
import { Bench } from '../bench'
import { Blueprint, Formula, Outline, Term } from '../blueprint'
import { Scope } from '../paint'
import { DrawingBoard } from '../stage'
import { useReading } from '../use-reading'
import { cornerOf, pixelsOf, shown, type Corner } from './corners'

// ── Constants ─────────────────────────────────────────────────────────────────

const ZOOM = 5
const CORNER = { min: 4, max: 26, start: 22 }
const CURVES = [
  { value: 'round', title: 'Circle', hue: 'outer' },
  { value: 'squircle', title: 'Squircle', hue: 'inner' },
] as const

// ── Reading ───────────────────────────────────────────────────────────────────

type Curves = { readonly round: Corner; readonly squircle: Corner; readonly gain: number }

function readCurves(host: HTMLElement): Curves | undefined {
  const [round, squircle] = CURVES.map(({ value }) => host.querySelector(`[data-layer="${value}"]`))
  return round && squircle ? { round: cornerOf(round, host), squircle: cornerOf(squircle, host), gain: 1 + pixelsOf(squircle, '--_ts-shape-squircle-gain') } : undefined
}

// ── Drawing ───────────────────────────────────────────────────────────────────

const POINTS = 48

function edgeOf({ x, y, width, height, radius, power }: Corner): string {
  const arc = Array.from({ length: POINTS + 1 }, (_, index) => {
    const angle = Math.PI + (index / POINTS) * (Math.PI / 2)
    const away = (part: number) => Math.abs(part) ** (2 / power) * radius
    return `${(x + radius - away(Math.cos(angle))).toFixed(2)} ${(y + radius - away(Math.sin(angle))).toFixed(2)}`
  })
  return `M${x} ${y + height}L${arc.join('L')}L${x + width} ${y}`
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function CircleOrSquircle() {
  const board = useRef<HTMLDivElement>(null)
  const [corner, setCorner] = useState(CORNER.start)
  const [filled, setFilled] = useState<string>('squircle')
  const curves = useReading(board, readCurves)

  return (
    <Bench
      drawing={
        <DrawingBoard ref={board}>
          <Scope zoom={ZOOM} data-corners="full" values={{ '--_ts-shape-ref': `${corner}px`, '--ts-space-inset': '0px' }} className="absolute top-2 left-2 grid">
            {CURVES.map(({ value }) => (
              <div key={value} data-curve={value} className={`col-start-1 row-start-1 h-30 w-60 ${value === filled ? '' : 'invisible'}`}>
                <div data-layer={value} data-recipe="surface" data-level="raised" data-surface="" data-inset="inset" className="size-full" />
              </div>
            ))}
          </Scope>
          {curves && (
            <Blueprint>
              {CURVES.map(({ value, hue }) => (
                <Outline key={value} d={edgeOf(curves[value])} hue={hue} />
              ))}
            </Blueprint>
          )}
        </DrawingBoard>
      }
    >
      <ToggleGroup aria-label="Filled curve" value={filled} onValueChange={setFilled}>
        {CURVES.map(({ value, title }) => (
          <ToggleGroupItem key={value} value={value}>
            {title}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <Slider label="Corner" min={CORNER.min} max={CORNER.max} value={corner} onValueChange={setCorner} format={(value) => `${value} px`} />
      {curves && (
        <Formula name="Squircle: the same corner, drawn larger">
          <Term hue="outer">{shown(curves.round.radius / ZOOM)}</Term>
          {` × ${shown(curves.gain)} = `}
          <Term hue="inner">{shown(curves.squircle.radius / ZOOM)}</Term>
        </Formula>
      )}
      <Text as="p">A circle starts to bend at once. A squircle starts earlier and bends softer, so it needs a larger corner to look as round.</Text>
    </Bench>
  )
}
