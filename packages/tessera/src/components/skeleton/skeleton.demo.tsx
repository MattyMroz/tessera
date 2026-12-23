'use client'

import { Avatar } from '@mattymroz/tessera/avatar'
import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Field } from '@mattymroz/tessera/field'
import { Group } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { Progress } from '@mattymroz/tessera/progress'
import { Skeleton } from '@mattymroz/tessera/skeleton'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { useState } from 'react'

type Note = { readonly author: string; readonly time: string; readonly words: string }

const NOTE: Note = {
  author: 'Ada Lovelace',
  time: 'Yesterday at 18:40',
  words: 'The sound effects on page 12 are still in Japanese. I will redraw them tonight and send the chapter to proofreading.',
}

const READERS = [
  { name: 'Ada Lovelace', place: 'Page 12 of 40', role: 'Owner' },
  { name: 'Alan Turing', place: 'Page 3 of 40', role: 'Editor' },
  { name: 'Grace Hopper', place: 'Finished', role: 'Editor' },
]

const NUMBERS = [
  { title: 'Bubbles', value: '1,240', change: '86 more than last week' },
  { title: 'Pages', value: '96', change: 'The same as last week' },
]

export function Preview() {
  const [note, setNote] = useState<Note>()
  const isHere = note !== undefined
  return (
    <Card title="Last note" actions={<Button onClick={() => setNote(isHere ? undefined : NOTE)}>{isHere ? 'Load again' : 'Show the note'}</Button>}>
      <Skeleton busy={!isHere} label="Loading the last note">
        <Group columns={['hug', 'fill']}>
          <Avatar label={note?.author ?? ''} />
          <Group axis="column" gap="seam">
            <Text kind="label">{note?.author}</Text>
            <Text kind="caption" quiet>
              {note?.time}
            </Text>
          </Group>
        </Group>
        <Text lines={3}>{note?.words}</Text>
      </Skeleton>
    </Card>
  )
}

export function KnownWords() {
  const [busy, setBusy] = useState(true)
  return (
    <Card title="Readers" action={<Button onClick={() => setBusy(!busy)}>{busy ? 'Finish' : 'Refresh'}</Button>}>
      <Skeleton busy={busy} label="Loading the readers">
        {READERS.map(({ name, place, role }) => (
          <Group key={name} columns={['hug', 'fill', 'hug']}>
            <Avatar label={name} />
            <Group axis="column" gap="seam">
              <Text kind="label">{name}</Text>
              <Text kind="caption" quiet>
                {place}
              </Text>
            </Group>
            <Group>
              <Badge>{role}</Badge>
            </Group>
          </Group>
        ))}
      </Skeleton>
    </Card>
  )
}

export function SideBySide() {
  return (
    <Group columns={2}>
      {NUMBERS.map(({ title, value, change }) => (
        <Card key={title} title={title}>
          <Skeleton busy label={`Counting ${title}`}>
            <Group axis="column" gap="inset">
              <Text kind="lead">{value}</Text>
              <Text quiet>{change}</Text>
            </Group>
          </Skeleton>
        </Card>
      ))}
    </Group>
  )
}

export function Controls() {
  return (
    <Skeleton busy label="Loading the settings">
      <Card
        title="Reading"
        description="It stays the same on every device."
        actions={
          <>
            <Button variant="ghost">Cancel</Button>
            <Button>Save</Button>
          </>
        }
      >
        <Field label="Name" hint="Readers see it.">
          <Input defaultValue="Ada" />
        </Field>
        <ToggleGroup label="Pages" defaultValue="one">
          <ToggleGroupItem value="one">One</ToggleGroupItem>
          <ToggleGroupItem value="two">Two</ToggleGroupItem>
        </ToggleGroup>
        <Switch defaultChecked>Quiet hours</Switch>
        <Progress label="Pages" value={40} />
      </Card>
    </Skeleton>
  )
}

export function Extremes() {
  return (
    <Group axis="column">
      <Skeleton busy label="Loading a word">
        <Text />
      </Skeleton>
      <Skeleton busy label="Loading a paragraph">
        <Text>
          A paragraph whose words are known, so every line of the skeleton is as long as the line that will stand there. The last line ends where
          the words end.
        </Text>
      </Skeleton>
      <Skeleton busy={false} label="Loading nothing">
        <Text>Here already</Text>
      </Skeleton>
    </Group>
  )
}
