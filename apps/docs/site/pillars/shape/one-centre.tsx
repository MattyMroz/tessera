'use client'

import { Badge } from '@mattymroz/tessera/badge'
import { Slider } from '@mattymroz/tessera/slider'
import { Text } from '@mattymroz/tessera/text'
import { useRef, useState } from 'react'
import { Bench } from '../bench'
import { Blueprint, Dot, Formula, Label, Line, Ring, Ruler, Term } from '../blueprint'
import { Scope } from '../paint'
import { DrawingBoard } from '../stage'
import { useReading } from '../use-reading'
import { centerOf, closedCurve, cornerOf, pixelsOf, shown, type Corner, type Point } from './corners'

// ── Constants ─────────────────────────────────────────────────────────────────

const ZOOM = 5
const OUTER = { min: 8, max: 28, start: 24 }
const GAP = { min: 2, max: 20, start: 6 }
const ASIDE = 14
const SAME = 0.05

const STATES = {
  tight: { title: 'Tight', text: () => 'Both circles share one centre, so the gap is the same along the side and in the corner.' },
  sharpest: { title: 'As sharp as it gets', text: ({ sharpest }: Nest) => `There is no room left for a smaller circle. A corner never gets sharper than ${shown(sharpest)} px.` },
  loose: {
    title: 'Loose',
    text: ({ apart }: Nest) => `From ${shown(apart)} px on, the eye stops pairing the two corners. The inner one keeps its own corner and is never rounder than the outer one.`,
  },
} as const

// ── Reading ───────────────────────────────────────────────────────────────────

type Nest = { readonly outer: Corner; readonly inner: Corner; readonly line: number; readonly apart: number; readonly sharpest: number }

function readNest(host: HTMLElement): Nest | undefined {
  const outer = host.querySelector('[data-layer="outer"]')
  const inner = host.querySelector('[data-layer="inner"]')
  if (!outer || !inner) return undefined
  return {
    outer: cornerOf(outer, host),
    inner: cornerOf(inner, host),
    line: pixelsOf(outer, 'border-top-width'),
    apart: pixelsOf(outer, '--_ts-shape-loose-inset'),
    sharpest: pixelsOf(outer, '--_ts-shape-min'),
  }
}

function stateOf({ outer, inner, apart }: Nest): keyof typeof STATES {
  const distance = (inner.x - outer.x) / ZOOM
  if (distance >= apart) return 'loose'
  return Math.abs((outer.radius - inner.radius) / ZOOM - distance) < SAME ? 'tight' : 'sharpest'
}

// ── Drawing ───────────────────────────────────────────────────────────────────

function towardCorner(center: Point, distance: number): Point {
  return { x: center.x - distance * Math.SQRT1_2, y: center.y - distance * Math.SQRT1_2 }
}

function beside(a: Point, b: Point, aside: number): Point {
  return { x: (a.x + b.x) / 2 + aside * Math.SQRT1_2, y: (a.y + b.y) / 2 - aside * Math.SQRT1_2 }
}

function Circles({ outer, inner }: Nest) {
  const [center, within] = [centerOf(outer), centerOf(inner)]
  const [rim, edge] = [towardCorner(center, outer.radius), towardCorner(within, inner.radius)]
  const shared = Math.hypot(center.x - within.x, center.y - within.y) < 1
  const below = outer.y + 2 * OUTER.max * ZOOM + 2 * ASIDE
  return (
    <Blueprint>
      <Ring d={closedCurve(center, outer.radius, outer.power)} hue="outer" />
      <Ring d={closedCurve(within, inner.radius, inner.power)} hue="inner" />
      <Line from={center} to={{ x: center.x, y: outer.y }} hue="outer" />
      <Line from={within} to={edge} hue="inner" />
      <Ruler from={edge} to={rim} hue="gap" />
      <Ruler from={{ x: outer.x, y: below }} to={{ x: inner.x, y: below }} hue="gap" />
      {!shared && <Dot at={center} hue="outer" />}
      <Dot at={within} hue={shared ? 'ink' : 'inner'} />
      <Label at={{ x: center.x + ASIDE / 2, y: outer.y + ASIDE }} hue="outer" anchor="start">
        {shown(outer.radius / ZOOM)}
      </Label>
      <Label at={beside(within, edge, -ASIDE)} hue="inner">
        {shown(inner.radius / ZOOM)}
      </Label>
      <Label at={beside(edge, rim, ASIDE)} hue="gap">
        {shown(Math.hypot(rim.x - edge.x, rim.y - edge.y) / ZOOM)}
      </Label>
      <Label at={{ x: (outer.x + inner.x) / 2, y: below - ASIDE }} hue="gap">
        {shown((inner.x - outer.x) / ZOOM)}
      </Label>
    </Blueprint>
  )
}

function Sums({ nest, gap }: { readonly nest: Nest; readonly gap: number }) {
  const [outer, distance, inner] = [nest.outer.radius, nest.inner.x - nest.outer.x, nest.inner.radius].map((pixels) => shown(pixels / ZOOM))
  const state = stateOf(nest)
  return (
    <>
      <div className="flex flex-col gap-group">
        <Formula name="Distance: the gap, the line and a quarter of the corner">
          {`${gap} + ${shown(nest.line)} + `}
          <Term hue="outer">{outer}</Term>
          {' / 4 = '}
          <Term hue="gap">{distance}</Term>
        </Formula>
        <Formula name="Inner corner">
          {state === 'tight' && (
            <>
              <Term hue="outer">{outer}</Term>
              {' − '}
              <Term hue="gap">{distance}</Term>
              {' = '}
            </>
          )}
          <Term hue="inner">{inner}</Term>
        </Formula>
      </div>
      <div className="flex min-h-24 flex-col items-start gap-group">
        <Badge size="sm">{STATES[state].title}</Badge>
        <Text as="p">{STATES[state].text(nest)}</Text>
      </div>
    </>
  )
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function OneCentre() {
  const board = useRef<HTMLDivElement>(null)
  const [outer, setOuter] = useState(OUTER.start)
  const [gap, setGap] = useState(GAP.start)
  const nest = useReading(board, readNest)

  return (
    <Bench
      drawing={
        <DrawingBoard ref={board}>
          <Scope zoom={ZOOM} data-curve="round" values={{ '--ts-space-inset': `${gap}px` }} className="absolute top-2 left-2">
            <Scope data-layer="outer" data-recipe="surface" data-level="raised" data-surface="" data-inset="inset" values={{ '--ts-shape-surface': `${outer}px` }} className="h-30 w-60">
              <div data-layer="inner" data-recipe="surface" data-level="sunken" data-surface="" data-inset="inset" className="h-full" />
            </Scope>
          </Scope>
          {nest && <Circles {...nest} />}
        </DrawingBoard>
      }
    >
      <Slider label="Outer corner" min={OUTER.min} max={OUTER.max} value={outer} onValueChange={setOuter} format={(value) => `${value} px`} />
      <Slider label="Gap" min={GAP.min} max={GAP.max} value={gap} onValueChange={setGap} format={(value) => `${value} px`} />
      {nest && <Sums nest={nest} gap={gap} />}
    </Bench>
  )
}
