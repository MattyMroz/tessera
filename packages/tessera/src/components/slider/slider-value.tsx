'use client'

import { useState, type MouseEvent } from 'react'
import { findNumber, groupsByComma } from '../../behavior/number-text'
import { Swap } from '../../blocks/swap/swap'
import { Text } from '../../blocks/text/text'
import { SliderInput } from './slider-input'

type SliderValueProps = {
  readonly label: string
  readonly value: number
  readonly words: string
  readonly isOff: boolean
  readonly onWrite: (value: number) => void
  readonly onLeave: () => void
}

export function SliderValue({ label, value, words, isOff, onWrite, onLeave }: SliderValueProps) {
  const [isTyped, setTyped] = useState(false)
  const isGrouped = groupsByComma(words, value)
  const shown = findNumber(words, isGrouped)

  const open = (): void => setTyped(!isOff)
  const openByTouch = ({ nativeEvent }: MouseEvent): void => {
    if (nativeEvent instanceof PointerEvent && nativeEvent.pointerType === 'touch') open()
  }
  const settle = (typed: number | undefined): void => {
    setTyped(false)
    if (typed !== undefined) onWrite(typed)
  }

  if (isTyped && shown) {
    const start = shown.value === value ? words : String(value)
    return <SliderInput label={label} start={start} isGrouped={isGrouped} onSettle={settle} onLeave={onLeave} />
  }
  return (
    <Text quiet numeric drag={!isOff} onDoubleClick={open} onClick={openByTouch}>
      {shown ? words : <Swap align="end">{words}</Swap>}
    </Text>
  )
}
