'use client'

import { Surface } from '@mattymroz/tessera/blocks/surface'
import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Field } from '@mattymroz/tessera/field'
import { Group, type GroupProps } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { Slider } from '@mattymroz/tessera/slider'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

const BOOKS = [
  ['Night train', '12 chapters'],
  ['Paper town', '4 chapters'],
  ['Salt and tea', '31 chapters'],
] as const

function Books({ columns }: Pick<GroupProps, 'columns'>) {
  return (
    <Group columns={columns}>
      {BOOKS.map(([title, length]) => (
        <Card key={title} title={title}>
          <Text quiet>{length}</Text>
        </Card>
      ))}
    </Group>
  )
}

export function Preview() {
  const [room, setRoom] = useState(100)
  return (
    <Group axis="column" gap="section">
      <Slider label="Room" min={25} max={100} value={room} onValueChange={setRoom} format={(value) => `${value}%`} />
      <div style={{ inlineSize: `${room}%` }}>
        <Surface level="canvas">
          <Books columns="fit" />
          <Card title="Account" actions={<Button>Save</Button>}>
            <Field label="Name" aside>
              <Input defaultValue="Ada Lovelace" />
            </Field>
            <Field label="Email" aside hint="Only you see it">
              <Input defaultValue="ada@example.com" />
            </Field>
          </Card>
        </Surface>
      </div>
    </Group>
  )
}

export function Right() {
  return (
    <Surface level="canvas" width="narrow">
      <Books columns="fit" />
    </Surface>
  )
}

export function Wrong() {
  return (
    <Surface level="canvas" width="narrow">
      <Books columns={BOOKS.length} />
    </Surface>
  )
}
