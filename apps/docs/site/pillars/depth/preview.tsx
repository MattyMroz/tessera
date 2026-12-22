'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Heading } from '@mattymroz/tessera/heading'
import { Input } from '@mattymroz/tessera/input'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import Copy from 'lucide-react/icons/copy'
import Pencil from 'lucide-react/icons/pencil'
import Share from 'lucide-react/icons/share'
import { useRef, useState } from 'react'
import { Blueprint, Label } from '../blueprint'
import { ListSample } from '../list-sample'
import { Stage } from '../stage'
import { useReading } from '../use-reading'
import { LEVELS, type LevelName } from './levels'

// ── Constants ─────────────────────────────────────────────────────────────────

const STATES = ['Draft', 'Done', 'Live']
const ACTIONS = [
  { name: 'Rename', icon: <Pencil />, trail: 'F2' },
  { name: 'Duplicate', icon: <Copy />, trail: 'Ctrl+D' },
  { name: 'Share', icon: <Share />, trail: 'Ctrl+S' },
]
const PLATES: Readonly<Record<LevelName, string>> = {
  sunken: '[role="radiogroup"]',
  base: '[data-layer="base"] > *',
  raised: '[data-layer="raised"] > *',
  overlay: '[data-layer="overlay"] > *',
  modal: '[data-layer="modal"] > *',
}
const ASIDE = 20

// ── Names ─────────────────────────────────────────────────────────────────────

type Name = { readonly title: string; readonly x: number; readonly y: number }

function readNames(host: HTMLElement): readonly Name[] {
  const origin = host.getBoundingClientRect()
  return LEVELS.flatMap(({ name, title }) => {
    const box = host.querySelector(PLATES[name])?.getBoundingClientRect()
    return box && box.width > 0 ? [{ title, x: box.left - origin.left + ASIDE, y: box.top - origin.top }] : []
  })
}

function Names({ names }: { readonly names: readonly Name[] }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-1">
      <Blueprint>
        {names.map(({ title, x, y }) => (
          <Label key={title} at={{ x, y }} hue="outer" anchor="start">
            {title}
          </Label>
        ))}
      </Blueprint>
    </div>
  )
}

// ── Scene ─────────────────────────────────────────────────────────────────────

function Chapter() {
  return (
    <Card>
      <CardHeader level={3} title="Chapter 12" description="24 pages, translated" />
      <ToggleGroup aria-label="State of the chapter" defaultValue="Done">
        {STATES.map((state) => (
          <ToggleGroupItem key={state} value={state}>
            {state}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <Input aria-label="Title" defaultValue="Winter light" />
    </Card>
  )
}

function Library() {
  return (
    <Card level="base">
      <CardHeader level={2} title="Library" description="12 chapters" />
      <div className="relative pb-20">
        <div data-layer="raised" className="w-76 max-w-full">
          <Chapter />
        </div>
        <div data-layer="overlay" className="absolute bottom-0 left-12 z-1 w-52 max-w-full @xl:left-40">
          <ListSample label="Actions" rows={ACTIONS} />
        </div>
      </div>
    </Card>
  )
}

function Question() {
  return (
    <div data-recipe="surface" data-level="modal" data-surface="" data-inset="dialog" className="flex flex-col gap-card">
      <div className="flex flex-col gap-group">
        <Heading level={3}>Delete the chapter?</Heading>
        <Text as="p" variant="description">
          The pages go too.
        </Text>
      </div>
      <div className="flex justify-end gap-group">
        <Button variant="soft">Keep</Button>
        <Button variant="solid" tone="danger">
          Delete
        </Button>
      </div>
    </div>
  )
}

export function DepthPreview() {
  const board = useRef<HTMLDivElement>(null)
  const [named, setNamed] = useState(true)
  const names = useReading(board, readNames)
  return (
    <div className="flex flex-col gap-card">
      <Stage height="large">
        <div className="@container w-full max-w-176">
          <div ref={board} className="relative isolate flex flex-col py-group @xl:flex-row @xl:items-center">
            <div data-layer="base" className="min-w-0 @xl:w-3/4">
              <Library />
            </div>
            <div data-layer="modal" className="z-1 -mt-6 ml-auto w-64 max-w-full shrink-0 @xl:mt-0 @xl:-ml-20">
              <Question />
            </div>
            {named && names && <Names names={names} />}
          </div>
        </div>
      </Stage>
      <Switch checked={named} onCheckedChange={setNamed}>
        Name the levels
      </Switch>
    </div>
  )
}
