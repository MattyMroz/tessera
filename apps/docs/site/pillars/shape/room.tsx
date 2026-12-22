'use client'

import { Slider } from '@mattymroz/tessera/slider'
import { Switch } from '@mattymroz/tessera/switch'
import { useRef, useState } from 'react'
import { Bench } from '../bench'
import { Area, Blueprint, Dot, Formula, Label, Ring, Ruler, Term } from '../blueprint'
import { Scope } from '../paint'
import { DrawingBoard } from '../stage'
import { SwapText } from '../swap-text'
import { useReading } from '../use-reading'
import { centerOf, closedCurve, cornerOf, shown, type Corner } from './corners'

// ── Constants ─────────────────────────────────────────────────────────────────

const ZOOM = 5
const CORNER = { min: 8, max: 32, start: 28 }
const ASIDE = 16
const CUT_SHARE = 1 - Math.PI / 4
const WITHOUT = { '--ts-shape-inset': 'calc(var(--ts-space-inset) + var(--ts-shape-stroke))' }
const TEXTS = {
  with: 'The rounder the corner, the further the text stands, so the curve never comes closer than the gap.',
  without: 'The side still looks fine, but the curve eats the corner and the first letter runs into it.',
}

// ── Reading ───────────────────────────────────────────────────────────────────

type Room = { readonly surface: Corner; readonly text: Corner }

function readRoom(host: HTMLElement): Room | undefined {
  const surface = host.querySelector('[data-layer="surface"]')
  const text = host.querySelector('[data-layer="text"]')
  return surface && text ? { surface: cornerOf(surface, host), text: cornerOf(text, host) } : undefined
}

function toCurve({ surface, text }: Room): number {
  const center = centerOf(surface)
  const [across, up] = [center.x - text.x, center.y - text.y]
  return across > 0 && up > 0 ? surface.radius - Math.hypot(across, up) : Math.min(text.x - surface.x, text.y - surface.y)
}

// ── Drawing ───────────────────────────────────────────────────────────────────

function Distances({ room }: { readonly room: Room }) {
  const { surface, text } = room
  const center = centerOf(surface)
  const away = Math.hypot(text.x - center.x, text.y - center.y)
  const rim = { x: center.x + ((text.x - center.x) / away) * surface.radius, y: center.y + ((text.y - center.y) / away) * surface.radius }
  const middle = text.y + text.height / 2
  const { x, y, radius } = surface
  return (
    <Blueprint>
      <Area d={`M${x} ${y}h${radius}A${radius} ${radius} 0 0 0 ${x} ${y + radius}Z`} hue="gap" />
      <Ring d={closedCurve(center, surface.radius, surface.power)} hue="outer" />
      <Dot at={center} hue="outer" />
      <Ruler from={{ x: surface.x, y: middle }} to={{ x: text.x, y: middle }} hue="gap" />
      <Label at={{ x: (surface.x + text.x) / 2, y: middle + ASIDE }} hue="gap">
        {shown((text.x - surface.x) / ZOOM)}
      </Label>
      <Ruler from={{ x: text.x, y: text.y }} to={rim} hue="inner" />
      <Dot at={{ x: text.x, y: text.y }} hue="inner" />
      <Label at={{ x: text.x + ASIDE, y: text.y - ASIDE }} hue="inner" anchor="start">
        {shown(toCurve(room) / ZOOM)}
      </Label>
    </Blueprint>
  )
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function RoomForCurve() {
  const board = useRef<HTMLDivElement>(null)
  const [corner, setCorner] = useState(CORNER.start)
  const [quarter, setQuarter] = useState(true)
  const room = useReading(board, readRoom)

  return (
    <Bench
      drawing={
        <DrawingBoard ref={board}>
          <Scope zoom={ZOOM} data-curve="round" className="absolute top-2 left-2">
            <Scope
              data-layer="surface"
              data-recipe="surface"
              data-level="raised"
              data-surface=""
              data-inset="inset"
              values={{ '--ts-shape-surface': `${corner}px`, ...(quarter ? {} : WITHOUT) }}
              className="h-30 w-60"
            >
              <p data-layer="text" data-recipe="text" data-variant="title" className="w-max">
                Hello there
              </p>
            </Scope>
          </Scope>
          {room && <Distances room={room} />}
        </DrawingBoard>
      }
    >
      <Switch checked={quarter} onCheckedChange={setQuarter}>
        Add a quarter of the corner
      </Switch>
      <Slider label="Corner" min={CORNER.min} max={CORNER.max} value={corner} onValueChange={setCorner} format={(value) => `${value} px`} />
      <div className="flex flex-col gap-group">
        <Formula name="What the curve takes, spread along its height">
          <Term hue="outer">{corner}</Term>
          {' × (1 − π / 4) = '}
          <Term hue="gap">{shown(corner * CUT_SHARE)}</Term>
        </Formula>
        <Formula name="What the pillar gives back">
          <Term hue="outer">{corner}</Term>
          {' / 4 = '}
          <Term hue="gap">{shown(corner / 4)}</Term>
        </Formula>
      </div>
      <SwapText texts={TEXTS} shown={quarter ? 'with' : 'without'} />
    </Bench>
  )
}
