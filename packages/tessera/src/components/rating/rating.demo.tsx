'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Rating } from '@mattymroz/tessera/rating'
import { Text } from '@mattymroz/tessera/text'
import { useState, type SubmitEvent } from 'react'

const WORDS = ['Not rated yet', 'Weak', 'So-so', 'Good', 'Very good', 'Excellent']

const stars = (value: number, count: number) => `${value} of ${count} stars`

export function Preview() {
  const [value, setValue] = useState(3)
  return (
    <Card title="How was chapter 12?" actions={<Button>Send</Button>}>
      <Group>
        <Rating label="Chapter 12" value={value} onValueChange={setValue} valueLabel={stars} />
        <Text quiet>{WORDS[value]}</Text>
      </Group>
    </Card>
  )
}

export function InRow() {
  return <Rating label="Quality" defaultValue={4} valueLabel={stars} />
}

export function Halves() {
  const [value, setValue] = useState(3.5)
  return (
    <Group>
      <Rating label="Letters" halves value={value} onValueChange={setValue} valueLabel={stars} />
      <Text quiet numeric>
        {value.toFixed(1)}
      </Text>
    </Group>
  )
}

export function OnlyToRead() {
  return (
    <Group>
      <Rating label="All readers" readOnly value={4.3} valueLabel={stars} />
      <Text numeric>4.3</Text>
      <Text quiet>from 128 readers</Text>
    </Group>
  )
}

export function InForm() {
  const [sent, setSent] = useState('')
  const send = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const entries = [...new FormData(event.currentTarget)].map(([name, value]) => `${name}=${typeof value === 'string' ? value : value.name}`)
    setSent(entries.join('&'))
  }
  return (
    <Group as="form" axis="column" onSubmit={send}>
      <Rating label="Drawings" name="drawings" halves required valueLabel={stars} />
      <Group>
        <Button type="submit">Send</Button>
        <Button type="reset" variant="ghost">
          Reset
        </Button>
        {sent !== '' && <Text quiet>{sent}</Text>}
      </Group>
    </Group>
  )
}

export function Extremes() {
  return (
    <Group axis="column">
      <Rating label="Nothing chosen" valueLabel={stars} />
      <Rating label="Everything chosen" defaultValue={5} valueLabel={stars} />
      <Rating label="Seven stars" count={7} defaultValue={2} valueLabel={stars} />
      <Rating label="Out of use" disabled defaultValue={3} valueLabel={stars} />
    </Group>
  )
}
