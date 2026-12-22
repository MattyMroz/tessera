'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { closePane, Leaves, openPane, panesOf, repairLayout, type LeavesLabels, type LeavesLayout, type LeavesPanes } from '@mattymroz/tessera/leaves'
import { Slider } from '@mattymroz/tessera/slider'
import { Textarea } from '@mattymroz/tessera/textarea'
import { Toggle } from '@mattymroz/tessera/toggle'
import { Tree } from '@mattymroz/tessera/tree'
import ArrowUpRight from 'lucide-react/icons/arrow-up-right'
import FileText from 'lucide-react/icons/file-text'
import Files from 'lucide-react/icons/files'
import Image from 'lucide-react/icons/image'
import Layers from 'lucide-react/icons/layers'
import NotebookPen from 'lucide-react/icons/notebook-pen'
import SlidersHorizontal from 'lucide-react/icons/sliders-horizontal'
import Square from 'lucide-react/icons/square'
import Type from 'lucide-react/icons/type'
import { useState, type ReactNode } from 'react'

const LABELS: LeavesLabels = {
  tabs: 'Panels',
  menu: 'Panel menu',
  moveLeft: 'Move left',
  moveRight: 'Move right',
  moveUp: 'Move up',
  moveDown: 'Move down',
  join: 'Add as a tab to',
  swap: 'Swap with',
  open: 'Open',
  close: 'Close',
  asTab: 'Tab',
  asSwap: 'Swap',
  dirty: (title) => `${title}, not saved`,
  moved: (title, place) => ('near' in place ? `${title} moved, near ${place.near}` : `${title} moved to the ${place.side} edge`),
  opened: (title) => `${title} is open`,
  closed: (title) => `${title} is closed`,
}

const PANES: LeavesPanes = {
  poster: {
    title: 'Poster',
    icon: <Square />,
    min: { width: 120, height: 120 },
    children: (
      <div className="flex h-full flex-col justify-center p-card">
        <Card>
          <CardHeader title="Winter fair" level={3} description="1080 × 1350 px" />
        </Card>
      </div>
    ),
  },
  layers: {
    title: 'Layers',
    icon: <Layers />,
    min: { width: 120, height: 96 },
    closable: true,
    children: (
      <div className="p-inset">
        <Tree
          aria-label="Layers"
          defaultSelected="title"
          nodes={[
            { id: 'title', label: 'Title', icon: <Type /> },
            { id: 'cover', label: 'Cover', icon: <Image /> },
            { id: 'date', label: 'Date', icon: <Type /> },
          ]}
        />
      </div>
    ),
  },
  files: {
    title: 'Files',
    icon: <Files />,
    min: { width: 120, height: 96 },
    closable: true,
    children: (
      <div className="p-inset">
        <Tree
          aria-label="Files"
          nodes={[
            { id: 'snow', label: 'snow.jpg', icon: <Image /> },
            { id: 'text', label: 'text.txt', icon: <FileText /> },
          ]}
        />
      </div>
    ),
  },
  size: {
    title: 'Size',
    icon: <SlidersHorizontal />,
    min: { width: 120, height: 96 },
    closable: true,
    children: (
      <div className="px-card py-group">
        <Slider label="Zoom" min={0} max={200} step={5} defaultValue={100} />
      </div>
    ),
  },
  notes: {
    title: 'Notes',
    icon: <NotebookPen />,
    min: { width: 120, height: 96 },
    closable: true,
    children: (
      <div className="p-group">
        <Textarea aria-label="Notes" defaultValue="The snow needs more light." />
      </div>
    ),
  },
}

const LAYOUT: LeavesLayout = {
  version: 1,
  main: 'poster',
  root: {
    type: 'split',
    id: 'window',
    axis: 'columns',
    sizes: [0.3, 0.4, 0.3],
    children: [
      { type: 'leaf', id: 'left', panes: ['layers', 'files'], active: 'layers', bar: 'labels' },
      { type: 'leaf', id: 'centre', panes: ['poster'], active: 'poster', bar: 'hidden' },
      {
        type: 'split',
        id: 'right',
        axis: 'rows',
        sizes: [0.4, 0.6],
        children: [
          { type: 'leaf', id: 'size', panes: ['size'], active: 'size', bar: 'labels' },
          { type: 'leaf', id: 'notes', panes: ['notes'], active: 'notes', bar: 'labels' },
        ],
      },
    ],
  },
}

