'use client'

import { Slider } from '@mattymroz/tessera/slider'
import { Text } from '@mattymroz/tessera/text'
import { useRef, useState } from 'react'
import { Bench } from '../bench'
import { Blueprint, Formula, Label, Ruler, Term } from '../blueprint'
import { Scope, type Paint } from '../paint'
import { cornerOf, shown, type Corner } from '../shape/corners'
import { DrawingBoard } from '../stage'
import { useReading } from '../use-reading'
import { DENSITIES, DENSITY_TITLES } from './densities'

// ── Constants ─────────────────────────────────────────────────────────────────

const START = DENSITIES.indexOf('compact')
const ASIDE = 12
const LARGEST = 'scale(clamp(1, tan(atan2(100cqi, 180px)), 2.3))'
const CARD: Paint = { padding: '--ts-space-card', background: '--ts-depth-raised-bg', boxShadow: '--ts-depth-raised-shadow', borderRadius: '--ts-space-card' }
const LETTERS = ['A', 'B', 'C', 'D'] as const

// ── Reading ───────────────────────────────────────────────────────────────────

type Distances = { readonly card: Corner; readonly boxes: readonly Corner[] }

function readDistances(host: HTMLElement): Distances | undefined {
  const card = host.querySelector('[data-layer="card"]')
  return card ? { card: cornerOf(card, host), boxes: Array.from(host.querySelectorAll('[data-layer="box"]'), (box) => cornerOf(box, host)) } : undefined
}

// ── Drawing ───────────────────────────────────────────────────────────────────

const middleOf = ({ x, width }: Corner) => x + width / 2

function Rulers({ card, boxes }: Distances) {
  const [first, second, third] = boxes
  if (!first || !second || !third) return null
  const [pair, group] = [middleOf(first) - ASIDE, middleOf(first) - ASIDE]
  const { zoom } = first
  const end = card.y + card.height / 2
  const measures = [
    { hue: 'gap', x: pair, from: first.y + first.height, to: second.y },
    { hue: 'inner', x: group, from: second.y + second.height, to: third.y },
    { hue: 'outer', x: pair, from: card.y, to: first.y },
  ] as const
  return (
    <Blueprint>
      {measures.map(({ hue, x, from, to }) => (
        <g key={hue}>
          <Ruler from={{ x, y: from }} to={{ x, y: to }} hue={hue} />
          <Label at={{ x: x + ASIDE, y: (from + to) / 2 }} hue={hue} anchor="start">
            {shown((to - from) / zoom)}
          </Label>
        </g>
      ))}
      <Ruler from={{ x: card.x, y: end }} to={{ x: first.x, y: end }} hue="outer" />
      <Label at={{ x: (card.x + first.x) / 2, y: end - ASIDE }} hue="outer">
        {shown((first.x - card.x) / zoom)}
      </Label>
    </Blueprint>
  )
}

function Box({ letter }: { readonly letter: (typeof LETTERS)[number] }) {
  return (
    <Scope data-layer="box" className="flex h-4 w-28 items-center justify-end px-1" paint={{ background: '--ts-color-quaternary-label', borderRadius: '--ts-shape-joint' }}>
      <Text variant="description">{letter}</Text>
    </Scope>
  )
}

function Sums({ card, boxes: [first, second, third] }: Distances) {
  if (!first || !second || !third) return null
  const { zoom } = first
  const pair = shown((second.y - first.y - first.height) / zoom)
  const group = shown((third.y - second.y - second.height) / zoom)
  return (
    <div className="flex flex-col gap-group">
      <Formula name="In a pair: inset">
        <Term hue="gap">{pair}</Term>
      </Formula>
      <Formula name="Between the pairs of a group: group">
        <Term hue="gap">{pair}</Term>
        {' × 2 = '}
        <Term hue="inner">{group}</Term>
      </Formula>
      <Formula name="Around the group: card">
        <Term hue="inner">{group}</Term>
        {' × 2 = '}
        <Term hue="outer">{shown((first.y - card.y) / zoom)}</Term>
      </Formula>
    </div>
  )
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function Doubling() {
  const board = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(START)
  const reading = useReading(board, readDistances)
  return (
    <Bench
      drawing={
        <DrawingBoard ref={board}>
          <div className="@container absolute inset-0 grid place-items-center">
            <div className="isolate" style={{ transform: LARGEST }}>
              <Scope data-layer="card" data-density={DENSITIES[step]} paint={CARD} className="flex flex-col gap-group">
                {[LETTERS.slice(0, 2), LETTERS.slice(2)].map((pair) => (
                  <div key={pair.join('')} className="flex flex-col gap-inset">
                    {pair.map((letter) => (
                      <Box key={letter} letter={letter} />
                    ))}
                  </div>
                ))}
              </Scope>
            </div>
          </div>
          {reading && <Rulers {...reading} />}
        </DrawingBoard>
      }
    >
      <Slider label="Density" min={0} max={DENSITIES.length - 1} value={step} onValueChange={setStep} format={(value) => DENSITY_TITLES[DENSITIES[value] ?? 'compact']} />
      {reading && <Sums {...reading} />}
      <Text as="p">A and B stand close, so you read them as one thing. Nobody had to draw a line.</Text>
    </Bench>
  )
}
