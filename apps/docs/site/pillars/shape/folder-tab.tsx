'use client'

import { Slider } from '@mattymroz/tessera/slider'
import { Tab, TabPanel, Tabs, TabsList } from '@mattymroz/tessera/tabs'
import { Text } from '@mattymroz/tessera/text'
import { useRef, useState } from 'react'
import { Bench } from '../bench'
import { Blueprint, Dot, Formula, Label, Line, Ring, Ruler, Square, Term } from '../blueprint'
import { Painted } from '../paint'
import { DrawingBoard } from '../stage'
import { Steps } from '../steps'
import { SwapText } from '../swap-text'
import { useReading } from '../use-reading'
import { closedCurve, pixelsOf, shown, type Point } from './corners'
import { folderOf, type FolderShape } from './folder'

// ── Constants ─────────────────────────────────────────────────────────────────

const RADIUS = { min: 2, max: 14 }
const AWAY = { min: 0, max: 24, start: 24 }
const TAB = { width: 30, height: 28 }
const SHEET = { width: 130, height: 34 }
const ROOM = { left: 22, width: 102 }
const MOST_ZOOM = 4.8
const CIRCLE = 2
const ASIDE = 14

const STEPS = [
  { title: 'Square', text: 'Put a square at the foot of the tab. Its side is r, the corner of the tab.' },
  { title: 'Circle', text: 'Draw a circle with the same r. Its centre is the far top corner of the square.' },
  { title: 'Subtract', text: 'Take the circle out of the square. What stays is the foot.' },
  { title: 'Flip', text: 'Flip it for the other side.' },
  { title: 'Line', text: 'The line follows the same circles, so it never breaks. The tab, its feet and the sheet share one r.' },
] as const

const [CIRCLED, SUBTRACTED, FLIPPED, LINED] = [1, 2, 3, 4]

const EDGES = {
  far: 'Away from the edge the foot stands on the sheet.',
  near: 'Near the edge the foot sinks until its circle only touches the circle of the sheet. The radius stays the same, so the line stays the same too.',
  flush: 'At the edge the tab and the sheet share one straight line.',
}

const PLATE = 'var(--ts-color-opaque-separator)'
const FOOT = 'var(--ts-color-code-string)'
const LINE = 'var(--ts-color-tertiary-label)'

// ── Reading ───────────────────────────────────────────────────────────────────

type Reading = { readonly width: number; readonly height: number; readonly radius: number; readonly line: number; readonly plate: number; readonly gap: number }

function readPillar(host: HTMLElement): Reading | undefined {
  const [corner, inner] = ['corner', 'inner'].map((name) => host.querySelector(`[data-probe="${name}"]`))
  if (!corner || !inner) return undefined
  return {
    width: host.clientWidth,
    height: host.clientHeight,
    radius: pixelsOf(corner, 'width'),
    line: pixelsOf(corner, 'height'),
    plate: pixelsOf(inner, 'width'),
    gap: pixelsOf(inner, 'height'),
  }
}

// ── Drawing ───────────────────────────────────────────────────────────────────

type Drawn = { readonly folder: FolderShape; readonly radius: number; readonly line: number; readonly away: number; readonly step: number }

function Plates({ folder, line, step }: Drawn) {
  if (step === LINED) return <path d={folder.outline} fill={PLATE} stroke={LINE} strokeWidth={line} />
  return (
    <>
      <path d={folder.body} fill={PLATE} />
      {step >= SUBTRACTED && <path d={folder.rightFoot} fill={FOOT} />}
      {step >= FLIPPED && <path d={folder.leftFoot} fill={FOOT} />}
    </>
  )
}

function Circles({ folder, radius, line, away, step, at, zoom }: Drawn & { readonly at: (point: Point) => Point; readonly zoom: number }) {
  const { middle, left, right, corner, touch, sink } = folder
  const ring = (center: Point) => closedCurve(at(center), middle * zoom, CIRCLE)
  const [square, shoulder] = [at({ x: right.x - radius, y: right.y }), at({ x: away + TAB.width - radius, y: radius - TAB.height })]
  const bumps = [shoulder, at({ x: away + radius, y: radius - TAB.height }), at({ x: radius, y: SHEET.height - radius }), at(corner)]
  const [rest, sunk] = [at({ x: left.x, y: line - radius }), at(left)]
  const over = at({ x: 0, y: 4 - TAB.height })
  const near = step === LINED && touch !== undefined
  return (
    <>
      {step < FLIPPED && <Square x={square.x} y={square.y} size={radius * zoom} hue="gap" filled={step < SUBTRACTED} />}
      {step >= CIRCLED &&
        (step >= FLIPPED ? [right, left] : [right]).map((center) => (
          <g key={center === right ? 'right' : 'left'}>
            <Ring d={ring(center)} hue="outer" />
            <Dot at={at(center)} hue="outer" />
          </g>
        ))}
      {step === LINED && bumps.map((center) => <Ring key={`${center.x} ${center.y}`} d={closedCurve(center, middle * zoom, CIRCLE)} hue="inner" />)}
      <Label
        at={step === 0 ? { x: square.x + radius * zoom + ASIDE, y: square.y + (radius * zoom) / 2 } : { x: at(right).x, y: at(right).y - ASIDE }}
        hue={step === 0 ? 'gap' : 'outer'}
        {...(step === 0 ? { anchor: 'start' as const } : {})}
      >
        {shown(radius)}
      </Label>
      {step === LINED && away > 0 && (
        <>
          <Ruler from={over} to={{ x: at({ x: away, y: 0 }).x, y: over.y }} hue="gap" />
          <Label at={{ x: (over.x + at({ x: away, y: 0 }).x) / 2, y: over.y - ASIDE }} hue="gap">
            {shown(away)}
          </Label>
        </>
      )}
      {near && (
        <>
          <Line from={sunk} to={at(corner)} hue="ink" />
          <Dot at={at(corner)} hue="inner" />
          <Dot at={at(touch)} hue="ink" />
          <Ruler from={rest} to={sunk} hue="size" />
          <Label at={{ x: rest.x - ASIDE, y: (rest.y + sunk.y) / 2 }} hue="size" anchor="end">
            {shown(sink)}
          </Label>
        </>
      )}
    </>
  )
}

