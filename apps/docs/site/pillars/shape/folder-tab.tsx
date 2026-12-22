'use client'

import { Slider } from '@mattymroz/tessera/slider'
import { Tab, TabPanel, Tabs, TabsList } from '@mattymroz/tessera/tabs'
import { Text } from '@mattymroz/tessera/text'
import { useRef, useState } from 'react'
import { Bench } from '../bench'
import { Blueprint, Dot, Formula, Label, Ring, Square, Term } from '../blueprint'
import { Painted, Scope, type Paint } from '../paint'
import { DrawingBoard } from '../stage'
import { Steps } from '../steps'
import { useReading } from '../use-reading'
import { closedCurve, cornerOf, pixelsOf, shown, type Corner } from './corners'

// ── Constants ─────────────────────────────────────────────────────────────────

const ZOOM = 5
const RADIUS = { min: 2, max: 14, start: 9 }
const CIRCLE = 2

const STEPS = [
  { title: 'Square', text: 'Put a square at the foot of the tab. Its side is r, the corner of the tab.' },
  { title: 'Circle', text: 'Draw a circle with the same r. Its centre is the far top corner of the square.' },
  { title: 'Subtract', text: 'Take the circle out of the square. What stays is the foot.' },
  { title: 'Flip', text: 'Flip it for the other side.' },
  { title: 'Line', text: 'The line runs along the same circles, so it never breaks. The tab, its feet and the sheet all have one r.' },
] as const

const [CIRCLED, SUBTRACTED, FLIPPED, LINED] = [1, 2, 3, 4]

const SHEET: Paint = {
  borderWidth: '--ts-shape-stroke',
  borderStyle: 'solid',
  borderColor: '--ts-color-opaque-separator',
  borderRadius: '--ts-shape-folder',
  background: '--ts-depth-raised-bg',
}

const TAB: Paint = {
  borderBlockStartWidth: '--ts-shape-stroke',
  borderInlineWidth: '--ts-shape-stroke',
  borderBlockStartStyle: 'solid',
  borderInlineStyle: 'solid',
  borderColor: '--ts-color-opaque-separator',
  borderTopLeftRadius: '--ts-shape-folder',
  borderTopRightRadius: '--ts-shape-folder',
  background: '--ts-depth-raised-bg',
}

const FEET = {
  start: { place: 'right-[calc(100%-1px)]', background: '--ts-shape-foot-start' },
  end: { place: 'left-[calc(100%-1px)]', background: '--ts-shape-foot-end' },
} as const

// ── Reading ───────────────────────────────────────────────────────────────────

type Folder = { readonly tab: Corner; readonly sheet: Corner; readonly line: number; readonly plate: number; readonly gap: number }

function readFolder(host: HTMLElement): Folder | undefined {
  const tab = host.querySelector('[data-layer="tab"]')
  const sheet = host.querySelector('[data-layer="sheet"]')
  const plate = host.querySelector('[data-probe="plate"]')
  const gap = host.querySelector('[data-probe="gap"]')
  if (!tab || !sheet || !plate || !gap) return undefined
  return { tab: cornerOf(tab, host), sheet: cornerOf(sheet, host), line: pixelsOf(sheet, 'border-top-width') * ZOOM, plate: pixelsOf(plate, 'width'), gap: pixelsOf(gap, 'width') }
}

// ── Drawing ───────────────────────────────────────────────────────────────────

function convexCorners({ x, y, width, height, radius }: Corner, count: 2 | 4) {
  const corners = [
    { x: x + radius, y: y + radius },
    { x: x + width - radius, y: y + radius },
    { x: x + radius, y: y + height - radius },
    { x: x + width - radius, y: y + height - radius },
  ]
  return corners.slice(0, count)
}

function Circles({ reading: { tab, sheet, line }, step }: { readonly reading: Folder; readonly step: number }) {
  const r = tab.radius
  const floor = sheet.y + line
  const right = { x: tab.x + tab.width - line + r, y: floor - r }
  const left = { x: tab.x + line - r, y: floor - r }
  const feet = step >= FLIPPED ? [right, left] : [right]
  return (
    <Blueprint>
      {step < FLIPPED && <Square x={right.x - r} y={right.y} size={r} hue="gap" />}
      {step >= CIRCLED &&
        feet.map((center) => (
          <g key={center.x}>
            <Ring d={closedCurve(center, r, CIRCLE)} hue="outer" />
            <Dot at={center} hue="outer" />
          </g>
        ))}
      {step === LINED && [...convexCorners(tab, 2), ...convexCorners(sheet, 4)].map((center) => <Ring key={`${center.x} ${center.y}`} d={closedCurve(center, r, CIRCLE)} hue="inner" />)}
      <Label at={step === 0 ? { x: right.x + 12, y: right.y + r / 2 } : { x: right.x, y: right.y - 14 }} hue={step === 0 ? 'gap' : 'outer'} {...(step === 0 ? { anchor: 'start' as const } : {})}>
        {shown(r / ZOOM)}
      </Label>
    </Blueprint>
  )
}

function Foot({ side }: { readonly side: keyof typeof FEET }) {
  const { place, background } = FEET[side]
  return <Painted className={`absolute bottom-0 ${place}`} paint={{ width: '--ts-shape-foot', height: '--ts-shape-folder', background, color: '--ts-depth-raised-bg' }} />
}

function Plates({ step }: { readonly step: number }) {
  return (
    <div className="flex flex-col items-center">
      <Scope data-layer="tab" className="relative z-1 -mb-px box-border h-7 w-8" paint={TAB}>
        {step >= SUBTRACTED && <Foot side="end" />}
        {step >= FLIPPED && <Foot side="start" />}
      </Scope>
      <Scope data-layer="sheet" className="box-border h-6 w-21" paint={SHEET} />
      <Painted hidden data-probe="plate" paint={{ width: '--ts-shape-folder-inner' }} />
      <Painted hidden data-probe="gap" paint={{ width: '--ts-size-wrap' }} />
    </div>
  )
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function FolderTab() {
  const board = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(SUBTRACTED)
  const [radius, setRadius] = useState(RADIUS.start)
  const reading = useReading(board, readFolder)
  const values = { '--ts-shape-folder': `${radius}px`, ...(step < LINED ? { '--ts-color-opaque-separator': 'var(--ts-depth-raised-bg)' } : {}) }

  return (
    <Bench
      drawing={
        <DrawingBoard ref={board}>
          <Scope zoom={ZOOM} data-corners="full" values={values} className="flex justify-center pt-3">
            <Plates step={step} />
          </Scope>
          {reading && <Circles reading={reading} step={step} />}
        </DrawingBoard>
      }
    >
      <Steps label="Steps of the foot" steps={STEPS} step={step} onStepChange={setStep} />
      <Slider label="Corner r" min={RADIUS.min} max={RADIUS.max} value={radius} onValueChange={setRadius} format={(value) => `${value} px`} />
      {reading && (
        <Formula name="Hover plate inside a tab: r minus the gap">
          <Term hue="outer">{radius}</Term>
          {` − ${shown(reading.gap)} = ${shown(reading.plate)}`}
        </Formula>
      )}
      <div className="flex flex-col gap-group">
        <Text variant="description">The real tabs</Text>
        <Tabs defaultValue="notes">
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
    </Bench>
  )
}
