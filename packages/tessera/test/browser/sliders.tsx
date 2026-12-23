'use client'

import { Group } from '@mattymroz/tessera/group'
import { Slider } from '@mattymroz/tessera/slider'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

const EFFORTS = ['Off', 'Low', 'High', 'Most']

export function Edges() {
  const [said, setSaid] = useState<readonly string[]>([])
  const [isShut, setShut] = useState(false)
  const tell = (what: string) => (value: number) => setSaid((all) => [...all, `${what} ${value}`])
  return (
    <Group axis="column">
      <Slider label="Volume" defaultValue={100} onValueChange={tell('change')} onValueCommit={tell('save')} />
      <Slider label="Rooms" max={10} step={3} defaultValue={0} />
      <Slider label="Effort" max={3} defaultValue={0} format={(value) => EFFORTS[value] ?? ''} />
      <Slider label="Views" max={2_000_000} defaultValue={900} format={(value) => value.toLocaleString('en')} />
      <Slider label="Aufrufe" max={2_000_000} defaultValue={900} format={(value) => value.toLocaleString('de')} />
      <Slider label="Shut" defaultValue={20} disabled={isShut} onValueChange={() => setShut(true)} />
      <Slider label="No step" step={0} dots />
      <Text>{`Said: ${said.join(', ')}.`}</Text>
    </Group>
  )
}
