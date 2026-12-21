'use client'

import { Button } from '@mattymroz/tessera/button'
import { Field, FieldLabel } from '@mattymroz/tessera/field'
import { Input } from '@mattymroz/tessera/input'
import {
  Popover,
  PopoverActions,
  PopoverClose,
  PopoverDescription,
  PopoverDismiss,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@mattymroz/tessera/popover'
import { Select, SelectContent, SelectItem, SelectTrigger } from '@mattymroz/tessera/select'
import { Slider } from '@mattymroz/tessera/slider'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import Brush from 'lucide-react/icons/brush'
import Info from 'lucide-react/icons/info'
import MessageSquare from 'lucide-react/icons/message-square'
import Pencil from 'lucide-react/icons/pencil'
import { useRef, useState } from 'react'

const percent = (value: number) => `${value}%`
const pixels = (value: number) => `${value} px`
const ACCESS = { me: 'Only me', team: 'My team', link: 'Anyone with the link' }
const COMMENTS = [
  { name: 'Ada', text: 'The first line is too long for the balloon.' },
  { name: 'Grace', text: 'Shorter now: “You came back.” Does it still sound like her?' },
  { name: 'Ada', text: 'Better. Keep it.' },
]

export function Preview() {
  return (
    <Popover>
      <PopoverTrigger variant="raised">Share</PopoverTrigger>
      <PopoverPopup>
        <PopoverTitle>Share project</PopoverTitle>
        <PopoverDescription>The link works until you turn it off.</PopoverDescription>
        <div className="@container flex w-72 max-w-full flex-col gap-card">
          <Field>
            <FieldLabel>Link</FieldLabel>
            <Input readOnly defaultValue="tessera.app/p/winter" />
          </Field>
          <Field>
            <FieldLabel>Who can open it</FieldLabel>
            <Select defaultValue="team">
              <SelectTrigger variant="soft" placeholder="Who can open it" labels={ACCESS} />
              <SelectContent>
                {Object.entries(ACCESS).map(([value, name]) => (
                  <SelectItem key={value} value={value}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Switch defaultChecked>Let them comment</Switch>
        </div>
        <PopoverActions>
          <PopoverClose>Cancel</PopoverClose>
          <PopoverClose variant="solid">Copy link</PopoverClose>
        </PopoverActions>
        <PopoverDismiss aria-label="Close" />
      </PopoverPopup>
    </Popover>
  )
}

export function Actions() {
  return (
    <Popover>
      <PopoverTrigger variant="raised">Publish</PopoverTrigger>
      <PopoverPopup>
        <PopoverTitle>Publish the project</PopoverTitle>
        <PopoverDescription>It becomes visible to everyone with the link.</PopoverDescription>
        <PopoverActions>
          <PopoverClose>Cancel</PopoverClose>
          <PopoverClose variant="solid">Publish</PopoverClose>
        </PopoverActions>
      </PopoverPopup>
    </Popover>
  )
}

export function Corner() {
  return (
    <Popover>
      <PopoverTrigger variant="raised">Details</PopoverTrigger>
      <PopoverPopup>
        <PopoverTitle>Chapter 12</PopoverTitle>
        <PopoverDescription>24 pages, changed today at 14:20 by Ada.</PopoverDescription>
        <PopoverDismiss aria-label="Close" />
      </PopoverPopup>
    </Popover>
  )
}

export function Note() {
  return (
    <Popover>
      <PopoverTrigger variant="raised" aria-label="About the size" icon={<Info />} />
      <PopoverPopup>
        <PopoverDescription>The size is measured without the bleed.</PopoverDescription>
      </PopoverPopup>
    </Popover>
  )
}

export function Rename() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('Winter')
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger variant="outline" iconEnd={<Pencil />}>
        {name}
      </PopoverTrigger>
      <PopoverPopup>
        <PopoverTitle>Rename project</PopoverTitle>
        <PopoverDescription>The link to the project stays the same.</PopoverDescription>
        <form
          id="rename-project"
          className="flex flex-col"
          onSubmit={(event) => {
            event.preventDefault()
            setName(String(new FormData(event.currentTarget).get('name')))
            setOpen(false)
          }}
        >
          <Input name="name" aria-label="Project name" defaultValue={name} />
        </form>
        <PopoverActions>
          <PopoverClose>Cancel</PopoverClose>
          <Button variant="solid" type="submit" form="rename-project">
            Save
          </Button>
        </PopoverActions>
      </PopoverPopup>
    </Popover>
  )
}

export function BrushSettings() {
  const size = useRef<HTMLDivElement>(null)
  return (
    <Popover>
      <PopoverTrigger variant="soft" icon={<Brush />}>
        Brush
      </PopoverTrigger>
      <PopoverPopup initialFocus={size}>
        <PopoverTitle>Brush</PopoverTitle>
        <div className="flex w-64 max-w-full flex-col gap-card">
          <Slider ref={size} label="Size" min={1} max={100} defaultValue={24} format={pixels} />
          <Slider label="Hardness" min={0} max={100} defaultValue={60} format={percent} />
          <Slider label="Opacity" min={0} max={100} defaultValue={80} format={percent} />
          <Switch defaultChecked>Pressure changes the size</Switch>
          <Switch>Pressure changes the opacity</Switch>
        </div>
      </PopoverPopup>
    </Popover>
  )
}

export function Comments() {
  return (
    <Popover>
      <PopoverTrigger variant="soft" icon={<MessageSquare />}>
        3 comments
      </PopoverTrigger>
      <PopoverPopup>
        <PopoverTitle>Page 12, balloon 3</PopoverTitle>
        <ul className="flex w-72 max-w-full flex-col gap-card">
          {COMMENTS.map(({ name, text }) => (
            <li key={text} className="flex flex-col">
              <Text variant="label">{name}</Text>
              <Text>{text}</Text>
            </li>
          ))}
        </ul>
        <Input aria-label="Your answer" placeholder="Write an answer" />
        <PopoverActions>
          <PopoverClose>Close</PopoverClose>
          <PopoverClose variant="solid">Send</PopoverClose>
        </PopoverActions>
      </PopoverPopup>
    </Popover>
  )
}
