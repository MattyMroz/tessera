'use client'

import { Button } from '@mattymroz/tessera/button'
import { Slider } from '@mattymroz/tessera/slider'
import { Text } from '@mattymroz/tessera/text'
import type { Choices } from '@mattymroz/tessera/theme/theme'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { Tree } from '@mattymroz/tessera/tree'
import Copy from 'lucide-react/icons/copy'
import Download from 'lucide-react/icons/download'
import Pencil from 'lucide-react/icons/pencil'
import Plus from 'lucide-react/icons/plus'
import Share from 'lucide-react/icons/share'
import Trash from 'lucide-react/icons/trash-2'
import { useRef } from 'react'
import { ListSample } from '../list-sample'
import { Scope, type PillarOverrides } from '../paint'
import { useReading } from '../use-reading'
import { Versions } from '../versions'
import { timeOf } from './times'

// ── Press ─────────────────────────────────────────────────────────────────────

const SPRING_BACK = {
  '--ts-motion-ease-press-out': 'linear(0, 0.42 10%, 0.79 20%, 1.02 30%, 1.13 40%, 1.15 48%, 1.11 60%, 1.04 74%, 1 100%)',
  '--ts-motion-duration-press-out': '340ms',
}

const SOFT = { ...SPRING_BACK, '--ts-motion-press-scale': '0.94' }

const JELLY = { ...SPRING_BACK, '--ts-motion-press-scale': '0.97 0.86', '--ts-motion-duration-press-out': '420ms' }

function Presses({ values }: { readonly values?: PillarOverrides }) {
  return (
    <Scope values={values} className="flex w-full flex-col items-center gap-card py-group">
      <div className="flex flex-wrap items-center justify-center gap-card">
        <Button variant="solid" size="xl">
          Press me
        </Button>
        <Button variant="soft" icon={<Download />}>
          Export
        </Button>
        <Button variant="soft" aria-label="Add" icon={<Plus />} />
      </div>
      <Text variant="description">Hold it, then let go</Text>
    </Scope>
  )
}

function PressChoice() {
  return (
    <Versions
      name="pillar-motion-press"
      question="How soft is a press?"
      versions={[
        {
          id: 'A',
          title: 'Firm',
          good: 'You feel it more than you see it, so it never tires. The site uses it now.',
          bad: 'On a small button hardly anything happens.',
          sample: <Presses />,
        },
        {
          id: 'B',
          title: 'Soft',
          good: 'The button gives way twice as far and springs back, so every click is an answer.',
          bad: 'In a tool with a hundred clicks an hour it is a little lively.',
          pick: true,
          sample: <Presses values={SOFT} />,
        },
        {
          id: 'C',
          title: 'Jelly',
          good: 'The button is pressed flat like a rubber one. You cannot miss it.',
          bad: 'The letters get squeezed on the way, and a large button looks like a toy.',
          sample: <Presses values={JELLY} />,
        },
      ]}
    />
  )
}

// ── Tempo ─────────────────────────────────────────────────────────────────────

const ACTIONS = [
  { name: 'Rename', icon: <Pencil />, trail: 'F2' },
  { name: 'Duplicate', icon: <Copy />, trail: 'Ctrl+D' },
  { name: 'Share', icon: <Share />, trail: 'Ctrl+S' },
  { name: 'Export', icon: <Download />, trail: 'Ctrl+E' },
  { name: 'Delete', icon: <Trash />, trail: 'Del' },
]

const CHAPTERS = [
  {
    id: 'volume',
    label: 'Volume 3',
    children: [
      { id: 'arrival', label: 'Arrival' },
      { id: 'lamp', label: 'The lamp' },
      { id: 'harbour', label: 'The harbour' },
    ],
  },
  { id: 'notes', label: 'Notes' },
]

const TEMPO = '--ts-motion-duration-follow-climb'

function readTempo(host: HTMLElement): number {
  return timeOf(host, TEMPO)
}

function Lists({ tempo }: { readonly tempo?: string }) {
  const host = useRef<HTMLDivElement>(null)
  const time = useReading(host, readTempo)
  return (
    <Scope ref={host} values={tempo === undefined ? undefined : { [TEMPO]: tempo }} className="flex w-full flex-col items-center gap-card py-group">
      <div className="flex w-full flex-wrap items-start justify-center gap-card">
        <div className="w-44">
          <ListSample label="Actions" rows={ACTIONS} />
        </div>
        <div className="w-36">
          <Tree aria-label="Chapters" nodes={CHAPTERS} defaultExpanded={['volume']} defaultSelected="notes" />
        </div>
      </div>
      <Text variant="description">{`${time ?? 0} ms from row to row`}</Text>
    </Scope>
  )
}

function TempoChoice() {
  return (
    <Versions
      name="pillar-motion-tempo"
      question="How fast does the pill travel in a list?"
      text="Move the pointer up and down over the rows."
      versions={[
        {
          id: 'A',
          title: 'Quick',
          good: 'The pill is under the pointer at any pace.',
          bad: 'You see that it changed its place, but not how. It reads as a jump.',
          sample: <Lists tempo="120ms" />,
        },
        {
          id: 'B',
          title: 'Calm',
          good: 'You see it travel, and at a calm pace it arrives with the pointer. The site uses it now.',
          bad: 'When you race through a long list it stays a row or more behind.',
          pick: true,
          sample: <Lists />,
        },
        {
          id: 'C',
          title: 'Slow',
          good: 'The softest of the three, a real slide.',
          bad: 'The pointer runs away from it: at a quick pace the wrong row is lit half of the time.',
          sample: <Lists tempo="380ms" />,
        },
      ]}
    />
  )
}

// ── Sliding ───────────────────────────────────────────────────────────────────

const RANGES = ['Day', 'Week', 'Month', 'Year']

function Slides({ sliding }: { readonly sliding: Choices['sliding'] }) {
  return (
    <div data-sliding={sliding} className="flex w-full flex-col items-center gap-card py-group">
      <ToggleGroup aria-label="Range" defaultValue="Day">
        {RANGES.map((range) => (
          <ToggleGroupItem key={range} value={range}>
            {range}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="w-64 max-w-full">
        <Slider label="Volume" min={0} max={100} defaultValue={30} format={(value) => `${value}%`} />
      </div>
    </div>
  )
}

function SlidingChoice() {
  return (
    <Versions
      name="pillar-motion-sliding"
      question="How does the pill slide in a row?"
      text="Click from one end to the other."
      versions={[
        {
          id: 'A',
          title: 'Stretch',
          good: 'The pill grows on the way, so the eye never loses it. The site uses it now.',
          bad: 'Over a long way it is a lively thing.',
          pick: true,
          sample: <Slides sliding="stretch" />,
        },
        { id: 'B', title: 'Glide', good: 'The pill keeps its shape. Quiet and exact.', bad: 'On a long way it looks like a jump of a small box.', sample: <Slides sliding="glide" /> },
        { id: 'C', title: 'Bounce', good: 'It lands with a little swing. Playful.', bad: 'A swing says look at me, and after a day you have seen it.', sample: <Slides sliding="bounce" /> },
        { id: 'D', title: 'Off', good: 'Nothing moves. Good for people who feel sick from motion.', bad: 'You have to look for the new place.', sample: <Slides sliding="off" /> },
      ]}
    />
  )
}

export function MotionChoices() {
  return (
    <div className="flex flex-col gap-16">
      <PressChoice />
      <TempoChoice />
      <SlidingChoice />
    </div>
  )
}