const PAIR: LeavesLayout = {
  version: 1,
  main: 'poster',
  root: {
    type: 'split',
    id: 'window',
    axis: 'columns',
    sizes: [0.52, 0.48],
    children: [
      {
        type: 'split',
        id: 'left',
        axis: 'rows',
        sizes: [0.56, 0.44],
        children: [
          { type: 'leaf', id: 'layers', panes: ['layers', 'files'], active: 'layers', bar: 'labels' },
          { type: 'leaf', id: 'size', panes: ['size'], active: 'size', bar: 'labels' },
        ],
      },
      { type: 'leaf', id: 'centre', panes: ['poster'], active: 'poster', bar: 'hidden' },
    ],
  },
}

const KEY = 'poster-layout'

function Window({ children }: { readonly children: ReactNode }) {
  return (
    <div data-recipe="surface" data-level="raised" data-surface="" data-inset="group" className="h-72 w-full overflow-hidden p-0">
      {children}
    </div>
  )
}

export function Preview() {
  const [layout, setLayout] = useState(LAYOUT)
  return (
    <div className="flex w-full flex-col items-center gap-group">
      <div data-recipe="surface" data-level="raised" data-surface="" data-inset="group" className="h-105 w-full overflow-hidden p-0">
        <Leaves layout={layout} onLayoutChange={setLayout} panes={PANES} labels={LABELS} />
      </div>
      <Button href="/leaves" iconEnd={<ArrowUpRight />}>
        Open the page editor in a full window
      </Button>
    </div>
  )
}

export function Islands() {
  const [layout, setLayout] = useState(PAIR)
  return (
    <Window>
      <Leaves layout={layout} onLayoutChange={setLayout} panes={PANES} labels={LABELS} />
    </Window>
  )
}

export function Joined() {
  const [layout, setLayout] = useState(PAIR)
  return (
    <Window>
      <Leaves layout={layout} onLayoutChange={setLayout} panes={PANES} look="joined" labels={LABELS} />
    </Window>
  )
}

export function Drawers() {
  const [layout, setLayout] = useState(PAIR)
  return (
    <Window>
      <Leaves layout={layout} onLayoutChange={setLayout} panes={PANES} look="drawers" labels={LABELS} />
    </Window>
  )
}

export function Saved() {
  const [layout, setLayout] = useState(LAYOUT)
  const save = (next: LeavesLayout) => {
    localStorage.setItem(KEY, JSON.stringify(next))
    setLayout(next)
  }
  const load = () => setLayout(repairLayout(JSON.parse(localStorage.getItem(KEY) ?? 'null'), LAYOUT, Object.keys(PANES)))
  return (
    <div className="flex w-full flex-col gap-group">
      <Window>
        <Leaves layout={layout} onLayoutChange={save} panes={PANES} labels={LABELS} />
      </Window>
      <div className="flex gap-group">
        <Button variant="soft" onClick={() => setLayout(LAYOUT)}>
          Start layout
        </Button>
        <Button variant="soft" onClick={load}>
          My last layout
        </Button>
      </div>
    </div>
  )
}

export function Panels() {
  const [layout, setLayout] = useState(LAYOUT)
  const open = panesOf(layout)
  return (
    <div className="flex w-full flex-col gap-group">
      <div className="flex flex-wrap gap-group">
        {Object.entries(PANES).map(
          ([id, { title, icon, closable }]) =>
            closable && (
              <Toggle key={id} icon={icon} pressed={open.includes(id)} onPressedChange={(shown) => setLayout(shown ? openPane(layout, id) : closePane(layout, id))}>
                {title}
              </Toggle>
            ),
        )}
      </div>
      <Window>
        <Leaves layout={layout} onLayoutChange={setLayout} panes={PANES} labels={LABELS} />
      </Window>
    </div>
  )
}
