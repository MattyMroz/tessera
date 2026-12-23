'use client'

import { Swap } from '@mattymroz/tessera/blocks/swap'
import { Button } from '@mattymroz/tessera/button'
import { Group } from '@mattymroz/tessera/group'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

const STEPS = [
  { key: 'pages', words: '1 page' },
  { key: 'pages', words: '5 pages' },
  { key: 'end', words: 'All read' },
] as const

const SAME = ['Saved', 'Saved']

export function Words() {
  const [step, setStep] = useState(0)
  const { key, words } = STEPS[step] ?? STEPS[0]
  return (
    <Group>
      <Swap data-outer="" flow="slide">
        <Text key={key}>{words}</Text>
      </Swap>
      <Swap data-nest="" flow="slide">
        <Text key={key}>
          <Swap>{words}</Swap>
        </Text>
      </Swap>
      <Swap longest={SAME}>Saved</Swap>
      <Button onClick={() => setStep(step + 1)}>Next</Button>
    </Group>
  )
}
