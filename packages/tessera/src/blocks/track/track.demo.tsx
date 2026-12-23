'use client'

import { Box } from '@mattymroz/tessera/blocks/box'
import { Track, TRACK_LOOKS, TRACK_SHARES } from '@mattymroz/tessera/blocks/track'

const TILES = ['One', 'Two', 'Thirteen'] as const

function Tiles() {
  return TILES.map((name) => (
    <Box key={name} look="ghost">
      {name}
    </Box>
  ))
}

export function Preview() {
  return TRACK_LOOKS.map((look) => (
    <Track key={look} look={look}>
      <Tiles />
    </Track>
  ))
}

export function Shares() {
  return TRACK_SHARES.map((share) => (
    <Track key={share} look="well" share={share}>
      <Tiles />
    </Track>
  ))
}

export function Shapes() {
  return (
    <>
      <Track look="well" axis="column">
        <Tiles />
      </Track>
      <Track look="well" columns={2}>
        <Tiles />
      </Track>
      <Track look="well" wrap>
        <Tiles />
      </Track>
      <Track look="none" joint>
        {TILES.map((name) => (
          <Box key={name} look="soft">
            {name}
          </Box>
        ))}
      </Track>
    </>
  )
}
