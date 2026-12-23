'use client'

import { Box } from '@mattymroz/tessera/blocks/box'
import { Group, GROUP_ALIGNS, GROUP_GAPS } from '@mattymroz/tessera/blocks/group'
import { Text } from '@mattymroz/tessera/blocks/text'

const THINGS = ['One', 'Two', 'Three'] as const

function Things() {
  return THINGS.map((name) => (
    <Box key={name} look="soft">
      {name}
    </Box>
  ))
}

export function Preview() {
  return GROUP_GAPS.map((gap) => (
    <Group key={gap} gap={gap}>
      <Things />
      <Text quiet>{gap}</Text>
    </Group>
  ))
}

export function Aligned() {
  return GROUP_ALIGNS.map((align) => (
    <Group key={align} axis="column" align={align}>
      <Things />
    </Group>
  ))
}

export function Grids() {
  return (
    <>
      <Group columns="fit">
        <Things />
      </Group>
      <Group columns={['hug', 'fill', 0.5]}>
        <Things />
      </Group>
      <Group columns={3} below="medium">
        <Things />
      </Group>
    </>
  )
}
