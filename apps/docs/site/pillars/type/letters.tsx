'use client'

import { Slider } from '@mattymroz/tessera/slider'
import { Text } from '@mattymroz/tessera/text'
import { useRef, useState } from 'react'
import { Bench } from '../bench'
import { Blueprint, Dot, Formula, Label, Line, Outline, Term } from '../blueprint'
import { Painted } from '../paint'
import { pixelsOf, shown } from '../shape/corners'
import { DrawingBoard } from '../stage'
import { useReading } from '../use-reading'
import { BY_SIZE, MOST, signed, spacingAt, spacingOf } from './spacing'

// ── Constants ─────────────────────────────────────────────────────────────────

const WORDS = 'Winter light'
const LADDER = [
  { title: 'Smallest label', variant: 'label', size: 'xs' },
  { title: 'Small label', variant: 'label', size: 'sm' },
  { title: 'Description', variant: 'description', size: undefined },
  { title: 'Text', variant: undefined, size: undefined },
  { title: 'Title', variant: 'title', size: undefined },
  { title: 'Screen title', variant: 'screen-title', size: undefined },
  { title: 'Display', variant: 'display', size: undefined },
  { title: 'Hero', variant: 'hero', size: undefined },
] as const
const START = LADDER.findIndex(({ title }) => title === 'Display')
const DRAWN = { '--_grow': 'scale(tan(atan2(100cqi, 5.7em)))', '--_cut': 'trim-both cap alphabetic' }
const TAIL = 0.24
const ASIDE = 6
const NAME = { over: 16, under: 30 }
const GRAPH = { left: 32, right: 32, top: 116, bottom: 24, from: 9, to: 56, high: 1 }
const STEPS = 48
const NEAR = { across: 8, down: 14, line: 12 }

// ── Reading ───────────────────────────────────────────────────────────────────

type Row = { readonly letters: readonly number[]; readonly top: number; readonly bottom: number; readonly tail: number; readonly share: number }

type Reading = { readonly width: number; readonly height: number; readonly size: number; readonly text: number; readonly now: Row; readonly bySize: Row }

function readRow(line: Element, origin: DOMRect): Row {
  const box = line.getBoundingClientRect()
  const letters = line.firstChild
  const range = document.createRange()
  const starts = Array.from(WORDS, (letter, index) => {
    if (!letters || letter === ' ') return undefined
    range.setStart(letters, index)
    range.setEnd(letters, index + 1)
    return range.getBoundingClientRect().left - origin.left
  })
  const zoom = box.width / Number.parseFloat(getComputedStyle(line).width) || 1
  return {
    letters: starts.filter((start) => start !== undefined),
    top: box.top - origin.top,
    bottom: box.bottom - origin.top,
    tail: pixelsOf(line, 'font-size') * zoom * TAIL,
    share: spacingOf(line),
  }
}

function readLines(host: HTMLElement): Reading | undefined {
  const [now, bySize] = ['now', 'by-size'].map((name) => host.querySelector(`[data-line="${name}"]`))
  if (!now || !bySize) return undefined
  const origin = host.getBoundingClientRect()
  return {
    width: origin.width,
    height: origin.height,
    size: pixelsOf(bySize, 'font-size'),
    text: pixelsOf(host, '--ts-type-body-size'),
    now: readRow(now, origin),
    bySize: readRow(bySize, origin),
  }
}

// ── Drawing ───────────────────────────────────────────────────────────────────

function Shifts({ now, bySize }: Reading) {
  const [from, to] = [now.bottom + now.tail, bySize.top - ASIDE]
  const left = now.letters[0] ?? 0
  return (
    <Blueprint>
      <Label at={{ x: left, y: now.top - NAME.over }} hue="ink" anchor="start">
        Now
      </Label>
      {now.letters.map((x, index) => (
        <Line key={index} from={{ x, y: from }} to={{ x: bySize.letters[index] ?? x, y: to }} hue="gap" />
      ))}
      <Label at={{ x: left, y: bySize.bottom + NAME.under }} hue="gap" anchor="start">
        By size
      </Label>
    </Blueprint>
  )
}

