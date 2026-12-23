'use client'

import { Group } from '@mattymroz/tessera/blocks/group'
import { Mark, MARK_HEIGHTS, MARK_TONES } from '@mattymroz/tessera/blocks/mark'
import Check from 'lucide-react/icons/check'
import Circle from 'lucide-react/icons/circle'
import Star from 'lucide-react/icons/star'

const SHARES = [0, 0.25, 0.5, 0.75, 1]
const PAINTS = ['#ffffff', '#ffd60a', '#34c759', '#0a84ff', '#7a5af8', '#ff375f', '#8e8e93', '#000000']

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

export function Numbers() {
  return (
    <Group>
      {(['icon', 'inner', 'cell'] as const).map((height) => (
        <Group key={height}>
          <Mark look="icon" frame="circle" height={height}>
            <Check />
          </Mark>
          <Mark look="number" frame="circle" height={height} data-chosen="">
            2
          </Mark>
          <Mark look="number" frame="circle" height={height}>
            3
          </Mark>
          <Mark look="number" frame="circle" height={height} quiet>
            12
          </Mark>
        </Group>
      ))}
    </Group>
  )
}

export function Shares() {
  return (
    <Group>
      {SHARES.map((share) => (
        <Mark key={share} look="icon" height="inner" share={share}>
          <Star />
        </Mark>
      ))}
    </Group>
  )
}

export function Paints() {
  return (
    <>
      {(['inner', 'cell'] as const).map((height) => (
        <Group key={height}>
          {PAINTS.map((paint) => (
            <Mark key={paint} look="check" frame="circle" height={height} paint={paint} data-press="" />
          ))}
        </Group>
      ))}
      <Group>
        {PAINTS.map((paint) => (
          <Mark key={paint} look="check" frame="circle" height="cell" paint={paint} data-press="" data-chosen="" />
        ))}
      </Group>
      <Group>
        {PAINTS.map((paint) => (
          <Mark key={paint} look="dot" height="dot" paint={paint} />
        ))}
      </Group>
    </>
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
