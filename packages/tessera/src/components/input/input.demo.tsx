'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import Copy from 'lucide-react/icons/copy'
import Globe from 'lucide-react/icons/globe'
import SearchIcon from 'lucide-react/icons/search'
import { useState } from 'react'

const ADDRESS = 'https://tessera.example/chapters/12/pages/3/bubbles/14/history/2026-12-23'

export function Preview() {
  const [title, setTitle] = useState('')
  return (
    <Group>
      <Input label="Title" placeholder="Title of the chapter" value={title} onValueChange={setTitle} />
      <Text quiet>{title === '' ? 'Nothing written yet' : title}</Text>
    </Group>
  )
}

export function InRow() {
  return <Input label="Name" placeholder="Name" />
}

export function Ends() {
  return (
    <Group>
      <Input label="Search" icon={<SearchIcon />} placeholder="Search" />
      <Input label="Site" type="url" icon={<Globe />} defaultValue="tessera.example" />
      <Input label="Width" end="px" defaultValue="1200" />
      <Input label="Invite" defaultValue={ADDRESS} readOnly end={<Button variant="ghost" icon={<Copy />} label="Copy the address" />} />
      <Input label="Coupon" placeholder="Coupon" end={<Button variant="raised">Apply</Button>} />
    </Group>
  )
}

export function BesideButtons() {
  return (
    <Card title="Everything on one line">
      <Group>
        <Input label="Name" defaultValue="Ada Lovelace" />
        <ToggleGroup label="Updates" defaultValue="daily">
          <ToggleGroupItem value="daily">Daily</ToggleGroupItem>
          <ToggleGroupItem value="weekly">Weekly</ToggleGroupItem>
        </ToggleGroup>
        <Button>Save</Button>
      </Group>
      <Input label="Whole width" placeholder="In a column it takes the whole width" />
    </Card>
  )
}

export function Extremes() {
  return (
    <Group>
      <Input label="Long value" defaultValue={ADDRESS} />
      <Input label="Long hint" placeholder="A hint that is far too long for the place it has" />
      <Input label="Disabled" defaultValue="Not now" disabled />
      <Input label="Disabled and empty" icon={<SearchIcon />} placeholder="Not now" disabled />
    </Group>
  )
}
