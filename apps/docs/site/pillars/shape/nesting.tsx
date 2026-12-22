'use client'

import { Alert } from '@mattymroz/tessera/alert'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Heading } from '@mattymroz/tessera/heading'
import { Input } from '@mattymroz/tessera/input'
import { Slider } from '@mattymroz/tessera/slider'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { useRef, useState } from 'react'
import { Scope } from '../paint'
import { useReading } from '../use-reading'
import { Versions } from '../versions'
import { cornerOf, pixelsOf, shown } from './corners'
import { CORNER_TITLES } from './titles'

// ── Constants ─────────────────────────────────────────────────────────────────

const RULES = ['step', 'smooth'] as const
const CORNERS = ['md', 'lg', 'full'] as const
const GAP = { min: 2, max: 40, start: 12 }
const GAPS = Array.from({ length: GAP.max - GAP.min + 1 }, (_, index) => GAP.min + index)
const STROKES = { step: 'var(--ts-color-code-number)', smooth: 'var(--ts-color-code-name)' } as const
const NAMES = { step: 'Now', smooth: 'Smooth' } as const
const PLOT = { height: 220, left: 28, right: 12, top: 16, bottom: 28 }
const TICK = 8

type Rule = (typeof RULES)[number]

type Point = { readonly distance: number; readonly corner: number }

// ── Chart ─────────────────────────────────────────────────────────────────────

type Curves = { readonly width: number; readonly curves: Readonly<Record<Rule, readonly Point[]>> }

function readCurves(host: HTMLElement): Curves {
  const curveOf = (rule: Rule) =>
    Array.from(host.querySelectorAll(`[data-probe="${rule}"]`), (outer) => {
      const inner = outer.firstElementChild
      return { distance: pixelsOf(outer, 'padding-top') + pixelsOf(outer, 'border-top-width'), corner: inner ? pixelsOf(inner, 'border-top-left-radius') : 0 }
    })
  return { width: host.clientWidth, curves: { step: curveOf('step'), smooth: curveOf('smooth') } }
}

function Probes() {
  return (
    <div hidden>
      {RULES.map((rule) => (
        <div key={rule} data-nesting={rule}>
          {GAPS.map((gap) => (
            <Scope key={gap} values={{ '--ts-space-dialog': `${gap}px` }}>
              <div data-probe={rule} data-recipe="surface" data-surface="" data-inset="dialog">
                <div data-recipe="surface" data-surface="" data-inset="card" />
              </div>
            </Scope>
          ))}
        </div>
      ))}
    </div>
  )
}

function ticksUpTo(most: number): number[] {
  return Array.from({ length: Math.floor(most / TICK) + 1 }, (_, index) => index * TICK)
}

function Chart({ gap }: { readonly gap: number }) {
  const host = useRef<HTMLDivElement>(null)
  const reading = useReading(host, readCurves)
  const all = reading ? RULES.flatMap((rule) => reading.curves[rule]) : []
  const [widest, tallest] = [Math.max(1, ...all.map(({ distance }) => distance)), Math.max(1, ...all.map(({ corner }) => corner))]
  const x = (distance: number) => PLOT.left + (distance / widest) * ((reading?.width ?? 0) - PLOT.left - PLOT.right)
  const y = (corner: number) => PLOT.height - PLOT.bottom - (corner / tallest) * (PLOT.height - PLOT.top - PLOT.bottom)
  const here = GAPS.indexOf(gap)

  return (
    <figure ref={host} className="relative flex flex-col gap-group">
      <Probes />
      <figcaption className="flex flex-wrap items-center gap-x-card gap-y-inset">
        <span data-recipe="text" data-variant="description">
          Corner of the card, by its distance from the window, in px
        </span>
        {RULES.map((rule) => (
          <span key={rule} className="flex items-center gap-inset">
            <svg aria-hidden="true" className="h-0.5 w-4">
              <rect width="100%" height="100%" fill={STROKES[rule]} />
            </svg>
            <span data-recipe="text" data-variant="description">
              {`${NAMES[rule]}: ${shown(reading?.curves[rule][here]?.corner ?? 0)}`}
            </span>
          </span>
        ))}
      </figcaption>
      <svg role="img" aria-label="With the rule of now the corner jumps, with the smooth one it changes step by step" width="100%" height={PLOT.height} fill="none">
        {reading && (
          <>
            {ticksUpTo(tallest).map((corner) => (
              <g key={corner}>
                <line x1={PLOT.left} x2={reading.width - PLOT.right} y1={y(corner)} y2={y(corner)} stroke="var(--ts-color-separator)" />
                <text x={PLOT.left - 8} y={y(corner)} textAnchor="end" dominantBaseline="central" fill="var(--ts-color-secondary-label)" fontSize="var(--ts-type-small-size)">
                  {corner}
                </text>
              </g>
            ))}
            {ticksUpTo(widest).map((distance) => (
              <text key={distance} x={x(distance)} y={PLOT.height - 8} textAnchor="middle" fill="var(--ts-color-secondary-label)" fontSize="var(--ts-type-small-size)">
                {distance}
              </text>
            ))}
            <line x1={x(reading.curves.step[here]?.distance ?? 0)} x2={x(reading.curves.step[here]?.distance ?? 0)} y1={PLOT.top} y2={PLOT.height - PLOT.bottom} stroke="var(--ts-color-tertiary-label)" />
            {RULES.map((rule) => (
              <polyline
                key={rule}
                points={reading.curves[rule].map(({ distance, corner }) => `${x(distance).toFixed(1)},${y(corner).toFixed(1)}`).join(' ')}
                stroke={STROKES[rule]}
                strokeWidth={2}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            ))}
            {RULES.map((rule) => {
              const point = reading.curves[rule][here]
              return point && <circle key={rule} cx={x(point.distance)} cy={y(point.corner)} r={5} fill={STROKES[rule]} stroke="var(--ts-color-background)" strokeWidth={2} />
            })}
          </>
        )}
      </svg>
    </figure>
  )
}

