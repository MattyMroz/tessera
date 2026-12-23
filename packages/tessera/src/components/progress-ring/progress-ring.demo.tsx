'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { ProgressRing } from '@mattymroz/tessera/progress-ring'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

const STEP = 15
const ALL = 100
const STEPS = 5

export function Preview() {
  const [done, setDone] = useState(46)
  return (
    <Card title="Chapter 12" actions={<Button onClick={() => setDone(done >= ALL ? 0 : Math.min(ALL, done + STEP))}>Next pages</Button>}>
      <Group columns={3}>
        <ProgressRing label="Translated" value={done} />
        <ProgressRing label="Checked" value={3} max={STEPS} format={(value) => `${value}/${STEPS}`} />
        <ProgressRing label="Uploading" value={null} />
      </Group>
    </Card>
  )
}

export function InRow() {
  return (
    <>
      <ProgressRing label="Pages" value={64} bare />
      <ProgressRing label="Waiting for the server" value={null} bare />
    </>
  )
}

export function BesideWords() {
  return (
    <Group axis="column">
      <Group>
        <ProgressRing label="Setup" value={3} max={STEPS} bare />
        <Text>3 of 5 steps</Text>
      </Group>
      <Group>
        <ProgressRing label="Space on the disk" value={97} bare />
        <Text>97% of the disk is full</Text>
      </Group>
    </Group>
  )
}

export function Extremes() {
  return (
    <Group>
      <ProgressRing label="Nothing yet" value={0} />
      <ProgressRing label="A crumb" value={1} />
      <ProgressRing label="Almost" value={99} />
      <ProgressRing label="Everything" value={ALL} />
      <ProgressRing label="More than everything" value={ALL + STEP} />
    </Group>
  )
}
