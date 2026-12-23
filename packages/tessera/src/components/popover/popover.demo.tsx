'use client'

import { Button } from '@mattymroz/tessera/button'
import { Field } from '@mattymroz/tessera/field'
import { Group } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { Popover, PopoverClose } from '@mattymroz/tessera/popover'
import { Select } from '@mattymroz/tessera/select'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import Info from 'lucide-react/icons/info'
import Pencil from 'lucide-react/icons/pencil'
import { useState } from 'react'

const ACCESS = [
  { id: 'me', title: 'Only me' },
  { id: 'team', title: 'My team' },
  { id: 'link', title: 'Anyone with the link' },
]

const LINES = Array.from({ length: 20 }, (_, index) => `Line ${index + 1} of a description that does not fit in a low window.`)

export function Preview() {
  return (
    <Popover
      trigger={<Button variant="raised">Share</Button>}
      title="Share project"
      description="The link works until you turn it off."
      closeLabel="Close"
      actions={
        <>
          <PopoverClose variant="ghost">Cancel</PopoverClose>
          <PopoverClose>Copy link</PopoverClose>
        </>
      }
    >
      <Field label="Link">
        <Input readOnly defaultValue="tessera.app/p/winter" />
      </Field>
      <Field label="Who can open it">
        <Select items={ACCESS} placeholder="Choose who" defaultValue="team" />
      </Field>
      <Switch defaultChecked>Let them comment</Switch>
    </Popover>
  )
}

export function Note() {
  return (
    <Popover trigger={<Button variant="raised" icon={<Info />} label="About the size" />} label="About the size" width="side">
      The size is measured without the bleed.
    </Popover>
  )
}

export function Rename() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('Winter')
  const [draft, setDraft] = useState(name)
  const save = (): void => {
    setName(draft)
    setOpen(false)
  }
  return (
    <Popover
      trigger={
        <Button variant="raised" iconEnd={<Pencil />}>
          {name}
        </Button>
      }
      open={open}
      onOpenChange={setOpen}
      title="Rename project"
      description="The link to the project stays the same."
      actions={
        <>
          <PopoverClose variant="ghost">Cancel</PopoverClose>
          <Button onClick={save}>Save</Button>
        </>
      }
    >
      <Input label="Project name" value={draft} onValueChange={setDraft} />
    </Popover>
  )
}

export function Long() {
  return (
    <Popover trigger={<Button variant="raised">Read the notes</Button>} title="Notes to chapter 12" closeLabel="Close" actions={<PopoverClose>Done</PopoverClose>}>
      <Group axis="column">
        {LINES.map((line) => (
          <Text key={line}>{line}</Text>
        ))}
      </Group>
    </Popover>
  )
}

export function Extremes() {
  return (
    <Popover
      defaultOpen
      trigger={<Button variant="soft">Open at the start</Button>}
      title="A title that is long enough to take two lines in a narrow popover"
      description="Averyveryverylongwordwithoutasinglespaceinsideit"
      closeLabel="Close"
      actions={
        <>
          <PopoverClose variant="ghost">Not now</PopoverClose>
          <PopoverClose>Replace everything</PopoverClose>
        </>
      }
    />
  )
}
