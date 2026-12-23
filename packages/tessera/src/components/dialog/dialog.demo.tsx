'use client'

import { Button } from '@mattymroz/tessera/button'
import { Dialog, DialogClose } from '@mattymroz/tessera/dialog'
import { Field } from '@mattymroz/tessera/field'
import { Group } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { useState, type SubmitEvent } from 'react'

const PARAGRAPHS = Array.from({ length: 12 }, (_, index) => `Page ${index + 1}. The letters on the shop sign are drawn by hand, so they are translated last.`)

export function Preview() {
  return (
    <Dialog
      trigger={<Button>New project</Button>}
      title="New project"
      description="Pages, glossary and people live in one place."
      closeLabel="Close"
      actions={
        <>
          <DialogClose variant="ghost">Cancel</DialogClose>
          <DialogClose>Create project</DialogClose>
        </>
      }
    >
      <ToggleGroup label="Kind" defaultValue="manga">
        <ToggleGroupItem value="manga">Manga</ToggleGroupItem>
        <ToggleGroupItem value="manhwa">Manhwa</ToggleGroupItem>
        <ToggleGroupItem value="comic">Comic</ToggleGroupItem>
      </ToggleGroup>
    </Dialog>
  )
}

export function Long() {
  return (
    <Dialog trigger={<Button variant="soft">Read the notes</Button>} title="Notes to chapter 12" closeLabel="Close" actions={<DialogClose>Done</DialogClose>}>
      <Group axis="column">
        {PARAGRAPHS.map((text) => (
          <Text key={text}>{text}</Text>
        ))}
      </Group>
    </Dialog>
  )
}

export function WithForm() {
  const [people, setPeople] = useState(['Ada'])
  const [isOpen, setOpen] = useState(false)
  const [mistake, setMistake] = useState('')
  const turn = (open: boolean): void => {
    setOpen(open)
    setMistake('')
  }
  const add = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const name = String(new FormData(event.currentTarget).get('person'))
    if (people.includes(name)) return setMistake(`${name} is already here.`)
    setPeople([...people, name])
    turn(false)
  }
  return (
    <Group>
      <Dialog
        trigger={<Button variant="soft">Add a person</Button>}
        open={isOpen}
        onOpenChange={turn}
        onSubmit={add}
        title="Add a person"
        width="narrow"
        closeLabel="Close"
        actions={
          <>
            <DialogClose variant="ghost">Cancel</DialogClose>
            <Button type="submit">Add</Button>
          </>
        }
      >
        <Field label="Name" error={mistake}>
          <Input name="person" required />
        </Field>
      </Dialog>
      <Text quiet>{people.join(', ')}</Text>
    </Group>
  )
}

export function LedByTheApp() {
  const [open, setOpen] = useState(false)
  return (
    <Group>
      <Button variant="soft" onClick={() => setOpen(true)}>
        Open from the app
      </Button>
      <Text quiet>{open ? 'Open' : 'Closed'}</Text>
      <Dialog open={open} onOpenChange={setOpen} title="Led by the app" width="narrow" closeLabel="Close" />
    </Group>
  )
}

export function Extremes() {
  return (
    <Dialog
      defaultOpen
      width="narrow"
      title="A title that is long enough to take two lines in a narrow window"
      description="Averyveryverylongwordwithoutasinglespaceinsideit"
      closeLabel="Close"
      actions={
        <>
          <DialogClose variant="ghost">Not now</DialogClose>
          <DialogClose>Replace everything</DialogClose>
        </>
      }
    />
  )
}
