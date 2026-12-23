'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { useControlled } from '../../behavior/controlled'
import { focusTyped } from '../../behavior/focus-typed'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Text, TYPED } from '../../blocks/text/text'

type InlineEditOwn = {
  readonly label: string
  readonly value?: string | undefined
  readonly defaultValue?: string | undefined
  readonly onValueChange?: ((value: string) => void) | undefined
}

export type InlineEditProps = NativeProps<'input', InlineEditOwn>

export function InlineEdit(props: InlineEditProps) {
  const { label, value, defaultValue, onValueChange, required, onBlur, onChange, onKeyDown, ...rest } = props
  const [kept, keep] = useControlled(value, defaultValue ?? '', onValueChange)
  const [draft, setDraft] = useState<string>()
  const isLeaving = useRef(false)

  const settle = (isSaved: boolean): void => {
    const next = draft?.trim()
    setDraft(undefined)
    if (isSaved && next !== undefined && (next !== '' || required !== true)) keep(next)
  }

  const answerKey = (event: KeyboardEvent<HTMLInputElement>): void => {
    onKeyDown?.(event)
    if (event.defaultPrevented || event.nativeEvent.isComposing) return
    if (event.key !== 'Enter' && !(event.key === 'Escape' && draft !== undefined)) return
    event.preventDefault()
    event.stopPropagation()
    isLeaving.current = true
    settle(event.key === 'Enter')
    event.currentTarget.blur()
    isLeaving.current = false
  }

  return (
    <Text
      onMouseDown={focusTyped}
      input={
        <input
          {...rest}
          {...BARE}
          {...TYPED}
          aria-label={label}
          required={required}
          value={draft ?? kept}
          onChange={(event) => {
            onChange?.(event)
            setDraft(event.currentTarget.value)
          }}
          onBlur={(event) => {
            onBlur?.(event)
            if (!isLeaving.current) settle(true)
          }}
          onKeyDown={answerKey}
        />
      }
    />
  )
}
