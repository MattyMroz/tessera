'use client'

import { snapToStep } from '../../behavior/range'
import { moveGrip } from '../../behavior/slide/way'
import { Group } from '../../blocks/group/group'
import { Mark } from '../../blocks/mark/mark'
import type { SliderPartProps } from './slider-track'
import { SliderValue } from './slider-value'

type SliderWordsProps = SliderPartProps & { readonly onLeave: (grip: number) => void }

export function SliderWords({ label, names, limits, values, words, isOff, onWrite, onLeave }: SliderWordsProps) {
  const [low, high] = values.map((value, grip) => (
    <SliderValue
      key={grip}
      label={names?.[grip] ?? label}
      value={value}
      words={words[grip] ?? ''}
      isOff={isOff}
      onWrite={(next) => onWrite(moveGrip(values, grip, snapToStep(next, limits)))}
      onLeave={() => onLeave(grip)}
    />
  ))
  if (!names) return low
  return (
    <Group gap="inset">
      {low}
      <Mark look="dash" quiet aria-hidden="true" />
      {high}
    </Group>
  )
}
