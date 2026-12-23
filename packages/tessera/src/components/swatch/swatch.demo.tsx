'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Field } from '@mattymroz/tessera/field'
import { Group } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { Swatch } from '@mattymroz/tessera/swatch'
import { Text } from '@mattymroz/tessera/text'
import { useState, type SubmitEvent } from 'react'

const COLORS = [
  { id: 'red', title: 'Red', color: '#ff3b30' },
  { id: 'amber', title: 'Amber', color: '#ffb300' },
  { id: 'green', title: 'Green', color: '#34c759' },
  { id: 'sky', title: 'Sky', color: '#32ade6' },
  { id: 'violet', title: 'Violet', color: '#7a5af8' },
  { id: 'pink', title: 'Pink', color: '#ff2d92' },
] as const

const MORE = [
  ...COLORS,
  { id: 'orange', title: 'Orange', color: '#ff7a00' },
  { id: 'lime', title: 'Lime', color: '#a4de02' },
  { id: 'teal', title: 'Teal', color: '#00b8a9' },
  { id: 'blue', title: 'Blue', color: '#0a6cff' },
  { id: 'indigo', title: 'Indigo', color: '#4b3fe4' },
  { id: 'brown', title: 'Brown', color: '#8a5a3b' },
  { id: 'white', title: 'White', color: '#ffffff' },
  { id: 'silver', title: 'Silver', color: '#c7c7cc' },
  { id: 'gray', title: 'Gray', color: '#8e8e93' },
  { id: 'graphite', title: 'Graphite', color: '#3a3a3c' },
  { id: 'black', title: 'Black', color: '#000000' },
] as const

export function Preview() {
  const [chosen, setChosen] = useState<(typeof COLORS)[number]['id']>('sky')
  return (
    <Card title="Calendar" actions={<Button>Save</Button>}>
      <Field label="Name">
        <Input defaultValue="New chapters" />
      </Field>
      <Field label="Color">
        <Swatch items={COLORS} value={chosen} onValueChange={setChosen} />
      </Field>
    </Card>
  )
}

export function InRow() {
  return <Swatch label="Color of the note" items={COLORS} defaultValue="amber" />
}

export function Many() {
  const [chosen, setChosen] = useState<(typeof MORE)[number]['id']>('white')
  return (
    <Card title="Color of the page">
      <Swatch label="Color of the page" items={MORE} value={chosen} onValueChange={setChosen} />
      <Text quiet>{MORE.find(({ id }) => id === chosen)?.title}</Text>
    </Card>
  )
}

export function InForm() {
  const [sent, setSent] = useState('')
  const send = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const color = new FormData(event.currentTarget).get('color')
    setSent(typeof color === 'string' ? color : '')
  }
  return (
    <Group as="form" axis="column" onSubmit={send}>
      <Swatch label="Color of the label" name="color" required items={COLORS} />
      <Group>
        <Button type="submit">Send</Button>
        <Button type="reset" variant="ghost">
          Reset
        </Button>
        {sent !== '' && <Text quiet>{`Sent: ${sent}`}</Text>}
      </Group>
    </Group>
  )
}

export function Extremes() {
  const some = COLORS.map((item) => ({ ...item, disabled: item.id === 'green' || item.id === 'violet' }))
  return (
    <Group axis="column">
      <Swatch label="Nothing chosen" items={COLORS} />
      <Swatch label="Two that cannot be chosen" items={some} defaultValue="red" />
      <Swatch label="All of it out of use" items={COLORS} defaultValue="sky" disabled />
    </Group>
  )
}
