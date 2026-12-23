'use client'

import { Button } from '@mattymroz/tessera/button'
import { Group } from '@mattymroz/tessera/group'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import Columns2 from 'lucide-react/icons/columns-2'
import LayoutGrid from 'lucide-react/icons/layout-grid'
import List from 'lucide-react/icons/list'
import { useState } from 'react'

type Rhythm = 'daily' | 'weekly' | 'never'

export function Preview() {
  const [rhythm, setRhythm] = useState<Rhythm>('weekly')
  return (
    <Group>
      <ToggleGroup label="Updates" value={rhythm} onValueChange={setRhythm}>
        <ToggleGroupItem value="daily">Daily</ToggleGroupItem>
        <ToggleGroupItem value="weekly">Every two weeks</ToggleGroupItem>
        <ToggleGroupItem value="never">Never</ToggleGroupItem>
      </ToggleGroup>
      <Text quiet>{`Updates come: ${rhythm}`}</Text>
    </Group>
  )
}

export function InRow() {
  return (
    <ToggleGroup label="Range" defaultValue="week">
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
    </ToggleGroup>
  )
}

export function Icons() {
  return (
    <Group>
      <ToggleGroup label="View" defaultValue="grid">
        <ToggleGroupItem value="grid" icon={<LayoutGrid />} label="Grid" />
        <ToggleGroupItem value="list" icon={<List />} label="List" />
        <ToggleGroupItem value="columns" icon={<Columns2 />} label="Columns" />
      </ToggleGroup>
      <ToggleGroup label="Layout" defaultValue="list">
        <ToggleGroupItem value="grid" icon={<LayoutGrid />}>
          Grid
        </ToggleGroupItem>
        <ToggleGroupItem value="list" icon={<List />}>
          List
        </ToggleGroupItem>
      </ToggleGroup>
    </Group>
  )
}

export function Counts() {
  return (
    <ToggleGroup label="Bubbles" defaultValue="all" share="content">
      <ToggleGroupItem value="all" end="128">
        All
      </ToggleGroupItem>
      <ToggleGroupItem value="open" end="14">
        Not translated
      </ToggleGroupItem>
      <ToggleGroupItem value="done" end="114">
        Done
      </ToggleGroupItem>
    </ToggleGroup>
  )
}

export function BesideButtons() {
  return (
    <Group>
      <Button variant="soft">Cancel</Button>
      <InRow />
      <Button>Save changes</Button>
    </Group>
  )
}

export function Extremes() {
  return (
    <Group axis="column" align="start">
      <ToggleGroup label="Nothing chosen yet">
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem value="week">Week</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup label="One of them is off" defaultValue="day">
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem value="week" disabled>
          Week
        </ToggleGroupItem>
        <ToggleGroupItem value="month">Month</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup label="All of it is off" defaultValue="week" disabled>
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem value="week">Week</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup label="Very long names" defaultValue="one">
        <ToggleGroupItem value="one">A name that does not want to be short</ToggleGroupItem>
        <ToggleGroupItem value="two">Averyveryverylongwordwithoutasinglespaceinsideit</ToggleGroupItem>
        <ToggleGroupItem value="three">Three</ToggleGroupItem>
      </ToggleGroup>
    </Group>
  )
}
