'use client'

import { Card } from '@mattymroz/tessera/card'
import { Field, FieldDescription, FieldLabel } from '@mattymroz/tessera/field'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import Columns3 from 'lucide-react/icons/columns-3'

import List from 'lucide-react/icons/list'
import TextAlignCenter from 'lucide-react/icons/text-align-center'
import TextAlignEnd from 'lucide-react/icons/text-align-end'
import TextAlignJustify from 'lucide-react/icons/text-align-justify'
import TextAlignStart from 'lucide-react/icons/text-align-start'
import { useState } from 'react'

const PILLS = ['raised', 'active'] as const
const RANGES = ['Day', 'Week', 'Month']
const TASKS = [
  { title: 'Translate chapter 12', state: 'open' },
  { title: 'Check the names', state: 'open' },
  { title: 'Clean the scans', state: 'done' },
  { title: 'Pick a font', state: 'done' },
]

export function Preview() {
  return (
    <div className="flex flex-col items-center gap-8">
      <ToggleGroup aria-label="Range" defaultValue="Week">
        <ToggleGroupItem value="Day">Day</ToggleGroupItem>
        <ToggleGroupItem value="Week">Week</ToggleGroupItem>
        <ToggleGroupItem value="Month">Month</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup aria-label="View" defaultValue="board">
        <ToggleGroupItem value="list" icon={<List />}>
          List
        </ToggleGroupItem>
        <ToggleGroupItem value="board" icon={<Columns3 />}>
          Board
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup aria-label="Alignment" defaultValue="left">
        <ToggleGroupItem value="left" aria-label="Left" icon={<TextAlignStart />} />
        <ToggleGroupItem value="center" aria-label="Center" icon={<TextAlignCenter />} />
        <ToggleGroupItem value="right" aria-label="Right" icon={<TextAlignEnd />} />
        <ToggleGroupItem value="justify" aria-label="Justify" icon={<TextAlignJustify />} />
      </ToggleGroup>
    </div>
  )
}

export function Stretch() {
  return PILLS.map((pill) => (
    <ToggleGroup key={pill} aria-label={`Range, ${pill} pill`} variant={pill} sliding="stretch" defaultValue="Day">
      {RANGES.map((range) => (
        <ToggleGroupItem key={range} value={range}>
          {range}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  ))
}

export function Glide() {
  return PILLS.map((pill) => (
    <ToggleGroup key={pill} aria-label={`Range, ${pill} pill`} variant={pill} sliding="glide" defaultValue="Day">
      {RANGES.map((range) => (
        <ToggleGroupItem key={range} value={range}>
          {range}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  ))
}

export function Bounce() {
  return PILLS.map((pill) => (
    <ToggleGroup key={pill} aria-label={`Range, ${pill} pill`} variant={pill} sliding="bounce" defaultValue="Day">
      {RANGES.map((range) => (
        <ToggleGroupItem key={range} value={range}>
          {range}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  ))
}

export function Off() {
  return PILLS.map((pill) => (
    <ToggleGroup key={pill} aria-label={`Range, ${pill} pill`} variant={pill} sliding="off" defaultValue="Day">
      {RANGES.map((range) => (
        <ToggleGroupItem key={range} value={range}>
          {range}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  ))
}

export function Pills() {
  return (
    <>
      <ToggleGroup aria-label="Page, raised pill" variant="raised" defaultValue="translated">
        <ToggleGroupItem value="original">Original</ToggleGroupItem>
        <ToggleGroupItem value="translated">Translated</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup aria-label="Page, flat pill" variant="active" defaultValue="translated">
        <ToggleGroupItem value="original">Original</ToggleGroupItem>
        <ToggleGroupItem value="translated">Translated</ToggleGroupItem>
      </ToggleGroup>
    </>
  )
}

export function Filter() {
  const [shown, setShown] = useState('open')
  return (
    <div className="w-full max-w-64">
      <Card>
        <ToggleGroup aria-label="Tasks" value={shown} onValueChange={setShown}>
          <ToggleGroupItem value="open">Open</ToggleGroupItem>
          <ToggleGroupItem value="done">Done</ToggleGroupItem>
        </ToggleGroup>
        {TASKS.filter(({ state }) => state === shown).map(({ title }) => (
          <Text key={title} as="p">
            {title}
          </Text>
        ))}
      </Card>
    </div>
  )
}

export function Settings() {
  return (
    <div className="w-full max-w-120">
      <Card container>
        <Field>
          <FieldLabel>First day of the week</FieldLabel>
          <FieldDescription>Used in every calendar.</FieldDescription>
          <ToggleGroup aria-label="First day of the week" defaultValue="monday">
            <ToggleGroupItem value="monday">Monday</ToggleGroupItem>
            <ToggleGroupItem value="sunday">Sunday</ToggleGroupItem>
          </ToggleGroup>
        </Field>
      </Card>
    </div>
  )
}
