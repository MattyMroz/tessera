'use client'

import { Alert } from '@mattymroz/tessera/alert'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Field, FieldLabel } from '@mattymroz/tessera/field'
import { Heading } from '@mattymroz/tessera/heading'
import { Input } from '@mattymroz/tessera/input'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import Copy from 'lucide-react/icons/copy'
import Pencil from 'lucide-react/icons/pencil'
import Share from 'lucide-react/icons/share'
import Trash from 'lucide-react/icons/trash-2'
import { useRef, useState, type ReactNode } from 'react'
import { Blueprint, Ring, Term, type Hue } from '../blueprint'
import { ListSample } from '../list-sample'
import { Stage } from '../stage'
import { useReading } from '../use-reading'
import { centerOf, closedCurve, cornerOf, shown, type Corner } from './corners'

// ── Constants ─────────────────────────────────────────────────────────────────

const HUES = ['outer', 'inner', 'size'] as const satisfies readonly Hue[]
const RANGES = ['Day', 'Week', 'Month']
const ACTIONS = [
  { name: 'Rename', icon: <Pencil />, trail: 'F2' },
  { name: 'Duplicate', icon: <Copy />, trail: 'Ctrl+D' },
  { name: 'Share', icon: <Share />, trail: 'Ctrl+S' },
  { name: 'Delete', icon: <Trash />, trail: 'Del' },
]

// ── Samples ───────────────────────────────────────────────────────────────────

function MenuNest() {
  return (
    <div className="w-52">
      <ListSample label="Actions" rows={ACTIONS} />
    </div>
  )
}

function TrackNest() {
  return (
    <ToggleGroup aria-label="Range" defaultValue="Day">
      {RANGES.map((range) => (
        <ToggleGroupItem key={range} value={range}>
          {range}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

function CardNest() {
  return (
    <div className="w-72 max-w-full">
      <Card>
        <CardHeader level={4} title="New chapter" />
        <Field>
          <FieldLabel>Name</FieldLabel>
          <Input defaultValue="Winter" />
        </Field>
        <Field>
          <FieldLabel>Folder</FieldLabel>
          <Input defaultValue="Volume 3" />
        </Field>
      </Card>
    </div>
  )
}

function WindowNest() {
  return (
    <div data-layer="Window" data-recipe="surface" data-level="modal" data-surface="" data-inset="dialog" className="flex w-80 max-w-full flex-col gap-card">
      <Heading level={4}>Export</Heading>
      <Card>
        <CardHeader level={4} title="PDF" description="24 pages, with the cover" />
        <Alert role="note" title="Large file">
          About 80 MB.
        </Alert>
      </Card>
    </div>
  )
}

// ── Reading ───────────────────────────────────────────────────────────────────

type Layer = { readonly name: string; readonly corner: Corner }

type Read = (host: HTMLElement) => readonly Layer[]

function layersOf(selectors: Readonly<Record<string, string>>): Read {
  return (host) =>
    Object.entries(selectors).flatMap(([name, selector]) => {
      const element = host.querySelector(selector)
      return element ? [{ name, corner: cornerOf(element, host) }] : []
    })
}

const NESTS: readonly { readonly title: string; readonly width: number; readonly read: Read; readonly sample: ReactNode }[] = [
  { title: 'Menu and its rows', width: 220, read: layersOf({ Menu: '[data-content="controls"]', Row: '[data-recipe="row"]' }), sample: <MenuNest /> },
  { title: 'Track and its pill', width: 240, read: layersOf({ Track: '[role="radiogroup"]', Pill: '[aria-checked="true"]' }), sample: <TrackNest /> },
  { title: 'Card with a field', width: 300, read: layersOf({ Card: '[data-component="card"]', Field: '[data-variant="field"]' }), sample: <CardNest /> },
  {
    title: 'Alert in a card in a window',
    width: 330,
    read: layersOf({ Window: '[data-layer="Window"]', Card: '[data-component="card"]', Alert: '[data-component="alert"]' }),
    sample: <WindowNest />,
  },
]

const MOST_ZOOM = 1.6
const SAME = 0.6

function relation(parent: Corner | undefined, { x, y, width, height, radius, zoom }: Corner): string {
  if (!parent) return ''
  const distance = Math.min(x - parent.x, y - parent.y, parent.x + parent.width - x - width, parent.y + parent.height - y - height)
  return `${shown(distance / zoom)} px from the edge, ${Math.abs(parent.radius - radius - distance) < SAME ? 'one centre' : 'its own corner'}`
}

// ── Nests ─────────────────────────────────────────────────────────────────────

function Nest({ title, width, read, sample, rings }: (typeof NESTS)[number] & { readonly rings: boolean }) {
  const host = useRef<HTMLDivElement>(null)
  const layers = useReading(host, read) ?? []
  return (
    <li className="flex min-w-0 flex-col gap-group">
      <Stage height="large">
        <div ref={host} className="@container relative flex w-full justify-center">
          <div className="isolate max-w-full" style={{ transform: `scale(clamp(1, tan(atan2(100cqi, ${width}px)), ${MOST_ZOOM}))` }}>
            {sample}
          </div>
          {rings && (
            <Blueprint>
              {layers.map(({ name, corner }, index) => (
                <Ring key={name} d={closedCurve(centerOf(corner), corner.radius, corner.power)} hue={HUES[index] ?? 'ink'} />
              ))}
            </Blueprint>
          )}
        </div>
      </Stage>
      <Heading level={3}>{title}</Heading>
      <dl data-recipe="code" className="grid grid-cols-[max-content_max-content_1fr] gap-x-card">
        {layers.map(({ name, corner }, index) => (
          <div key={name} className="contents">
            <dt>{name}</dt>
            <dd>
              <Term hue={HUES[index] ?? 'ink'}>{`${shown(corner.radius / corner.zoom)} px`}</Term>
            </dd>
            <dd>
              <Text variant="description">{relation(layers[index - 1]?.corner, corner)}</Text>
            </dd>
          </div>
        ))}
      </dl>
    </li>
  )
}

export function RealNests() {
  const [rings, setRings] = useState(true)
  return (
    <div className="flex flex-col gap-card">
      <div>
        <Switch checked={rings} onCheckedChange={setRings}>
          Show the circles
        </Switch>
      </div>
      <ul className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {NESTS.map((nest) => (
          <Nest key={nest.title} {...nest} rings={rings} />
        ))}
      </ul>
    </div>
  )
}
