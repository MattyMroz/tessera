'use client'

import { Text } from '@mattymroz/tessera/blocks/text'
import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Slider } from '@mattymroz/tessera/slider'
import { SIZES } from '@mattymroz/tessera/theme/choices'
import { useState } from 'react'

const ROLES = [
  ['display', 'The night train'],
  ['heading', 'The night train leaves'],
  ['title', 'The night train leaves at nine'],
  ['lead', 'The night train leaves at nine and nobody waves'],
  ['label', 'The night train leaves at nine'],
  ['body', 'The night train leaves at nine and nobody waves'],
  ['caption', 'The night train leaves at nine and nobody waves'],
  ['group', 'The night train'],
  ['code', 'train.leave({ hour: 21 })'],
] as const

export function Preview() {
  const [step, setStep] = useState(SIZES.indexOf('md'))
  return (
    <Group axis="column" gap="section">
      <Slider label="Height" min={0} max={SIZES.length - 1} dots value={step} onValueChange={setStep} format={(value) => SIZES[value] ?? ''} />
      <Group axis="column" size={SIZES[step]}>
        {ROLES.map(([kind, words]) => (
          <Group key={kind} axis="column" gap="inset">
            <Text kind="caption" quiet>
              {kind}
            </Text>
            <Text kind={kind}>{words}</Text>
          </Group>
        ))}
      </Group>
    </Group>
  )
}

export function Right() {
  return (
    <Card title="The night train" description="Chapter 12">
      <Text>Everybody on the platform looked at the clock.</Text>
      <Text kind="caption" quiet>
        Read 1200 times
      </Text>
    </Card>
  )
}

export function Wrong() {
  return (
    <Card>
      <Group axis="column" gap="inset">
        <Text kind="heading">The night train</Text>
        <Text kind="heading">Chapter 12</Text>
        <Text kind="title">Everybody on the platform looked at the clock.</Text>
        <Text kind="title">Read 1200 times</Text>
      </Group>
    </Card>
  )
}
