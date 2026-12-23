'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Checkbox, CheckboxGroup } from '@mattymroz/tessera/checkbox'
import { Group } from '@mattymroz/tessera/group'
import { SelectionBar } from '@mattymroz/tessera/selection-bar'
import Archive from 'lucide-react/icons/archive'
import Download from 'lucide-react/icons/download'
import Send from 'lucide-react/icons/send'
import Trash2 from 'lucide-react/icons/trash-2'
import { useState } from 'react'

const CHAPTERS = ['Night train', 'The first snow', 'The road home', 'Lights in the harbor', 'A quiet morning', 'The clockmaker'] as const
const VOLUME = Array.from({ length: 24 }, (_, index) => `Chapter ${index + 1}`)
const NAMES = { label: 'What to do with the chosen chapters', closeLabel: 'Clear the selection', countLabel: (count: number) => `${count} selected` } as const

type Chapters = {
  readonly chapters: readonly string[]
  readonly chosen: readonly string[]
  readonly onChoose: (chosen: readonly string[]) => void
}

function List({ chapters, chosen, onChoose }: Chapters) {
  return (
    <CheckboxGroup label="Chapters" chosenItems={chosen} onChosenItemsChange={onChoose}>
      {chapters.map((chapter) => (
        <Checkbox key={chapter} value={chapter}>
          {chapter}
        </Checkbox>
      ))}
    </CheckboxGroup>
  )
}

export function Preview() {
  const [chapters, setChapters] = useState<readonly string[]>(CHAPTERS)
  const [chosen, setChosen] = useState<readonly string[]>(['The first snow', 'The road home'])
  const remove = (): void => {
    setChapters(chapters.filter((chapter) => !chosen.includes(chapter)))
    setChosen([])
  }
  return (
    <Group axis="column">
      <List chapters={chapters} chosen={chosen} onChoose={setChosen} />
      <SelectionBar {...NAMES} count={chosen.length} onClose={() => setChosen([])}>
        <Button variant="ghost" icon={<Download />}>
          Export
        </Button>
        <Button variant="ghost" icon={<Trash2 />} onClick={remove}>
          Delete
        </Button>
      </SelectionBar>
    </Group>
  )
}

export function OverList() {
  const [chosen, setChosen] = useState<readonly string[]>(['Chapter 2'])
  return (
    <Card title="Volume 1">
      <List chapters={VOLUME} chosen={chosen} onChoose={setChosen} />
      <SelectionBar {...NAMES} count={chosen.length} onClose={() => setChosen([])}>
        <Button variant="ghost" icon={<Download />}>
          Export
        </Button>
      </SelectionBar>
    </Card>
  )
}

export function Extremes() {
  const [chosen, setChosen] = useState<readonly string[]>(CHAPTERS)
  return (
    <Card title="Many things to do">
      <List chapters={CHAPTERS} chosen={chosen} onChoose={setChosen} />
      <SelectionBar {...NAMES} count={chosen.length} countLabel={(count) => `${count * 214} chapters in ${count} volumes`} onClose={() => setChosen([])}>
        <Button variant="ghost" icon={<Download />}>
          Export for the printer
        </Button>
        <Button variant="ghost" icon={<Send />}>
          Send to the team
        </Button>
        <Button variant="ghost" icon={<Archive />} disabled>
          Archive
        </Button>
        <Button variant="ghost" tone="danger" icon={<Trash2 />}>
          Delete
        </Button>
      </SelectionBar>
      <SelectionBar {...NAMES} count={0} onClose={() => undefined} />
    </Card>
  )
}
