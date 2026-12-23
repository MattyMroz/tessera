'use client'

import { Box } from '@mattymroz/tessera/blocks/box'
import { Pill } from '@mattymroz/tessera/blocks/pill'
import { Split } from '@mattymroz/tessera/blocks/split'
import { Surface } from '@mattymroz/tessera/blocks/surface'
import { TILE_GROUP, Track, TRACK_SHARES } from '@mattymroz/tessera/blocks/track'
import Bold from 'lucide-react/icons/bold'
import Ellipsis from 'lucide-react/icons/ellipsis'
import Italic from 'lucide-react/icons/italic'
import Link from 'lucide-react/icons/link'

const TILES = ['One', 'Two', 'Thirteen'] as const

function Tiles() {
  return TILES.map((name) => (
    <Box key={name} look="ghost">
      {name}
    </Box>
  ))
}

export function Preview() {
  return (['well', 'float', 'none'] as const).map((look) => (
    <Track key={look} look={look}>
      <Tiles />
    </Track>
  ))
}

export function Strip() {
  return (
    <div>
      <Track look="folder" share="content" role="tablist" aria-label="Numbers">
        <Pill look="folder" />
        {TILES.map((name, index) => (
          <Box key={name} as="button" look="ghost" role="tab" aria-selected={index === 1}>
            {name}
          </Box>
        ))}
      </Track>
      <Surface level="card" joined="top" width="narrow">
        The strip has the height of a control and stands on its sheet.
      </Surface>
    </div>
  )
}

export function More() {
  return (['float', 'none'] as const).map((look) => (
    <Track key={look} look={look} share="content" more={<Box as="button" look="ghost" icon={<Ellipsis />} aria-label="More tools" />}>
      <Box as="button" look="ghost" icon={<Bold />} aria-label="Bold" />
      <Box as="button" look="ghost" icon={<Italic />} aria-label="Italic" />
      <Split axis="column" />
      <Box as="button" look="ghost" icon={<Link />} aria-label="Link" />
    </Track>
  ))
}

export function Grid() {
  return (
    <Track look="none" columns={7}>
      {[1, 8].map((first) => (
        <div key={first} {...TILE_GROUP}>
          {Array.from({ length: 7 }, (_, index) => (
            <Box key={index} look="ghost">
              {first + index}
            </Box>
          ))}
        </div>
      ))}
    </Track>
  )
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