function Folder(props: Drawn & { readonly width: number; readonly height: number }) {
  const { width, height } = props
  const zoom = Math.min(MOST_ZOOM, width / ROOM.width)
  const origin = { x: ROOM.left * zoom, y: height / 2 + ((TAB.height - SHEET.height) / 2) * zoom }
  const at = ({ x, y }: Point): Point => ({ x: origin.x + x * zoom, y: origin.y + y * zoom })
  return (
    <Blueprint>
      <g transform={`translate(${origin.x} ${origin.y}) scale(${zoom})`}>
        <Plates {...props} />
      </g>
      <Circles {...props} at={at} zoom={zoom} />
    </Blueprint>
  )
}

function Sums({ folder, radius, line, away, plate, gap }: Omit<Drawn, 'step'> & { readonly plate: number; readonly gap: number }) {
  const { reach, sink, touch } = folder
  return (
    <div className="flex flex-col gap-group">
      <Formula name="Between the centres of two circles that touch">
        {'2 × '}
        <Term hue="outer">{shown(radius)}</Term>
        {` − ${shown(line)} = ${shown(reach)}`}
      </Formula>
      <Formula name="How far the foot sinks near the edge">
        {touch && (
          <>
            {`${shown(reach)} − √(`}
            <Term hue="gap">{shown(away)}</Term>
            {` × (${shown(reach * 2)} − `}
            <Term hue="gap">{shown(away)}</Term>
            {')) = '}
          </>
        )}
        <Term hue="size">{shown(sink)}</Term>
      </Formula>
      <Formula name="Hover plate inside a tab: r less the gap">
        <Term hue="outer">{shown(radius)}</Term>
        {` − ${shown(gap)} = ${shown(plate)}`}
      </Formula>
    </div>
  )
}

function RealTabs() {
  return (
    <div className="flex flex-col gap-group">
      <Text variant="description">The real tabs</Text>
      <Tabs defaultValue="files">
        <TabsList aria-label="Drawing">
          <Tab value="notes">Notes</Tab>
          <Tab value="files">Files</Tab>
          <Tab value="people">People</Tab>
        </TabsList>
        <TabPanel value="notes">Move the door 20 cm to the left.</TabPanel>
        <TabPanel value="files">ground-floor.dwg</TabPanel>
        <TabPanel value="people">Two architects.</TabPanel>
      </Tabs>
    </div>
  )
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function FolderTab() {
  const board = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(SUBTRACTED)
  const [own, setOwn] = useState<number>()
  const [away, setAway] = useState(AWAY.start)
  const pillar = useReading(board, readPillar)
  const radius = own ?? pillar?.radius ?? RADIUS.min
  const line = pillar?.line ?? 1
  const folder = folderOf({ radius, line, away, tab: TAB, sheet: SHEET })
  const edge = away === 0 ? 'flush' : folder.touch ? 'near' : 'far'

  return (
    <Bench
      drawing={
        <DrawingBoard ref={board}>
          <Painted hidden data-probe="corner" paint={{ width: '--ts-shape-folder', height: '--ts-shape-stroke' }} />
          <Painted hidden data-probe="inner" paint={{ width: '--ts-shape-folder-inner', height: '--ts-size-wrap' }} />
          {pillar && <Folder folder={folder} radius={radius} line={line} away={away} step={step} width={pillar.width} height={pillar.height} />}
        </DrawingBoard>
      }
    >
      <Steps
        steps={STEPS}
        step={step}
        onStepChange={(next) => {
          setStep(next)
          if (next < LINED) setAway(AWAY.start)
        }}
      />
      <Slider label="Corner r" min={RADIUS.min} max={RADIUS.max} value={radius} onValueChange={setOwn} format={(value) => `${value} px`} />
      <div className="flex flex-col gap-group">
        <Slider
          label="From the edge of the sheet"
          min={AWAY.min}
          max={AWAY.max}
          value={away}
          onValueChange={(value) => {
            setAway(value)
            setStep(LINED)
          }}
          format={(value) => `${value} px`}
        />
        <SwapText texts={EDGES} shown={edge} />
      </div>
      {pillar && <Sums folder={folder} radius={radius} line={line} away={away} plate={Math.max(0, radius - pillar.gap)} gap={pillar.gap} />}
      <RealTabs />
    </Bench>
  )
}
