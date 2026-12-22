'use client'

import { Slider } from '@mattymroz/tessera/slider'
import { Text } from '@mattymroz/tessera/text'
import { THEME_CONFIG } from '@mattymroz/tessera/theme/theme'
import { useRef, useState } from 'react'
import { Bench } from '../bench'
import { Blueprint, Dot, Formula, Label, Line, Ring, Ruler, Term } from '../blueprint'
import { Scope } from '../paint'
import { DrawingBoard } from '../stage'
import { useReading } from '../use-reading'
import { centerOf, closedCurve, cornerOf, pixelsOf, shown, type Corner } from './corners'

// ── Constants ─────────────────────────────────────────────────────────────────

const ZOOM = 5
const SIZES = THEME_CONFIG.axes.size
const START = SIZES.indexOf('lg')
const ASIDE = 14

// ── Reading ───────────────────────────────────────────────────────────────────

type Track = { readonly track: Corner; readonly pill: Corner; readonly line: number }

function readTrack(host: HTMLElement): Track | undefined {
  const track = host.querySelector('[data-layer="track"]')
  const pill = host.querySelector('[data-layer="pill"]')
  return track && pill ? { track: cornerOf(track, host), pill: cornerOf(pill, host), line: pixelsOf(track, 'border-top-width') } : undefined
}

// ── Drawing ───────────────────────────────────────────────────────────────────

function Circles({ track, pill }: Track) {
  const center = centerOf(pill)
  return (
    <Blueprint>
      <Ring d={closedCurve(centerOf(track), track.radius, track.power)} hue="outer" />
      <Ring d={closedCurve(center, pill.radius, pill.power)} hue="inner" />
      <Line from={center} to={{ x: center.x, y: pill.y }} hue="inner" />
      <Ruler from={{ x: track.x, y: center.y }} to={{ x: pill.x, y: center.y }} hue="gap" />
      <Dot at={center} hue="ink" />
      <Label at={{ x: center.x + ASIDE / 2, y: center.y - pill.radius / 2 }} hue="inner" anchor="start">
        {shown(pill.radius / ZOOM)}
      </Label>
      <Label at={{ x: pill.x + ASIDE / 2, y: center.y }} hue="gap" anchor="start">
        {shown((pill.x - track.x) / ZOOM)}
      </Label>
      <Label at={{ x: center.x, y: track.y - ASIDE }} hue="outer">
        {shown(track.radius / ZOOM)}
      </Label>
    </Blueprint>
  )
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function Capsule() {
  const board = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(START)
  const reading = useReading(board, readTrack)

  return (
    <Bench
      drawing={
        <DrawingBoard ref={board}>
          <Scope zoom={ZOOM} data-size={SIZES[step]} data-corners="full" className="absolute inset-y-0 left-3 flex items-center">
            <div data-layer="track" data-recipe="surface" data-level="sunken" data-surface="track" className="flex w-max">
              <span data-layer="pill" data-recipe="control" data-variant="raised">
                <span data-slot="label">Chosen</span>
              </span>
              <span data-recipe="control" data-variant="ghost">
                <span data-slot="label">Another</span>
              </span>
            </div>
          </Scope>
          {reading && <Circles {...reading} />}
        </DrawingBoard>
      }
    >
      <Slider label="Size" min={0} max={SIZES.length - 1} value={step} onValueChange={setStep} format={(value) => SIZES[value] ?? ''} />
      {reading && (
        <div className="flex flex-col gap-group">
          <Formula name="Pill: half of its height">
            {`${shown(reading.pill.height / ZOOM)} / 2 = `}
            <Term hue="inner">{shown(reading.pill.radius / ZOOM)}</Term>
          </Formula>
          <Formula name="Track: the pill and the gap around it">
            <Term hue="inner">{shown(reading.pill.radius / ZOOM)}</Term>
            {' + '}
            <Term hue="gap">{shown((reading.pill.x - reading.track.x) / ZOOM)}</Term>
            {' = '}
            <Term hue="outer">{shown(reading.track.radius / ZOOM)}</Term>
          </Formula>
        </div>
      )}
      <Text as="p">Around controls the rule runs from the inside out. The gap grows with the height, so a small track is thin and a large one is thick.</Text>
    </Bench>
  )
}
