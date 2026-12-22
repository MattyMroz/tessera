'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Item } from '@mattymroz/tessera/item'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@mattymroz/tessera/menu'
import { ScrollArea } from '@mattymroz/tessera/scroll-area'
import { SortableList, type SortableLabels } from '@mattymroz/tessera/sortable-list'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import Ellipsis from 'lucide-react/icons/ellipsis'
import { useState } from 'react'

const LABELS: SortableLabels = {
  handle: (name) => `Move ${name}`,
  hint: 'Space lifts the row, the arrows move it, Space puts it down, Escape takes it back.',
  lifted: (name, place, count) => `${name} lifted, place ${place} of ${count}.`,
  moved: (name, place, count) => `${name}, place ${place} of ${count}.`,
  dropped: (name, place, count) => `${name} put down, place ${place} of ${count}.`,
  cancelled: (name, place) => `${name} is back in place ${place}.`,
}

const CHAPTERS = [
  { id: '1', name: 'The harbour at night', about: 'Mara arrives with the last ferry', pages: 24 },
  { id: '2', name: 'A letter without a sender', about: 'Nobody in town knows the handwriting', pages: 21 },
  { id: '3', name: 'What the lighthouse keeper heard on the longest night', about: 'Three bells, then silence', pages: 28 },
  { id: '4', name: 'Low tide', about: 'The old pier comes out of the water', pages: 19 },
  { id: '5', name: 'Salt and paper', about: 'The archive is wet, the maps are not', pages: 22 },
  { id: '6', name: 'The second bell', about: 'Someone rings it from inside', pages: 18 },
  { id: '7', name: 'North wind', about: 'No boat leaves for a week', pages: 20 },
  { id: '8', name: 'A key for every door', about: 'One of them fits nothing', pages: 23 },
  { id: '9', name: 'The man on the ferry', about: 'He was on it both ways', pages: 25 },
  { id: '10', name: 'Under the pier', about: 'What the tide has kept', pages: 21 },
  { id: '11', name: 'The keeper speaks', about: 'And then he does not', pages: 26 },
  { id: '12', name: 'First ferry', about: 'Mara leaves, the light stays on', pages: 30 },
]

export function Preview() {
  const [chapters, setChapters] = useState(CHAPTERS)
  return (
    <div className="w-96 max-w-full">
      <Card>
        <CardHeader
          level={2}
          title="Chapters"
          action={
            <Button variant="soft" disabled={chapters === CHAPTERS} onClick={() => setChapters(CHAPTERS)}>
              Reset
            </Button>
          }
        />
        <ScrollArea aria-label="Chapters" maxHeight={336}>
          <SortableList aria-label="Chapters" items={chapters} onItemsChange={setChapters} labels={LABELS}>
            {({ name, about, pages }) => <Item title={name} description={about} trail={pages} />}
          </SortableList>
        </ScrollArea>
      </Card>
    </div>
  )
}

const LAYERS = [
  { id: 'bubbles', name: 'Speech bubbles' },
  { id: 'effects', name: 'Sound effects' },
  { id: 'lines', name: 'Line art' },
  { id: 'tones', name: 'Screen tones' },
  { id: 'paper', name: 'Paper' },
]

export function Tiles() {
  const [layers, setLayers] = useState(LAYERS)
  return (
    <div className="w-72 max-w-full">
      <SortableList aria-label="Layers" items={layers} onItemsChange={setLayers} labels={LABELS} />
    </div>
  )
}

export function Numbers() {
  const [layers, setLayers] = useState(LAYERS)
  return (
    <div className="w-72 max-w-full">
      <SortableList numbers aria-label="Numbered layers" items={layers} onItemsChange={setLayers} labels={LABELS} />
    </div>
  )
}

export function Plain() {
  const [layers, setLayers] = useState(LAYERS)
  return (
    <div className="w-72 max-w-full">
      <SortableList variant="plain" aria-label="Plain layers" items={layers} onItemsChange={setLayers} labels={LABELS} />
    </div>
  )
}

const STEPS = [
  { id: 'clean', name: 'Clean the pages', about: 'Remove the original text and draw the background again where it was cut.' },
  { id: 'translate', name: 'Translate', about: 'Keep the names from the glossary.' },
  { id: 'letter', name: 'Letter the bubbles', about: 'Use the typeface of the series. Sound effects are drawn by hand, in the style of the page, not typed.' },
  { id: 'proof', name: 'Proofread' },
]

type Step = (typeof STEPS)[number]

export function Steps() {
  const [steps, setSteps] = useState(STEPS)
  const send = (step: Step, to: 'top' | 'bottom') => {
    const others = steps.filter(({ id }) => id !== step.id)
    setSteps(to === 'top' ? [step, ...others] : [...others, step])
  }
  return (
    <div className="w-96 max-w-full">
      <SortableList numbers aria-label="Steps" items={steps} onItemsChange={setSteps} labels={LABELS}>
        {(step) => (
          <Item
            title={step.name}
            description={step.about}
            actions={
              <Menu>
                <MenuTrigger icon={<Ellipsis />} aria-label={`More for ${step.name}`} />
                <MenuContent>
                  <MenuItem onClick={() => send(step, 'top')}>Move to the top</MenuItem>
                  <MenuItem onClick={() => send(step, 'bottom')}>Move to the bottom</MenuItem>
                </MenuContent>
              </Menu>
            }
          />
        )}
      </SortableList>
    </div>
  )
}

export function Sorted() {
  const [chapters, setChapters] = useState(CHAPTERS.slice(0, 6))
  const sort = (by: string) => setChapters(chapters.toSorted((a, b) => (by === 'name' ? a.name.localeCompare(b.name) : a.pages - b.pages)))
  return (
    <div className="flex w-80 max-w-full flex-col gap-group">
      <ToggleGroup aria-label="Sort by" onValueChange={sort}>
        <ToggleGroupItem value="name">Name</ToggleGroupItem>
        <ToggleGroupItem value="pages">Pages</ToggleGroupItem>
      </ToggleGroup>
      <SortableList aria-label="Sorted chapters" items={chapters} onItemsChange={setChapters} labels={LABELS}>
        {({ name, pages }) => <Item title={name} trail={pages} />}
      </SortableList>
    </div>
  )
}
