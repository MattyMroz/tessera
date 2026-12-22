'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { CycleButton, type CycleMode } from '@mattymroz/tessera/cycle-button'
import { Item } from '@mattymroz/tessera/item'
import { Slider } from '@mattymroz/tessera/slider'
import { SortableList, type SortableLabels } from '@mattymroz/tessera/sortable-list'
import AlignLeft from 'lucide-react/icons/align-left'
import ArrowRightToLine from 'lucide-react/icons/arrow-right-to-line'
import Eye from 'lucide-react/icons/eye'
import EyeOff from 'lucide-react/icons/eye-off'
import Globe from 'lucide-react/icons/globe'
import LayoutGrid from 'lucide-react/icons/layout-grid'
import Link from 'lucide-react/icons/link'
import Lock from 'lucide-react/icons/lock'
import Pause from 'lucide-react/icons/pause'
import Repeat from 'lucide-react/icons/repeat'
import Repeat1 from 'lucide-react/icons/repeat-1'
import Rows3 from 'lucide-react/icons/rows-3'
import SkipBack from 'lucide-react/icons/skip-back'
import SkipForward from 'lucide-react/icons/skip-forward'
import Users from 'lucide-react/icons/users'
import { useState } from 'react'

const VISIBILITY = [
  { value: 'private', label: 'Private', icon: <Lock /> },
  { value: 'team', label: 'Team', icon: <Users /> },
  { value: 'link', label: 'By link', icon: <Link /> },
  { value: 'public', label: 'Public', icon: <Globe /> },
] as const satisfies readonly CycleMode[]

const REPEAT = [
  { value: 'once', label: 'Play once', icon: <ArrowRightToLine /> },
  { value: 'all', label: 'Repeat all', icon: <Repeat /> },
  { value: 'one', label: 'Repeat one', icon: <Repeat1 /> },
] as const satisfies readonly CycleMode[]

const LAYOUT = [
  { value: 'grid', label: 'Grid', icon: <LayoutGrid /> },
  { value: 'rows', label: 'Rows', icon: <Rows3 /> },
  { value: 'text', label: 'Text', icon: <AlignLeft /> },
] as const satisfies readonly CycleMode[]

export function Preview() {
  return (
    <>
      <CycleButton aria-label="Visibility" modes={VISIBILITY} />
      <CycleButton aria-label="Repeat" modes={REPEAT} defaultValue="all" />
      <CycleButton aria-label="Layout" modes={LAYOUT} iconOnly />
    </>
  )
}

export function Dots() {
  return (
    <>
      <CycleButton aria-label="Visibility" modes={VISIBILITY} defaultValue="team" />
      <CycleButton aria-label="Layout" modes={LAYOUT} />
    </>
  )
}

export function NameAlone() {
  return (
    <>
      <CycleButton aria-label="Visibility" modes={VISIBILITY} defaultValue="team" dots={false} />
      <CycleButton aria-label="Layout" modes={LAYOUT} dots={false} />
    </>
  )
}

export function IconAlone() {
  return (
    <>
      <CycleButton aria-label="Visibility" modes={VISIBILITY} defaultValue="team" iconOnly />
      <CycleButton aria-label="Layout" modes={LAYOUT} iconOnly />
    </>
  )
}

const SPEEDS = [
  { value: '1', label: '1×' },
  { value: '1.25', label: '1.25×' },
  { value: '1.5', label: '1.5×' },
  { value: '2', label: '2×' },
] as const satisfies readonly CycleMode[]

export function Player() {
  return (
    <div className="w-80 max-w-full">
      <Card>
        <CardHeader level={3} title="The harbour at night" description="Chapter 12, read by Ava" />
        <Slider layout="bare" min={0} max={184} defaultValue={62} aria-label="Position" />
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-group">
          <div>
            <CycleButton aria-label="Speed" modes={SPEEDS} dots={false} />
          </div>
          <div className="flex items-center gap-inset">
            <Button icon={<SkipBack />} aria-label="Previous" />
            <Button variant="solid" icon={<Pause />} aria-label="Pause" />
            <Button icon={<SkipForward />} aria-label="Next" />
          </div>
          <div className="flex justify-end">
            <CycleButton aria-label="Repeat" modes={REPEAT} iconOnly />
          </div>
        </div>
      </Card>
    </div>
  )
}

const SHOWN = [
  { value: 'shown', label: 'Shown', icon: <Eye /> },
  { value: 'hidden', label: 'Hidden', icon: <EyeOff /> },
] as const satisfies readonly CycleMode[]

const LAYERS = [
  { id: 'bubbles', name: 'Speech bubbles' },
  { id: 'effects', name: 'Sound effects' },
  { id: 'lines', name: 'Line art' },
]

const MOVES: SortableLabels = {
  handle: (name) => `Move ${name}`,
  hint: 'Space lifts the layer, the arrows move it, Space puts it down, Escape takes it back.',
  lifted: (name, place, count) => `${name} lifted, place ${place} of ${count}.`,
  moved: (name, place, count) => `${name}, place ${place} of ${count}.`,
  dropped: (name, place, count) => `${name} put down, place ${place} of ${count}.`,
  cancelled: (name, place) => `${name} is back in place ${place}.`,
}

export function Rows() {
  const [layers, setLayers] = useState(LAYERS)
  return (
    <div className="w-80 max-w-full">
      <SortableList aria-label="Layers" items={layers} onItemsChange={setLayers} labels={MOVES}>
        {({ name }) => <Item title={name} actions={<CycleButton size="md" aria-label={name} modes={SHOWN} dots={false} />} />}
      </SortableList>
    </div>
  )
}
