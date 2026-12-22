'use client'

import { Badge } from '@mattymroz/tessera/badge'
import { Slider } from '@mattymroz/tessera/slider'
import { useRef, useState } from 'react'
import { Bench } from '../bench'
import { Blueprint, Label, Ruler } from '../blueprint'
import { Painted, Scope } from '../paint'
import { cornerOf, pixelsOf, shown, type Corner } from '../shape/corners'
import { DrawingBoard } from '../stage'
import { SwapText } from '../swap-text'
import { useReading } from '../use-reading'

// ── Constants ─────────────────────────────────────────────────────────────────

const GAP = { min: 0, max: 16, start: 8 }
const ASIDE = 14
const LARGEST = 'scale(clamp(1, tan(atan2(100cqi, 190px)), 2.4))'

// ── Reading ───────────────────────────────────────────────────────────────────

type Neighbours = { readonly controls: readonly Corner[]; readonly least: number }

function readNeighbours(host: HTMLElement): Neighbours | undefined {
  const probe = host.querySelector('[data-probe]')
  return probe ? { controls: Array.from(host.querySelectorAll('[data-recipe="control"]'), (control) => cornerOf(control, host)), least: pixelsOf(probe, 'width') } : undefined
}

// ── Drawing ───────────────────────────────────────────────────────────────────

function Seam({ controls: [first, second] }: Neighbours) {
  if (!first || !second) return null
  const y = first.y + first.height + ASIDE
  const [from, to] = [first.x + first.width, second.x]
  return (
    <Blueprint>
      <Ruler from={{ x: from, y }} to={{ x: to, y }} hue="gap" />
      <Label at={{ x: (from + to) / 2, y: y + ASIDE }} hue="gap">
        {shown((to - from) / first.zoom)}
      </Label>
    </Blueprint>
  )
}

function Buttons() {
  return ['Keep', 'Delete'].map((name) => (
    <span key={name} data-recipe="control" data-variant="soft">
      <span data-slot="label">{name}</span>
    </span>
  ))
}

// ── Bench ─────────────────────────────────────────────────────────────────────

export function NeverTouching() {
  const board = useRef<HTMLDivElement>(null)
  const [gap, setGap] = useState(GAP.start)
  const reading = useReading(board, readNeighbours)
  const least = reading?.least ?? 0
  const apart = gap >= least
  const texts = {
    apart: `Two things you can click stand at least ${shown(least)} px apart. A click never lands on the wrong one, and each keeps its own shape.`,
    touching: 'They touch. The eye reads one button, and a click on the seam may delete what you wanted to keep.',
  }
  return (
    <Bench
      drawing={
        <DrawingBoard ref={board}>
          <div className="@container absolute inset-0 grid place-items-center">
            <div className="isolate" style={{ transform: LARGEST }}>
              <Scope values={{ '--_gap': `${gap}px` }} paint={{ gap: '--_gap' }} className="flex">
                <Buttons />
              </Scope>
            </div>
          </div>
          <Painted hidden data-probe="least" paint={{ width: '--ts-space-segment' }} />
          {reading && <Seam {...reading} />}
        </DrawingBoard>
      }
    >
      <Slider label="Gap" min={GAP.min} max={GAP.max} value={gap} onValueChange={setGap} format={(value) => `${value} px`} />
      <div className="flex flex-col items-start gap-group">
        <Badge size="sm" tone={apart ? 'success' : 'danger'} dot>
          {apart ? 'Two buttons' : 'They touch'}
        </Badge>
        <SwapText texts={texts} shown={apart ? 'apart' : 'touching'} />
      </div>
    </Bench>
  )
}
