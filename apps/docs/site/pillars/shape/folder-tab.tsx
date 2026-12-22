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
const AWAY = { min: 0, max: 26, start: 26 }
const CIRCLE = 2
const ASIDE = 14
const ROOM_FOR_LABEL = 26
const NEAR = { '--ts-shape-folder': 'var(--_near)' }

const STEPS = [
  { title: 'Square', text: 'Put a square at the foot of the tab. Its side is r, the corner of the tab.' },
  { title: 'Circle', text: 'Draw a circle with the same r. Its centre is the far top corner of the square.' },
  { title: 'Subtract', text: 'Take the circle out of the square. What stays is the foot.' },
  { title: 'Flip', text: 'Flip it for the other side.' },
  { title: 'Line', text: 'The line follows the same circles, so it never breaks. The tab, its feet and the sheet share one r.' },
] as const

const [CIRCLED, SUBTRACTED, FLIPPED, LINED] = [1, 2, 3, 4]

const SHEET: Paint = {
  borderWidth: '--ts-shape-stroke',
  borderStyle: 'solid',
  borderColor: '--ts-color-opaque-separator',
  borderTopLeftRadius: '--_near',
  borderTopRightRadius: '--ts-shape-folder',
  borderBottomLeftRadius: '--ts-shape-folder',
  borderBottomRightRadius: '--ts-shape-folder',
  background: '--_plate',
}

const TAB: Paint = {
  borderBlockStartWidth: '--ts-shape-stroke',
  borderInlineWidth: '--ts-shape-stroke',
  borderBlockStartStyle: 'solid',
  borderInlineStyle: 'solid',
  borderColor: '--ts-color-opaque-separator',
  borderTopLeftRadius: '--ts-shape-folder',
  borderTopRightRadius: '--ts-shape-folder',
  background: '--_plate',
  marginInlineStart: '--_away',
}

const FOOT: Paint = { width: '--ts-shape-foot', height: '--ts-shape-folder', color: '--_foot' }
const FEET: Readonly<Record<'start' | 'end', Paint>> = {
  start: { ...FOOT, right: '--_beside', background: '--ts-shape-foot-start' },
  end: { ...FOOT, left: '--_beside', background: '--ts-shape-foot-end' },
}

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

type Circle = { readonly x: number; readonly y: number; readonly r: number }

function bumpsOf(tab: Corner, sheet: Corner): readonly Circle[] {
  const r = tab.radius
  const near = sheet.radius
  const [right, bottom] = [sheet.x + sheet.width, sheet.y + sheet.height]
  return [
    { x: tab.x + r, y: tab.y + r, r },
    { x: tab.x + tab.width - r, y: tab.y + r, r },
    { x: sheet.x + near, y: sheet.y + near, r: near },
    { x: right - r, y: sheet.y + r, r },
    { x: sheet.x + r, y: bottom - r, r },
    { x: right - r, y: bottom - r, r },
  ]
}

function Circles({ reading: { tab, sheet, line }, step }: { readonly reading: Folder; readonly step: number }) {
  const r = tab.radius
  const near = sheet.radius
  const floor = tab.y + tab.height
  const right = { x: tab.x + tab.width - line + r, y: floor - r, r }
  const left = { x: tab.x + line - near, y: floor - near, r: near }
  const feet = step >= FLIPPED ? [right, left] : [right]
  const drawn = (circle: Circle) => circle.r > 0
  return (
    <Blueprint>
      {step < FLIPPED && <Square x={right.x - r} y={right.y} size={r} hue="gap" filled={step < SUBTRACTED} />}
      {step >= CIRCLED &&
        feet.filter(drawn).map((foot) => (
          <g key={foot === right ? 'right' : 'left'}>
            <Ring d={closedCurve(foot, foot.r, CIRCLE)} hue="outer" />
            <Dot at={foot} hue="outer" />
          </g>
        ))}
      {step === LINED &&
        bumpsOf(tab, sheet)
          .filter(drawn)
          .map((bump) => <Ring key={`${bump.x} ${bump.y}`} d={closedCurve(bump, bump.r, CIRCLE)} hue="inner" />)}
      <Label
        at={step === 0 ? { x: right.x + ASIDE, y: right.y + r / 2 } : { x: right.x, y: right.y - (r > ROOM_FOR_LABEL ? ASIDE : r + ASIDE) }}
        hue={step === 0 ? 'gap' : 'outer'}
        {...(step === 0 ? { anchor: 'start' as const } : {})}
      >
        {shown(r / ZOOM)}
      </Label>
      {step >= FLIPPED && near > 0 && (
        <Label at={{ x: left.x, y: left.y - (near > ROOM_FOR_LABEL ? ASIDE : near + ASIDE) }} hue="outer">
          {shown(near / ZOOM)}
        </Label>
      )}
    </Blueprint>
  )
}

function Foot({ side }: { readonly side: keyof typeof FEET }) {
  return <Painted className="absolute bottom-0" values={{ '--_beside': 'calc(100% - var(--ts-shape-stroke))' }} paint={FEET[side]} />
}

function Plates({ step, joined }: { readonly step: number; readonly joined: boolean }) {
  return (
    <div className="flex flex-col items-start">
      <Scope data-layer="tab" className="relative z-1 -mb-px box-border h-7 w-8" paint={TAB}>
        {step >= SUBTRACTED && <Foot side="end" />}
        {step >= FLIPPED && !joined && (
          <Scope data-corners="full" values={NEAR} className="absolute inset-0">
            <Foot side="start" />
          </Scope>
        )}
        <Painted className="absolute inset-x-0 -bottom-[0.2px] block h-0.5" paint={{ background: '--_plate' }} />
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
  const [away, setAway] = useState(AWAY.start)
  const reading = useReading(board, readFolder)
  const lined = step === LINED
  const colors = { '--_plate': 'var(--ts-color-opaque-separator)', '--_foot': `var(${lined ? '--ts-color-opaque-separator' : '--ts-color-code-string'})` }
  const line = lined ? { '--ts-color-opaque-separator': 'var(--ts-color-tertiary-label)' } : { '--ts-color-opaque-separator': 'var(--_foot)', '--ts-shape-stroke': '0px' }

  return (
    <Bench
      drawing={
        <DrawingBoard ref={board}>
          <Scope values={colors} className="isolate">
            <Scope
              zoom={ZOOM}
              data-corners="full"
              values={{ ...line, '--ts-shape-folder': `${radius}px`, '--_away': `${away}px`, '--_near': 'min(var(--ts-shape-folder), var(--_away) / 2)' }}
              className="flex justify-center pt-3"
            >
              <Plates step={step} joined={away === 0} />
            </Scope>
          </Scope>
          {reading && <Circles reading={reading} step={step} />}
        </DrawingBoard>
      }
    >
      <Steps steps={STEPS} step={step} onStepChange={setStep} />
      <Slider label="Corner r" min={RADIUS.min} max={RADIUS.max} value={radius} onValueChange={setRadius} format={(value) => `${value} px`} />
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
      {reading && (
        <div className="flex flex-col gap-group">
          <Formula name="Close to the edge two arcs share the room">
            {`min(`}
            <Term hue="outer">{radius}</Term>
            {`, ${away} / 2) = ${shown(reading.sheet.radius / ZOOM)}`}
          </Formula>
          <Formula name="Hover plate inside a tab: r minus the gap">
            <Term hue="outer">{radius}</Term>
            {` − ${shown(reading.gap)} = ${shown(reading.plate)}`}
          </Formula>
        </div>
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
