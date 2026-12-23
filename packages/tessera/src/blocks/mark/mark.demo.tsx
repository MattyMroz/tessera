'use client'

import { Group } from '@mattymroz/tessera/blocks/group'
import { Mark, MARK_HEIGHTS, MARK_TONES } from '@mattymroz/tessera/blocks/mark'
import Circle from 'lucide-react/icons/circle'

export function Preview() {
  return (
    <Group>
      <Mark look="icon">
        <Circle />
      </Mark>
      <Mark look="icon" quiet>
        <Circle />
      </Mark>
      <Mark look="spinner" />
      {MARK_TONES.map((tone) => (
        <Mark key={tone} look="icon" tone={tone}>
          <Circle />
        </Mark>
      ))}
    </Group>
  )
}

export function Heights() {
  return (
    <Group>
      {MARK_HEIGHTS.map((height) => (
        <Mark key={height} look="icon" height={height}>
          <Circle />
        </Mark>
      ))}
    </Group>
  )
}
