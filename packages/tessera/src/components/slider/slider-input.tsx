'use client'

import { useRef, useState, type FocusEvent, type KeyboardEvent } from 'react'
import { findNumber } from '../../behavior/number-text'
import { Text, TYPED } from '../../blocks/text/text'

type SliderInputProps = {
  readonly label: string
  readonly start: string
  readonly groupSign: string | undefined
  readonly onSettle: (typed: number | undefined) => void
  readonly onLeave: () => void
}

export function SliderInput({ label, start, groupSign, onSettle, onLeave }: SliderInputProps) {
  const [draft, setDraft] = useState(start)
  const isGivenUp = useRef(false)

  const selectNumber = ({ currentTarget }: FocusEvent<HTMLInputElement>): void => {
    const found = findNumber(currentTarget.value, groupSign)
    if (found) currentTarget.setSelectionRange(found.start, found.end)
  }
  const answerKey = (event: KeyboardEvent): void => {
    if (event.nativeEvent.isComposing || (event.key !== 'Enter' && event.key !== 'Escape')) return
    event.preventDefault()
    event.stopPropagation()
    isGivenUp.current = event.key === 'Escape'
    onLeave()
  }

  return (
    <Text
      numeric
      input={
        <input
          {...TYPED}
          autoFocus
          size={Math.max(1, draft.length)}
          inputMode="decimal"
          aria-label={label}
          value={draft}
          onFocus={selectNumber}
          onChange={(event) => setDraft(event.currentTarget.value)}
          onBlur={() => onSettle(isGivenUp.current ? undefined : findNumber(draft, groupSign)?.value)}
          onKeyDown={answerKey}
        />
      }
    />
  )
}
