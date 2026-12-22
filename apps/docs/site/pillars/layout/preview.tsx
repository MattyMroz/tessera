'use client'

import { Bento, BentoItem } from '@mattymroz/tessera/bento'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Leaves, type LeavesLabels, type LeavesLayout, type LeavesPanes } from '@mattymroz/tessera/leaves'
import { Slider } from '@mattymroz/tessera/slider'
import { Splitter, SplitterHandle, SplitterPanel } from '@mattymroz/tessera/splitter'
import { Text } from '@mattymroz/tessera/text'
import FileText from 'lucide-react/icons/file-text'
import ImageIcon from 'lucide-react/icons/image'
import Layers from 'lucide-react/icons/layers'
import { useState, type ReactNode } from 'react'
import { Scope } from '../paint'
import { Stage } from '../stage'

// ── Constants ─────────────────────────────────────────────────────────────────

const WIDTH = { min: 260, max: 780, start: 780 }

const PLACES = [
  { name: 'Library', text: '128 books' },
  { name: 'Notes', text: '42 pages' },
  { name: 'Voices', text: '6 recordings' },
  { name: 'Archive', text: 'Since 2019' },
]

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
  moved: (title) => `${title} moved`,
  opened: (title) => `${title} is open`,
  closed: (title) => `${title} is closed`,
}

const LEAST = { width: 72, height: 48 }

function paneOf(title: string, icon: ReactNode, text: string): LeavesPanes[string] {
  return {
    title,
    icon,
    min: LEAST,
    children: (
      <div className="p-card-small">
        <Text as="p" variant="description">
          {text}
        </Text>
      </div>
    ),
  }
}

const PANES: LeavesPanes = {
  layers: paneOf('Layers', <Layers />, 'Title, cover, date'),
  page: paneOf('Page', <ImageIcon />, 'The page you work on'),
  notes: paneOf('Notes', <FileText />, 'Ask about the cover'),
}

const LAYOUT: LeavesLayout = {
  version: 1,
  main: 'page',
  root: {
    type: 'split',
    id: 'window',
    axis: 'columns',
    sizes: [0.25, 0.5, 0.25],
    children: [
      { type: 'leaf', id: 'left', panes: ['layers'], active: 'layers', bar: 'labels' },
      { type: 'leaf', id: 'centre', panes: ['page'], active: 'page', bar: 'labels' },
      { type: 'leaf', id: 'right', panes: ['notes'], active: 'notes', bar: 'labels' },
    ],
  },
}

// ── Scene ─────────────────────────────────────────────────────────────────────

function Named({ name, children }: { readonly name: string; readonly children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-group">
      <Text variant="description">{name}</Text>
      {children}
    </div>
  )
}

function Tiles() {
  return (
    <Bento>
      {PLACES.map(({ name, text }) => (
        <BentoItem key={name}>
          <Card>
            <CardHeader level={3} title={name} description={text} />
          </Card>
        </BentoItem>
      ))}
    </Bento>
  )
}

function Panels() {
  return (
    <div className="h-28">
      <Splitter>
        <SplitterPanel share={2}>
          <Card>
            <CardHeader level={3} title="Chapters" description="Drag the edge" />
          </Card>
        </SplitterPanel>
        <SplitterHandle aria-label="Chapters" />
        <SplitterPanel share={3}>
          <Card>
            <CardHeader level={3} title="Winter light" description="24 pages, translated" />
          </Card>
        </SplitterPanel>
      </Splitter>
    </div>
  )
}

function Panes() {
  const [layout, setLayout] = useState(LAYOUT)
  return (
    <div data-recipe="surface" data-level="raised" data-surface="" data-inset="group" className="h-36 overflow-hidden p-0">
      <Leaves layout={layout} onLayoutChange={setLayout} panes={PANES} labels={LABELS} />
    </div>
  )
}

export function LayoutPreview() {
  const [width, setWidth] = useState(WIDTH.start)
  return (
    <div className="flex flex-col gap-card">
      <Stage height="large">
        <div className="flex min-h-148 w-full justify-center">
          <Scope values={{ '--_wide': `${width}px` }} paint={{ width: '--_wide' }} className="flex max-w-full min-w-0 flex-col gap-card">
            <Named name="Bento: tiles">
              <Tiles />
            </Named>
            <Named name="Splitter: panels">
              <Panels />
            </Named>
            <Named name="Leaves: islands">
              <Panes />
            </Named>
          </Scope>
        </div>
      </Stage>
      <div className="w-72 max-w-full">
        <Slider label="Room" min={WIDTH.min} max={WIDTH.max} step={4} value={width} onValueChange={setWidth} format={(value) => `${value} px`} />
      </div>
    </div>
  )
}
