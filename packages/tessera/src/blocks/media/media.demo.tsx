'use client'

import { Group } from '@mattymroz/tessera/blocks/group'
import { Mark } from '@mattymroz/tessera/blocks/mark'
import { Media, MEDIA_SIZES } from '@mattymroz/tessera/blocks/media'

export function Preview() {
  return (
    <Group>
      {MEDIA_SIZES.map((size) => (
        <Media key={size} shape="circle" size={size} fallback="A" cut over={<Mark look="dot" height="dot" tone="success" />} />
      ))}
    </Group>
  )
}
