'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { closePane, Leaves, openPane, panesOf, repairLayout, type LeavesLabels, type LeavesLayout, type LeavesPanes } from '@mattymroz/tessera/leaves'
import { Progress } from '@mattymroz/tessera/progress'
import { ScrollArea } from '@mattymroz/tessera/scroll-area'
import { Slider } from '@mattymroz/tessera/slider'
import { Textarea } from '@mattymroz/tessera/textarea'
import { Toggle } from '@mattymroz/tessera/toggle'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { Tree } from '@mattymroz/tessera/tree'
import ArrowUpRight from 'lucide-react/icons/arrow-up-right'
import BookmarkPlus from 'lucide-react/icons/bookmark-plus'
import FileText from 'lucide-react/icons/file-text'
import Files from 'lucide-react/icons/files'
import Image from 'lucide-react/icons/image'
import Layers from 'lucide-react/icons/layers'
import ListMusic from 'lucide-react/icons/list-music'
import Music from 'lucide-react/icons/music'
import NotebookPen from 'lucide-react/icons/notebook-pen'
import Pause from 'lucide-react/icons/pause'
import Play from 'lucide-react/icons/play'
import SlidersHorizontal from 'lucide-react/icons/sliders-horizontal'
import Square from 'lucide-react/icons/square'
import Type from 'lucide-react/icons/type'
import { useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from 'react'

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
          <CardHeader title="Winter fair" level={2} description="1080 × 1350 px" />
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
    sizes: [0.32, 0.38, 0.3],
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

const WIDE: LeavesLayout = {
  version: 1,
  main: 'poster',
  root: {
    type: 'split',
    id: 'window',
    axis: 'rows',
    sizes: [0.6, 0.4],
    children: [
      { type: 'leaf', id: 'centre', panes: ['poster'], active: 'poster', bar: 'hidden' },
      { type: 'leaf', id: 'foot', panes: ['notes', 'layers', 'files'], active: 'notes', bar: 'labels' },
    ],
  },
}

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

const BOOK: LeavesPanes = {
  text: {
    title: 'Text',
    icon: <FileText />,
    children: (
      <div className="p-group">
        <Textarea aria-label="Text" defaultValue="The train was late, so she walked." />
      </div>
    ),
  },
  chapters: {
    title: 'Chapters',
    icon: <Files />,
    closable: true,
    children: (
      <div className="p-inset">
        <Tree
          aria-label="Chapters"
          defaultSelected="one"
          nodes={[
            { id: 'one', label: 'The platform' },
            { id: 'two', label: 'The river' },
            { id: 'three', label: 'The house' },
          ]}
        />
      </div>
    ),
  },
  notes: {
    title: 'Notes',
    icon: <NotebookPen />,
    closable: true,
    children: (
      <div className="p-group">
        <Textarea aria-label="Notes" defaultValue="Which river?" />
      </div>
    ),
  },
}

const START: LeavesLayout = {
  version: 1,
  main: 'text',
  root: {
    type: 'split',
    id: 'window',
    axis: 'columns',
    sizes: [0.35, 0.65],
    children: [
      { type: 'leaf', id: 'side', panes: ['chapters', 'notes'], active: 'chapters', bar: 'labels' },
      { type: 'leaf', id: 'middle', panes: ['text'], active: 'text', bar: 'labels' },
    ],
  },
}

const KEY = 'my-book'

function follow(changed: () => void) {
  window.addEventListener('storage', changed)
  return () => window.removeEventListener('storage', changed)
}

function save(layout: LeavesLayout) {
  localStorage.setItem(KEY, JSON.stringify(layout))
  window.dispatchEvent(new StorageEvent('storage'))
}

export function App() {
  const saved = useSyncExternalStore(
    follow,
    () => localStorage.getItem(KEY),
    () => null,
  )
  const layout = useMemo(() => repairLayout(saved, START, Object.keys(BOOK)), [saved])
  return (
    <Window>
      <Leaves layout={layout} onLayoutChange={save} panes={BOOK} labels={LABELS} />
    </Window>
  )
}

export function Layouts() {
  const [layout, setLayout] = useState(LAYOUT)
  const [mine, setMine] = useState<LeavesLayout | null>(null)
  const [name, setName] = useState('start')
  const choose = (next: string) => {
    setName(next)
    setLayout(next === 'mine' && mine ? mine : next === 'wide' ? WIDE : LAYOUT)
  }
  const keep = () => {
    setMine(layout)
    setName('mine')
  }
  return (
    <div className="flex w-full flex-col gap-group">
      <div className="flex flex-wrap items-center gap-group">
        <ToggleGroup aria-label="Layout" value={name} onValueChange={choose}>
          <ToggleGroupItem value="start">Start</ToggleGroupItem>
          <ToggleGroupItem value="wide">Wide</ToggleGroupItem>
          <ToggleGroupItem value="mine" disabled={!mine}>
            Mine
          </ToggleGroupItem>
        </ToggleGroup>
        <Button icon={<BookmarkPlus />} onClick={keep}>
          Save as mine
        </Button>
      </div>
      <Window>
        <Leaves
          layout={layout}
          onLayoutChange={(next) => {
            setName('')
            setLayout(next)
          }}
          panes={PANES}
          labels={LABELS}
        />
      </Window>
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

const SONG = 214

function time(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

function Player() {
  const [playing, setPlaying] = useState(false)
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    if (!playing) return
    const clock = setInterval(() => setSeconds((now) => (now + 1) % SONG), 1000)
    return () => clearInterval(clock)
  }, [playing])
  return (
    <div className="flex items-center gap-card px-card py-group">
      <Button variant="soft" icon={playing ? <Pause /> : <Play />} aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(!playing)} />
      <div className="min-w-0 flex-1">
        <Progress label="Long street" value={seconds} max={SONG} format={time} />
      </div>
    </div>
  )
}

const RECORDS: LeavesPanes = {
  songs: {
    title: 'Songs',
    icon: <ListMusic />,
    children: (
      <div className="flex h-full flex-col">
        <ScrollArea aria-label="Songs">
          <div className="p-inset">
            <Tree aria-label="Songs" nodes={Array.from({ length: 30 }, (_, index) => ({ id: `song-${index}`, label: `Song ${index + 1}` }))} />
          </div>
        </ScrollArea>
      </div>
    ),
  },
  player: { title: 'Player', icon: <Music />, closable: true, children: <Player /> },
  words: {
    title: 'Words',
    icon: <NotebookPen />,
    closable: true,
    children: (
      <div className="p-group">
        <Textarea aria-label="Words" placeholder="Write a line" />
      </div>
    ),
  },
}

const SHELF: LeavesLayout = {
  version: 1,
  main: 'songs',
  root: {
    type: 'split',
    id: 'window',
    axis: 'columns',
    sizes: [0.5, 0.5],
    children: [
      { type: 'leaf', id: 'songs', panes: ['songs'], active: 'songs', bar: 'labels' },
      {
        type: 'split',
        id: 'side',
        axis: 'rows',
        sizes: [0.5, 0.5],
        children: [
          { type: 'leaf', id: 'player', panes: ['player'], active: 'player', bar: 'labels' },
          { type: 'leaf', id: 'words', panes: ['words'], active: 'words', bar: 'labels' },
        ],
      },
    ],
  },
}

export function Kept() {
  const [layout, setLayout] = useState(SHELF)
  return (
    <Window>
      <Leaves layout={layout} onLayoutChange={setLayout} panes={RECORDS} labels={LABELS} />
    </Window>
  )
}
