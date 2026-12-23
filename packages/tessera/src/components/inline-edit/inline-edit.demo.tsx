'use client'

import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Heading } from '@mattymroz/tessera/heading'
import { InlineEdit } from '@mattymroz/tessera/inline-edit'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

export function Preview() {
  const [saved, setSaved] = useState<readonly string[]>([])
  const save = (name: string) => setSaved((names) => [...names, name])
  return (
    <Card
      title={<InlineEdit label="Title" defaultValue="Night train" required onValueChange={save} />}
      description={<InlineEdit label="Description" placeholder="Add a description" onValueChange={save} />}
    >
      <Text>{saved.length === 0 ? 'Click the title and write.' : `Saved: ${saved.join(', ')}`}</Text>
    </Card>
  )
}

export function InRow() {
  return <InlineEdit label="Name" defaultValue="Chapter 12" />
}

export function InHeadings() {
  return (
    <Group axis="column">
      <Heading level={1}>
        <InlineEdit label="Page" defaultValue="Glossary" />
      </Heading>
      <Heading level={2}>
        <InlineEdit label="Section" defaultValue="Names of places" />
      </Heading>
      <Text kind="caption">
        <InlineEdit label="Note" defaultValue="Last changed by Ada" />
      </Text>
    </Group>
  )
}

export function Extremes() {
  return (
    <Card title={<InlineEdit label="Long title" defaultValue="A title that is far too long for the card it stands in, so it ends with three dots until it is written in" />}>
      <InlineEdit label="Empty" placeholder="Nothing yet" />
      <InlineEdit label="Off" defaultValue="It cannot be changed" disabled />
    </Card>
  )
}
