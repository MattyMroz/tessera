'use client'

import { Box, BOX_LOOKS } from '@mattymroz/tessera/blocks/box'
import { Group } from '@mattymroz/tessera/blocks/group'
import Plus from 'lucide-react/icons/plus'

export function Preview() {
  return (
    <Group>
      {BOX_LOOKS.map((look) => (
        <Box key={look} look={look} icon={<Plus />}>
          {look}
        </Box>
      ))}
    </Group>
  )
}

export function Axes() {
  return (
    <Group>
      <Box look="soft" tone="danger">
        danger
      </Box>
      <Box look="soft" hug>
        hug
      </Box>
      <Box look="soft" busy>
        busy
      </Box>
      <Box look="soft" icon={<Plus />} />
    </Group>
  )
}