function Curve({ width, height, size, text, bySize }: Reading) {
  const [left, right, top, bottom] = [GRAPH.left, width - GRAPH.right, height - GRAPH.top, height - GRAPH.bottom]
  const x = (pixels: number) => left + ((pixels - GRAPH.from) / (GRAPH.to - GRAPH.from)) * (right - left)
  const y = (share: number) => top + ((GRAPH.high - share) / (GRAPH.high + MOST)) * (bottom - top)
  const points = Array.from({ length: STEPS + 1 }, (_, step) => {
    const pixels = GRAPH.from + (step / STEPS) * (GRAPH.to - GRAPH.from)
    return `${x(pixels).toFixed(1)} ${y(spacingAt(pixels, text)).toFixed(1)}`
  })
  const here = { x: x(size), y: y(bySize.share) }
  const airy = bySize.share > 0
  return (
    <Blueprint>
      <Line from={{ x: left, y: y(0) }} to={{ x: right, y: y(0) }} hue="ink" />
      <Label at={{ x: right - NEAR.across, y: y(0) + NEAR.line }} hue="ink" anchor="end">
        0%
      </Label>
      <Outline d={`M${points.join('L')}`} hue="gap" />
      <Line from={{ x: here.x, y: y(0) }} to={here} hue="gap" />
      <Dot at={here} hue="gap" />
      <Label at={{ x: here.x + (airy ? NEAR.across : -NEAR.across), y: here.y + (airy ? 0 : NEAR.down) }} hue="gap" anchor={airy ? 'start' : 'end'}>
        {`${signed(bySize.share, 1)}%`}
      </Label>
      <Label at={{ x: Math.min(here.x, right - NEAR.across) - NEAR.across, y: y(0) + (airy ? NEAR.line : -NEAR.line) }} hue="size" anchor="start">
        {`${shown(size)} px`}
      </Label>
    </Blueprint>
  )
}

function Sums({ size, text, now, bySize }: Reading) {
  return (
    <div className="flex flex-col gap-group">
      <Formula name="By size, as a share of the size">
        {`${MOST}% × (e^(1 − `}
        <Term hue="size">{shown(size)}</Term>
        {` / ${shown(text)}) − 1) = `}
        <Term hue="gap">{`${signed(bySize.share, 1)}%`}</Term>
      </Formula>
      <Formula name="Between two letters">
        <Term hue="gap">{`${signed((size * bySize.share) / 100, 2)} px`}</Term>
      </Formula>
      <Formula name="Now">{`${signed(now.share, 1)}%`}</Formula>
    </div>
  )
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function Letters() {
  const board = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(START)
  const reading = useReading(board, readLines)
  const role = LADDER[step]
  return (
    <Bench
      drawing={
        <DrawingBoard ref={board}>
          <div className="@container absolute inset-x-8 top-10 h-44">
            <Painted
              data-line="now"
              data-recipe="text"
              data-variant={role?.variant}
              data-size={role?.size}
              className="absolute top-0 left-0 w-max origin-top-left whitespace-nowrap"
              values={DRAWN}
              paint={{ transform: '--_grow', textBox: '--_cut' }}
            >
              {WORDS}
            </Painted>
            <Painted
              data-line="by-size"
              data-typeset="inter"
              data-recipe="text"
              data-variant={role?.variant}
              data-size={role?.size}
              className="absolute bottom-0 left-0 w-max origin-bottom-left whitespace-nowrap"
              values={{ ...DRAWN, ...BY_SIZE }}
              paint={{ transform: '--_grow', textBox: '--_cut', letterSpacing: '--ts-type-tracking' }}
            >
              {WORDS}
            </Painted>
          </div>
          {reading && (
            <>
              <Shifts {...reading} />
              <Curve {...reading} />
            </>
          )}
        </DrawingBoard>
      }
    >
      <Slider label="Role" min={0} max={LADDER.length - 1} value={step} onValueChange={setStep} format={(value) => LADDER[value]?.title ?? ''} />
      {reading && <Sums {...reading} />}
      <Text as="p">All sizes are drawn equally large, so you see only the space between letters. The size of the text stays at zero. Smaller letters get air, larger ones move closer.</Text>
    </Bench>
  )
}
