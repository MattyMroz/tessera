'use client'

import { Slider } from '@mattymroz/tessera/slider'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { useRef, useState } from 'react'
import { Bench } from '../bench'
import { Blueprint, Dot, Label, Ring, Ruler } from '../blueprint'
import { Scope } from '../paint'
import { DrawingBoard } from '../stage'
import { useReading } from '../use-reading'
import { centerOf, closedCurve, cornerOf, shown, type Corner } from './corners'

// ── Constants ─────────────────────────────────────────────────────────────────

const ZOOM = 5
const CORNER = { min: 8, max: 32, start: 28 }
const ASIDE = 16
const WITHOUT = { '--ts-shape-inset': 'calc(var(--ts-space-inset) + var(--ts-shape-stroke))' }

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
  return (
    <Blueprint>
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
      <div className="grid">
        {[true, false].map((state) => (
          <div key={String(state)} className={`col-start-1 row-start-1 flex flex-col gap-group ${state === quarter ? '' : 'invisible'}`}>
            <Text as="p">
              {state
                ? 'The rounder the corner, the further the text stands, so the curve never comes closer than the gap.'
                : 'The side still looks fine, but the curve eats the corner and the first letter runs into it.'}
            </Text>
          </div>
        ))}
      </div>
    </Bench>
  )
}
