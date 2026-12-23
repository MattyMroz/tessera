'use client'

import { Button } from '@mattymroz/tessera/button'
import { Checkbox, CheckboxGroup } from '@mattymroz/tessera/checkbox'
import { Field } from '@mattymroz/tessera/field'
import { Group } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { Select } from '@mattymroz/tessera/select'
import { Sheet, SheetClose } from '@mattymroz/tessera/sheet'
import { Slider } from '@mattymroz/tessera/slider'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

const STAGES = [
  { id: 'cleaned', title: 'Cleaned' },
  { id: 'translated', title: 'Translated' },
  { id: 'lettered', title: 'Lettered' },
]

const ORDERS = [
  { id: 'new', title: 'Newest first' },
  { id: 'old', title: 'Oldest first' },
  { id: 'name', title: 'By name' },
]

const GENRES = ['Action', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Mystery', 'Romance', 'Sports'] as const

const NOTES = Array.from({ length: 14 }, (_, index) => `Page ${index + 1}. The sound of the rain is drawn into the wall, so it stays as it is and gets a small note under the panel.`)

const percent = (value: number): string => `${value}%`

export function Preview() {
  return (
    <Sheet
      trigger={<Button variant="raised">Chapter details</Button>}
      title="Chapter 12"
      description="24 pages, changed today at 14:20 by Ada."
      closeLabel="Close"
      actions={
        <>
          <SheetClose variant="ghost">Cancel</SheetClose>
          <SheetClose>Save</SheetClose>
        </>
      }
    >
      <Field label="Title">
        <Input defaultValue="Night train" />
      </Field>
      <Field label="Stage">
        <Select items={STAGES} placeholder="Choose a stage" defaultValue="translated" />
      </Field>
      <Slider label="Letter size" defaultValue={62} format={percent} />
      <Switch defaultChecked description="Everyone with the link can read it.">
        Published
      </Switch>
    </Sheet>
  )
}

export function FromTheBottom() {
  return (
    <Sheet
      side="bottom"
      trigger={<Button variant="raised">Sort and filter</Button>}
      title="Sort and filter"
      closeLabel="Close"
      actions={
        <>
          <SheetClose variant="ghost">Clear</SheetClose>
          <SheetClose>Show 48 series</SheetClose>
        </>
      }
    >
      <Field label="Order">
        <Select items={ORDERS} placeholder="Choose an order" defaultValue="new" />
      </Field>
      <Switch defaultChecked>Only unread</Switch>
      <Switch>Only downloaded</Switch>
    </Sheet>
  )
}

export function FromTheLeft() {
  return (
    <Sheet side="left" width="side" trigger={<Button variant="raised">Genres</Button>} title="Genres" closeLabel="Close">
      <CheckboxGroup label="Genres" defaultChosenItems={['Drama', 'Mystery']}>
        {GENRES.map((genre) => (
          <Checkbox key={genre} value={genre}>
            {genre}
          </Checkbox>
        ))}
      </CheckboxGroup>
    </Sheet>
  )
}

export function Long() {
  return (
    <Sheet trigger={<Button variant="raised">Notes</Button>} title="Notes to chapter 12" width="narrow" closeLabel="Close" actions={<SheetClose>Done</SheetClose>}>
      <Group axis="column">
        {NOTES.map((note) => (
          <Text key={note}>{note}</Text>
        ))}
      </Group>
    </Sheet>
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
      <Sheet open={open} onOpenChange={setOpen} title="Led by the app" width="narrow" closeLabel="Close" />
    </Group>
  )
}

export function Extremes() {
  return (
    <Sheet
      defaultOpen
      side="bottom"
      width="narrow"
      title="A title that is long enough to take two lines in a narrow panel"
      description="Averyveryverylongwordwithoutasinglespaceinsideit"
      closeLabel="Close"
      actions={
        <>
          <SheetClose variant="ghost">Not now</SheetClose>
          <SheetClose>Replace everything</SheetClose>
        </>
      }
    />
  )
}
