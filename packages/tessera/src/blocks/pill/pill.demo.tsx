'use client'

import { Box } from '@mattymroz/tessera/blocks/box'
import { Pill, PILL_LOOKS } from '@mattymroz/tessera/blocks/pill'
import { Track } from '@mattymroz/tessera/blocks/track'
import { useState } from 'react'

const TILES = ['One', 'Two', 'Three'] as const

function Tiles() {
  const [chosen, choose] = useState<string>('One')
  return TILES.map((name) => (
    <Box key={name} as="button" look="ghost" aria-pressed={name === chosen} onClick={() => choose(name)}>
      {name}
    </Box>
  ))
}

export function Preview() {
  return PILL_LOOKS.map((look) => (
    <Track key={look} look="well">
      <Pill look={look} />
      <Tiles />
    </Track>
  ))
}
