'use client'

import { Slider } from '@mattymroz/tessera/slider'
import { Switch } from '@mattymroz/tessera/switch'
import { useRef, useState } from 'react'
import { Bench } from '../bench'
import { Area, Blueprint, Formula, Label, Line, Ruler, Term } from '../blueprint'
import { Painted, Scope, type Paint } from '../paint'
import { cornerOf, pixelsOf, shown, type Corner } from '../shape/corners'
import { DrawingBoard } from '../stage'
import { SwapText } from '../swap-text'
import { useReading } from '../use-reading'
import { ROLES } from './roles'

// ── Constants ─────────────────────────────────────────────────────────────────

const LADDER = ROLES.filter(({ title }) => ['Description', 'Text', 'Title', 'Screen title', 'Display'].includes(title)).toReversed()
const START = LADDER.findIndex(({ title }) => title === 'Screen title')
const LARGEST = 'scale(clamp(1, tan(atan2(100cqi, 124px)), 3.8))'
const ASIDE = 14
const PLATE: Paint = { padding: '--ts-space-card', background: '--ts-depth-raised-bg', boxShadow: '--ts-depth-raised-shadow', borderRadius: '--ts-space-group' }
const CUT = { '--_cut': 'trim-both cap alphabetic' }
const WHOLE = { '--_cut': 'normal' }
const TEXTS = {
  cut: 'The distance above the text is the same as the one beside it, for every role.',
  whole: 'Every line brings air of its own. It adds up with the distance, so the text hangs too low.',
}

// ── Reading ───────────────────────────────────────────────────────────────────

type Letters = { readonly plate: Corner; readonly text: Corner; readonly caps: Corner; readonly line: number }

function readLetters(host: HTMLElement): Letters | undefined {
  const plate = host.querySelector('[data-layer="plate"]')
  const text = host.querySelector('[data-layer="text"]')
  const caps = host.querySelector('[data-layer="caps"]')
  if (!plate || !text || !caps) return undefined
  return { plate: cornerOf(plate, host), text: cornerOf(text, host), caps: cornerOf(caps, host), line: pixelsOf(text, 'line-height') }
}

// ── Drawing ───────────────────────────────────────────────────────────────────

function Distances({ plate, text, caps }: Letters) {
  const { zoom } = plate
  const [right, floor] = [text.x + text.width, caps.y + caps.height]
  const over = text.x + text.width / 4
  const air = caps.y - text.y
  const beside = caps.y + caps.height / 2
  const strips = [
    { y: text.y, height: air },
    { y: floor, height: text.y + text.height - floor },
  ].filter(({ height }) => height > 1)
  return (
    <Blueprint>
      {strips.map(({ y, height }) => (
        <Area key={y} d={`M${text.x} ${y}h${text.width}v${height}h${-text.width}Z`} hue="inner" />
      ))}
      {[caps.y, floor].map((y) => (
        <Line key={y} from={{ x: text.x - ASIDE, y }} to={{ x: right + ASIDE, y }} hue="size" />
      ))}
      <Ruler from={{ x: over, y: plate.y }} to={{ x: over, y: text.y }} hue="gap" />
      <Label at={{ x: over + ASIDE, y: (plate.y + text.y) / 2 }} hue="gap" anchor="start">
        {shown((text.y - plate.y) / zoom)}
      </Label>
      {air > 1 && (
        <Label at={{ x: over + ASIDE, y: text.y + air / 2 }} hue="inner" anchor="start">
          {shown(air / zoom)}
        </Label>
      )}
      <Ruler from={{ x: plate.x, y: beside }} to={{ x: text.x, y: beside }} hue="gap" />
      <Label at={{ x: (plate.x + text.x) / 2, y: beside + ASIDE }} hue="gap">
        {shown((text.x - plate.x) / zoom)}
      </Label>
    </Blueprint>
  )
}

function Sums({ plate, text, caps, line }: Letters) {
  const { zoom } = plate
  const tall = caps.height / zoom
  return (
    <div className="flex flex-col gap-group">
      <Formula name="Air in the line, above and below the capitals">
        {`${shown(line)} − `}
        <Term hue="size">{shown(tall)}</Term>
        {' = '}
        <Term hue="inner">{shown(line - tall)}</Term>
      </Formula>
      <Formula name="From the edge to the capitals">
        <Term hue="gap">{shown((text.y - plate.y) / zoom)}</Term>
        {caps.y - text.y > 1 && (
          <>
            {' + '}
            <Term hue="inner">{shown((caps.y - text.y) / zoom)}</Term>
            {` = ${shown((caps.y - plate.y) / zoom)}`}
          </>
        )}
      </Formula>
    </div>
  )
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function CapTrim() {
  const board = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(START)
  const [cut, setCut] = useState(true)
  const reading = useReading(board, readLetters)
  const role = LADDER[step]
  return (
    <Bench
      drawing={
        <DrawingBoard ref={board}>
          <div className="@container absolute inset-0 grid place-items-center">
            <div className="isolate" style={{ transform: LARGEST }}>
              <Scope data-layer="plate" paint={PLATE}>
                <Scope data-layer="text" data-recipe="text" data-variant={role?.variant} values={cut ? CUT : WHOLE} paint={{ textBox: '--_cut' }} className="w-max">
                  Hello
                  <Painted data-layer="caps" className="inline-block w-0" values={{ '--_cap': '1cap' }} paint={{ height: '--_cap' }} />
                </Scope>
              </Scope>
            </div>
          </div>
          {reading && <Distances {...reading} />}
        </DrawingBoard>
      }
    >
      <Switch checked={cut} onCheckedChange={setCut}>
        Cut the line to its capitals
      </Switch>
      <Slider label="Role" min={0} max={LADDER.length - 1} value={step} onValueChange={setStep} format={(value) => LADDER[value]?.title ?? ''} />
      {reading && <Sums {...reading} />}
      <SwapText texts={TEXTS} shown={cut ? 'cut' : 'whole'} />
    </Bench>
  )
}
