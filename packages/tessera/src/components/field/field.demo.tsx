'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Field } from '@mattymroz/tessera/field'
import { Group } from '@mattymroz/tessera/group'
import { Input } from '@mattymroz/tessera/input'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { useState } from 'react'

const LONGEST = 24

export function Preview() {
  const [title, setTitle] = useState('Night train')
  const over = title.length - LONGEST
  return (
    <Card title="Chapter">
      <Field label="Title" end={`${title.length} of ${LONGEST}`} hint="Readers see it on the cover." error={over > 0 && `Too long by ${over}.`}>
        <Input value={title} onValueChange={setTitle} />
      </Field>
      <Field label="Readers" hint="You can change it later.">
        <ToggleGroup defaultValue="all">
          <ToggleGroupItem value="all">Everyone</ToggleGroupItem>
          <ToggleGroupItem value="members">Members</ToggleGroupItem>
        </ToggleGroup>
      </Field>
    </Card>
  )
}

export function Checked() {
  return (
    <Card title="Invite">
      <Field label="Email" hint="They have to confirm this address.">
        <Input type="email" required />
      </Field>
      <Field label="Page" hint="Letters, digits and dashes." validate={(page) => (/^[\w-]*$/.test(String(page)) ? null : 'Use only letters, digits and dashes.')}>
        <Input />
      </Field>
    </Card>
  )
}

export function Aside() {
  return (
    <Card title="Profile">
      <Field aside label="Name">
        <Input defaultValue="Ada Lovelace" />
      </Field>
      <Field aside label="Address of your page" hint="Letters, digits and dashes.">
        <Input defaultValue="ada" />
      </Field>
      <Field aside label="Updates">
        <ToggleGroup defaultValue="daily">
          <ToggleGroupItem value="daily">Daily</ToggleGroupItem>
          <ToggleGroupItem value="weekly">Weekly</ToggleGroupItem>
        </ToggleGroup>
      </Field>
    </Card>
  )
}

export function OverARow() {
  return (
    <Field label="Invite link" hint="Anyone with the link can read.">
      <Group columns={['fill', 'hug']}>
        <Input defaultValue="https://tessera.example/i/4f9a" readOnly />
        <Button variant="soft">Copy</Button>
      </Group>
    </Field>
  )
}

export function Extremes() {
  return (
    <Card>
      <Field label="A name that is long enough to take two lines when the card is narrow, because nobody shortened it" end="Optional">
        <Input />
      </Field>
      <Field label="Taken" error="This name is taken, and the sentence that says so is long enough to take two lines in a narrow card.">
        <Input defaultValue="ada" />
      </Field>
      <Field label="Off" hint="Nothing can be changed here." disabled>
        <Input defaultValue="Not now" />
      </Field>
    </Card>
  )
}
