'use client'

import { Box } from '@mattymroz/tessera/blocks/box'
import { Group } from '@mattymroz/tessera/blocks/group'
import { Text } from '@mattymroz/tessera/blocks/text'
import { Fragment } from 'react'

const LOOKS = ['solid', 'raised', 'soft', 'ghost'] as const
const CHOSEN = 'chosen'
const CAN_BE_CHOSEN: readonly string[] = ['soft', 'ghost']

const STATES = [
  ['rest', {}],
  ['pointed', { 'data-lit': '' }],
  ['pressed', { 'data-pressing': '' }],
  [CHOSEN, { 'data-chosen': '' }],
  ['off', { 'data-disabled': '' }],
] as const

const TILES = ['Day', 'Week', 'Month'] as const

export function Preview() {
  return (
    <Group columns={['hug', 'fill', 'fill', 'fill', 'fill', 'fill']}>
      <span />
      {STATES.map(([state]) => (
        <Text key={state} kind="caption" quiet>
          {state}
        </Text>
      ))}
      {LOOKS.map((look) => (
        <Fragment key={look}>
          <Box look="bare">
            <Text kind="caption" quiet>
              {look}
            </Text>
          </Box>
          {STATES.map(([state, marks]) =>
            state === CHOSEN && !CAN_BE_CHOSEN.includes(look) ? (
              <span key={state} />
            ) : (
              <Box key={state} look={look} {...marks}>
                Save
              </Box>
            ),
          )}
        </Fragment>
      ))}
    </Group>
  )
}

export function Right() {
  return (
    <Group gap="seam">
      {TILES.map((tile, place) => (
        <Box key={tile} look="ghost" data-lit={place === 1 ? '' : undefined} data-chosen={place === 0 ? '' : undefined}>
          {tile}
        </Box>
      ))}
    </Group>
  )
}

export function Wrong() {
  return (
    <Group gap="seam">
      {TILES.map((tile, place) => (
        <Box key={tile} look="ghost" data-lit={place === 0 ? '' : undefined} data-chosen={place === 1 ? '' : undefined}>
          {tile}
        </Box>
      ))}
    </Group>
  )
}
