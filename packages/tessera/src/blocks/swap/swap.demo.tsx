'use client'

import { Swap, SWAP_FLOWS } from '@mattymroz/tessera/blocks/swap'
import { Button } from '@mattymroz/tessera/button'
import { Group } from '@mattymroz/tessera/group'
import { useState } from 'react'

const WORDS = ['Save', 'Saving', 'Saved'] as const

export function Preview() {
  const [turn, setTurn] = useState(0)
  return (
    <Group axis="column">
      {SWAP_FLOWS.map((flow) => (
        <Button key={flow} variant="soft" onClick={() => setTurn(turn + 1)}>
          <Swap flow={flow} align="center" longest={WORDS}>
            {WORDS[turn % WORDS.length]}
          </Swap>
        </Button>
      ))}
    </Group>
  )
}
