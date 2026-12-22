'use client'

import { Alert } from '@mattymroz/tessera/alert'
import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Slider } from '@mattymroz/tessera/slider'
import { Switch } from '@mattymroz/tessera/switch'
import { useRef, useState } from 'react'
import { Area, Blueprint, Term } from '../blueprint'
import { Painted, type PillarValue } from '../paint'
import { cornerOf, outlineOf, pixelsOf, shown } from '../shape/corners'
import { Stage } from '../stage'
import { useReading } from '../use-reading'
import { DENSITIES, DENSITY_TITLES, DISTANCE_HUES, type Density, type Distance } from './densities'

// ── Constants ─────────────────────────────────────────────────────────────────

const START = DENSITIES.indexOf('compact')
const HOLDERS: Readonly<Record<Exclude<Distance, 'card'>, string>> = {
  inset: '[data-component="card"] > :is([data-slot="header"], [data-slot="actions"])',
  group: '[data-together]',
  'card-small': '[data-component="card"]',
}
const LEGEND: readonly { readonly distance: Distance; readonly text: string }[] = [
  { distance: 'inset', text: 'a title and its text' },
  { distance: 'group', text: 'things of one kind' },
  { distance: 'card-small', text: 'parts of a card' },
  { distance: 'card', text: 'around the card' },
]

// ── Reading ───────────────────────────────────────────────────────────────────

type Gap = { readonly distance: Distance; readonly d: string }

type Distances = { readonly gaps: readonly Gap[]; readonly sizes: Readonly<Partial<Record<Distance, number>>> }

const box = (x: number, y: number, right: number, bottom: number) => `M${x} ${y}H${right}V${bottom}H${x}Z`

function gapsBetween(holder: Element, origin: DOMRect): readonly string[] {
  const children = Array.from(holder.children, (child) => child.getBoundingClientRect()).filter(({ width }) => width > 0)
  return children.slice(1).map((next, index) => {
    const before = children[index] ?? next
    return next.top >= before.bottom - 1
      ? box(Math.min(before.left, next.left) - origin.left, before.bottom - origin.top, Math.max(before.right, next.right) - origin.left, next.top - origin.top)
      : box(before.right - origin.left, next.top - origin.top, next.left - origin.left, next.bottom - origin.top)
  })
}

function aroundOf(card: Element, host: Element): string {
  const corner = cornerOf(card, host)
  const pad = pixelsOf(card, 'padding-left') + pixelsOf(card, 'border-left-width')
  const [x, y, right, bottom] = [corner.x + pad, corner.y + pad, corner.x + corner.width - pad, corner.y + corner.height - pad]
  return `${outlineOf(corner)}M${x} ${y}V${bottom}H${right}V${y}Z`
}

function readDistances(host: HTMLElement): Distances {
  const origin = host.getBoundingClientRect()
  const between = Object.entries(HOLDERS).flatMap(([distance, selector]) =>
    Array.from(host.querySelectorAll(selector)).flatMap((holder) => gapsBetween(holder, origin).map((d) => ({ distance: distance as Distance, d }))),
  )
  const card = host.querySelector('[data-component="card"]')
  const probes = Array.from(host.querySelectorAll('[data-probe]'), (probe) => [probe.getAttribute('data-probe'), pixelsOf(probe, 'width')])
  return { gaps: card ? [...between, { distance: 'card', d: aroundOf(card, host) }] : between, sizes: Object.fromEntries(probes) as Distances['sizes'] }
}

// ── Scene ─────────────────────────────────────────────────────────────────────

function Reading() {
  return (
    <Card>
      <CardHeader level={2} title="Reading" description="How a chapter opens on this computer" />
      <div data-together="" className="flex flex-col gap-group">
        <Switch defaultChecked>Turn pages by itself</Switch>
        <Switch defaultChecked>Keep the screen awake</Switch>
        <Switch>Send it to the phone</Switch>
      </div>
      <Alert role="note" title="Two pages left">
        The last ones need a check.
      </Alert>
      <CardActions>
        <Button variant="soft">Reset</Button>
        <Button variant="solid">Save</Button>
      </CardActions>
    </Card>
  )
}

function Scene({ density, shows }: { readonly density: Density; readonly shows: boolean }) {
  const host = useRef<HTMLDivElement>(null)
  const reading = useReading(host, readDistances)
  return (
    <>
      <Stage height="large">
        <div className="flex min-h-112 w-full items-center justify-center">
          <div ref={host} data-density={density} className="relative w-96 max-w-full">
            <Reading />
            {LEGEND.map(({ distance }) => {
              const name: PillarValue = `--ts-space-${distance}`
              return <Painted key={distance} hidden data-probe={distance} paint={{ width: name }} />
            })}
            {shows && <Blueprint>{reading?.gaps.map(({ distance, d }, index) => <Area key={index} d={d} hue={DISTANCE_HUES[distance]} />)}</Blueprint>}
          </div>
        </div>
      </Stage>
      <ul className="flex flex-wrap gap-x-8 gap-y-group">
        {LEGEND.map(({ distance, text }) => (
          <li key={distance} className="flex items-baseline gap-group">
            <span data-recipe="code" className="shrink-0">
              <Term hue={DISTANCE_HUES[distance]}>{`${distance} ${shown(reading?.sizes[distance] ?? 0)}`}</Term>
            </span>
            <span data-recipe="text" data-variant="description">
              {text}
            </span>
          </li>
        ))}
      </ul>
    </>
  )
}

export function SpacePreview() {
  const [step, setStep] = useState(START)
  const [shows, setShows] = useState(true)
  const density = DENSITIES[step] ?? 'compact'
  return (
    <div className="flex flex-col gap-card">
      <Scene density={density} shows={shows} />
      <div className="flex flex-wrap items-end gap-x-8 gap-y-card">
        <div className="w-72 max-w-full">
          <Slider label="Density" min={0} max={DENSITIES.length - 1} value={step} onValueChange={setStep} format={(value) => DENSITY_TITLES[DENSITIES[value] ?? 'compact']} />
        </div>
        <Switch checked={shows} onCheckedChange={setShows}>
          Show the distances
        </Switch>
      </div>
    </div>
  )
}
