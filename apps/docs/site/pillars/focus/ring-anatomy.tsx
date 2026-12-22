'use client'

import { Badge } from '@mattymroz/tessera/badge'
import { Slider } from '@mattymroz/tessera/slider'
import { contrast } from '@mattymroz/tessera/theme/color-math'
import { LEAST } from '@mattymroz/tessera/theme/color-spec'
import { useRef, useState } from 'react'
import { Bench } from '../bench'
import { Blueprint, Dot, Formula, Label, Line, Ring, Ruler, Term } from '../blueprint'
import { paintsIn, shownRatio, useColorReading } from '../color-measure'
import { Scope } from '../paint'
import { centerOf, closedCurve, cornerOf, pixelsOf, shown, type Corner } from '../shape/corners'
import { DrawingBoard } from '../stage'
import { SwapText } from '../swap-text'
import { useReading } from '../use-reading'
import { Ringed } from './ringed'

// ── Constants ─────────────────────────────────────────────────────────────────

const ZOOM = 6
const WIDTH = { min: 1, max: 4 }
const GAP = { min: 0, max: 6 }
const ASIDE = 14
const VERDICTS = {
  seen: `The ring has at least ${LEAST.mark}:1 against the page, so you find it at a glance.`,
  lost: `Under ${LEAST.mark}:1 the ring is only a hint, and you lose your place.`,
}

// ── Readings ──────────────────────────────────────────────────────────────────

type RingReading = { readonly button: Corner; readonly width: number; readonly gap: number }

function readRing(host: HTMLElement): RingReading | undefined {
  const ring = host.querySelector('[data-layer="ringed"]')
  return ring ? { button: cornerOf(ring, host), width: pixelsOf(ring, 'outline-width'), gap: pixelsOf(ring, 'outline-offset') } : undefined
}

function readContrast(host: HTMLElement): number {
  const [ring, page] = paintsIn(host, [['var(--ts-focus-color)', 'var(--ts-color-background)'], ['var(--ts-color-background)']])
  return ring && page ? contrast(ring, page) : 0
}

// ── Drawing ───────────────────────────────────────────────────────────────────

function Circles({ button, width, gap }: RingReading) {
  const center = centerOf(button)
  const [near, far] = [button.radius + gap * ZOOM, button.radius + (gap + width) * ZOOM]
  const [edge, below] = [button.y, button.y + button.height + (gap + width) * ZOOM + ASIDE * 2]
  return (
    <Blueprint>
      <Ring d={closedCurve(center, button.radius, button.power)} hue="inner" />
      <Ring d={closedCurve(center, far, button.power)} hue="outer" />
      <Dot at={center} hue="ink" />
      <Line from={center} to={{ x: center.x, y: edge }} hue="inner" />
      <Label at={{ x: center.x + ASIDE / 2, y: (center.y + edge) / 2 }} hue="inner" anchor="start">
        {shown(button.radius / ZOOM)}
      </Label>
      <Label at={{ x: center.x, y: center.y - far - ASIDE }} hue="outer">
        {shown(far / ZOOM)}
      </Label>
      <Ruler from={{ x: center.x - near, y: below }} to={{ x: button.x, y: below }} hue="gap" />
      <Label at={{ x: center.x - near + (gap * ZOOM) / 2, y: below + ASIDE }} hue="gap">
        {gap > 0 ? shown(gap) : ''}
      </Label>
      <Ruler from={{ x: center.x - far, y: below }} to={{ x: center.x - near, y: below }} hue="size" />
      <Label at={{ x: center.x - far - ASIDE / 2, y: below }} hue="size" anchor="end">
        {shown(width)}
      </Label>
    </Blueprint>
  )
}

function Sums({ button, width, gap }: RingReading) {
  return (
    <Formula name="Corner of the ring">
      <Term hue="inner">{shown(button.radius / ZOOM)}</Term>
      {' + '}
      <Term hue="gap">{shown(gap)}</Term>
      {' + '}
      <Term hue="size">{shown(width)}</Term>
      {' = '}
      <Term hue="outer">{shown(button.radius / ZOOM + gap + width)}</Term>
    </Formula>
  )
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function RingAnatomy() {
  const board = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState<number>()
  const [gap, setGap] = useState<number>()
  const reading = useReading(board, readRing)
  const ratio = useColorReading(board, readContrast) ?? 0
  const values = { ...(width !== undefined && { '--ts-focus-width': `${width}px` }), ...(gap !== undefined && { '--ts-focus-offset': `${gap}px` }) }
  const seen = ratio >= LEAST.mark
  return (
    <Bench
      drawing={
        <DrawingBoard ref={board}>
          <Scope zoom={ZOOM} values={values} data-corners="full" className="absolute inset-y-0 left-4 flex items-center">
            <Ringed>
              <span data-recipe="control" data-variant="soft">
                <span data-slot="label">Get the app</span>
              </span>
            </Ringed>
          </Scope>
          {reading && <Circles {...reading} />}
        </DrawingBoard>
      }
    >
      <Slider label="Gap" min={GAP.min} max={GAP.max} value={gap ?? reading?.gap ?? GAP.min} onValueChange={setGap} format={(value) => `${value} px`} />
      <Slider label="Width" min={WIDTH.min} max={WIDTH.max} value={width ?? reading?.width ?? WIDTH.min} onValueChange={setWidth} format={(value) => `${value} px`} />
      {reading && <Sums {...reading} />}
      <div className="flex flex-col items-start gap-group">
        <Badge size="sm" tone={seen ? 'success' : 'warning'} dot>
          {ratio === 0 ? 'Contrast' : `Contrast ${shownRatio(ratio)}`}
        </Badge>
        <SwapText texts={VERDICTS} shown={seen ? 'seen' : 'lost'} />
      </div>
    </Bench>
  )
}