// ── Samples ───────────────────────────────────────────────────────────────────

const LAYERS = { Window: '[data-level="modal"]', card: '[data-component="card"]', field: '[data-variant="field"]', alert: '[data-component="alert"]' } as const

function readRadii(host: HTMLElement): string {
  const radii = Object.entries(LAYERS).map(([name, selector]) => {
    const element = host.querySelector(selector)
    return `${name} ${element ? shown(cornerOf(element, host).radius) : ''}`
  })
  return radii.join(', ')
}

function Nest({ rule, gap, corners }: { readonly rule: Rule; readonly gap: number; readonly corners: string }) {
  const host = useRef<HTMLDivElement>(null)
  const radii = useReading(host, readRadii)
  return (
    <div ref={host} data-corners={corners} data-nesting={rule} className="flex w-full flex-col items-center gap-card">
      <Scope
        data-recipe="surface"
        data-level="modal"
        data-surface=""
        data-inset="dialog"
        values={{ '--ts-space-dialog': `${gap}px` }}
        className="isolate flex w-80 max-w-full flex-col gap-card-small"
      >
        <Heading level={4}>Export</Heading>
        <Card>
          <CardHeader level={4} title="PDF" />
          <Input aria-label="File name" defaultValue="winter.pdf" />
          <Alert role="note">About 80 MB.</Alert>
        </Card>
      </Scope>
      <span data-recipe="text" data-variant="description" className="min-h-4">
        {radii}
      </span>
    </div>
  )
}

// ── Choice ────────────────────────────────────────────────────────────────────

export function NestingChoice() {
  const [corners, setCorners] = useState<string>('full')
  const [gap, setGap] = useState(GAP.start)
  return (
    <div className="flex flex-col gap-card">
      <div className="flex flex-col gap-group">
        <Heading level={3}>What when a corner moves away?</Heading>
        <span data-recipe="text" data-variant="description">
          Close by, both rules share one centre. Move the gap past the point where they part.
        </span>
      </div>
      <div className="flex flex-wrap items-end gap-x-8 gap-y-card">
        <div className="w-72 max-w-full">
          <Slider label="Gap in the window" min={GAP.min} max={GAP.max} value={gap} onValueChange={setGap} format={(value) => `${value} px`} />
        </div>
        <ToggleGroup aria-label="Corners of this comparison" value={corners} onValueChange={setCorners}>
          {CORNERS.map((value) => (
            <ToggleGroupItem key={value} value={value}>
              {CORNER_TITLES[value]}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <div data-corners={corners}>
        <Chart gap={gap} />
      </div>
      <Versions
        name="pillar-shape-nesting"
        height="large"
        versions={[
          {
            id: 'A',
            title: NAMES.step,
            good: 'Two plain states, easy to say: tight or loose.',
            bad: 'One pixel of distance can change the corner a lot, so the same card looks different in two windows.',
            sample: <Nest rule="step" gap={gap} corners={corners} />,
          },
          {
            id: 'B',
            title: NAMES.smooth,
            good: 'No jump. Each step inwards is a little less round, so you see what lies in what.',
            bad: 'A thing deep inside has a smaller corner than the same thing on the page.',
            pick: true,
            sample: <Nest rule="smooth" gap={gap} corners={corners} />,
          },
        ]}
      />
    </div>
  )
}
