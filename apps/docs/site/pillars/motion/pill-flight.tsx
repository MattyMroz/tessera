'use client'

import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { useEffect, useRef, useState } from 'react'
import { Bench } from '../bench'
import { Area, Blueprint, Formula, Label, Outline, Term } from '../blueprint'
import { OptionSwitch } from '../option-switch'
import { DrawingBoard } from '../stage'
import { SwapText } from '../swap-text'
import { useReading } from '../use-reading'
import { timeOf } from './times'

// ── Constants ─────────────────────────────────────────────────────────────────

const FIRST = '1'
const LAST = '4'
const COLUMNS = [FIRST, '2', '3', LAST]
const FIRST_FLIGHT = 700
const PIXELS_PER_MILLISECOND = 0.5
const LINES = [0, 100, 200, 300, 400]
const DROP = 20
const KINDS = { stretch: 'Stretch', glide: 'Glide', bounce: 'Bounce' } as const
const TEXTS = {
  stretch: 'The front edge arrives first and the back edge catches up, so the pill grows on the way.',
  glide: 'Both edges move together, so the pill keeps its shape.',
  bounce: 'Goes a little past the target and comes back, but never out of the track.',
}
const TIMES = {
  lead: '--ts-motion-duration-lead',
  trail: '--ts-motion-duration-trail',
  climb: '--ts-motion-duration-climb',
  followLead: '--ts-motion-duration-follow-lead',
  followTrail: '--ts-motion-duration-follow-trail',
  followClimb: '--ts-motion-duration-follow-climb',
} as const

type Kind = keyof typeof KINDS

function isKind(name: string): name is Kind {
  return Object.hasOwn(KINDS, name)
}

// ── Readings ──────────────────────────────────────────────────────────────────

type Flight = { readonly duration: number; readonly top: number; readonly start: readonly number[]; readonly end: readonly number[] }

function shiftsOf(piece: Element | null | undefined): readonly number[] | undefined {
  const effect = piece?.getAnimations()[0]?.effect
  return effect instanceof KeyframeEffect ? effect.getKeyframes().map(({ translate }) => Number.parseFloat(String(translate))) : undefined
}

function readFlight(board: HTMLElement): Flight | undefined {
  const pill = board.querySelector('[data-recipe="indicator"][data-variant="raised"]')
  const [frame, fill] = ['frame', 'fill'].map((slot) => pill?.querySelector(`[data-slot="${slot}"]`))
  const [held, given] = [shiftsOf(frame), shiftsOf(fill)]
  const duration = frame?.getAnimations()[0]?.effect?.getComputedTiming().duration
  if (!pill || !held || !given || typeof duration !== 'number') return undefined
  const [origin, track, box] = [board, pill.parentElement ?? pill, pill].map((element) => element.getBoundingClientRect())
  if (!origin || !track || !box) return undefined
  return {
    duration,
    top: track.bottom - origin.top + DROP,
    start: held.map((shift, index) => box.left - origin.left + shift + (given[index] ?? 0)),
    end: held.map((shift) => box.right - origin.left + shift),
  }
}

function readTimes(board: HTMLElement): Readonly<Record<keyof typeof TIMES, number>> {
  const scope = board.querySelector('[data-sliding]') ?? board
  return Object.fromEntries(Object.entries(TIMES).map(([name, value]) => [name, timeOf(scope, value)])) as Record<keyof typeof TIMES, number>
}

// ── Drawing ───────────────────────────────────────────────────────────────────

function Trail({ duration, top, start, end }: Flight) {
  const y = (index: number) => top + (index / (start.length - 1)) * duration * PIXELS_PER_MILLISECOND
  const line = (edge: readonly number[]) => edge.map((x, index) => `${x.toFixed(1)} ${y(index).toFixed(1)}`)
  const forward = (end.at(-1) ?? 0) >= (end[0] ?? 0)
  const [front, back] = forward ? [end, start] : [start, end]
  const left = Math.min(...start) - DROP
  return (
    <Blueprint>
      <Area d={`M${line(start).join('L')}L${line(end).toReversed().join('L')}Z`} hue="ink" />
      <Outline d={`M${line(front).join('L')}`} hue="outer" />
      <Outline d={`M${line(back).join('L')}`} hue="inner" />
      {LINES.filter((time) => time <= duration).map((time) => (
        <Label key={time} at={{ x: left, y: top + time * PIXELS_PER_MILLISECOND }} hue="ink" anchor="end">
          {time}
        </Label>
      ))}
    </Blueprint>
  )
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function PillFlight() {
  const board = useRef<HTMLDivElement>(null)
  const [kind, setKind] = useState<Kind>('stretch')
  const [value, setValue] = useState(FIRST)
  const [flight, setFlight] = useState<Flight>()
  const times = useReading(board, readTimes)

  useEffect(() => {
    const first = setTimeout(() => setValue(LAST), FIRST_FLIGHT)
    return () => clearTimeout(first)
  }, [])

  useEffect(() => {
    const seen = setTimeout(() => setFlight((before) => (board.current ? readFlight(board.current) : undefined) ?? before))
    return () => clearTimeout(seen)
  }, [value])

  return (
    <Bench
      drawing={
        <DrawingBoard ref={board}>
          <div data-sliding={kind} className="flex justify-center px-10 pt-8">
            <div className="grid w-72 max-w-full">
              <ToggleGroup aria-label="Columns" value={value} onValueChange={setValue}>
                {COLUMNS.map((column) => (
                  <ToggleGroupItem key={column} value={column}>
                    {column}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          </div>
          {flight && <Trail {...flight} />}
        </DrawingBoard>
      }
    >
      <OptionSwitch
        label="Kind"
        options={KINDS}
        value={kind}
        onValueChange={(name) => {
          if (!isKind(name)) return
          setKind(name)
          setValue(value === LAST ? FIRST : LAST)
        }}
      />
      <SwapText texts={TEXTS} shown={kind} />
      {times && (
        <div className="flex flex-col gap-group">
          <Formula name="In a row: front edge, back edge">
            <Term hue="outer">{`${times.lead} ms`}</Term>
            {', '}
            <Term hue="inner">{`${times.trail} ms`}</Term>
          </Formula>
          <Formula name="The hover is quicker">{`${times.followLead} ms, ${times.followTrail} ms`}</Formula>
          <Formula name="In a list the pill travels in one piece">{`${times.climb} ms, hover ${times.followClimb} ms`}</Formula>
        </div>
      )}
      <Text as="p">Press an option and read the drawing from the top down: it is the way of both edges, in ms. A new target in the middle of a flight keeps the place and the speed, so nothing jumps.</Text>
    </Bench>
  )
}
