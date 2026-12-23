'use client'

import { Input as BaseInput } from '@base-ui/react/input'
import { useRef, useState, type KeyboardEvent, type RefObject } from 'react'
import { useControlled } from '../../behavior/controlled'
import { focusTyped } from '../../behavior/focus-typed'
import { useFormReset } from '../../behavior/form-reset'
import { useOff } from '../../behavior/off-scope'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Text, TYPED } from '../../blocks/text/text'

type InlineEditOwn = {
  readonly label: string
  readonly value?: string | undefined
  readonly defaultValue?: string | undefined
  readonly onValueChange?: ((value: string) => void) | undefined
  readonly type?: undefined
}

export type InlineEditProps = NativeProps<'input', InlineEditOwn>

type DraftRules = Pick<InlineEditProps, 'value' | 'defaultValue' | 'onValueChange' | 'required'>

type Draft = {
  readonly place: RefObject<HTMLSpanElement | null>
  readonly text: string
  readonly isWritten: boolean
  readonly write: (text: string) => void
  readonly settle: (isSaved: boolean) => void
}

export function InlineEdit(props: InlineEditProps) {
  const { label, value, defaultValue, onValueChange, disabled, onBlur, onKeyDown, ...rest } = props
  const { place, text, isWritten, write, settle } = useDraft({ value, defaultValue, onValueChange, required: rest.required })
  const isLeaving = useRef(false)

  const answerKey = (event: KeyboardEvent<HTMLInputElement>): void => {
    onKeyDown?.(event)
    if (event.defaultPrevented || event.nativeEvent.isComposing) return
    if (event.key !== 'Enter' && !(event.key === 'Escape' && isWritten)) return
    event.preventDefault()
    event.stopPropagation()
    isLeaving.current = true
    settle(event.key === 'Enter')
    event.currentTarget.blur()
    isLeaving.current = false
  }

  return (
    <BaseInput
      {...rest}
      aria-label={label}
      disabled={useOff(disabled)}
      value={text}
      onValueChange={(next) => write(next)}
      onBlur={(event) => {
        onBlur?.(event)
        if (!isLeaving.current) settle(true)
      }}
      onKeyDown={answerKey}
      render={(native) => <Text ref={place} onMouseDown={focusTyped} input={<input {...native} {...BARE} {...TYPED} />} />}
    />
  )
}

function useDraft({ value, defaultValue, onValueChange, required }: DraftRules): Draft {
  const place = useRef<HTMLSpanElement>(null)
  const [kept, keep, restore] = useControlled(value, defaultValue ?? '', onValueChange)
  const [draft, setDraft] = useState<string>()
  useFormReset(place, () => {
    setDraft(undefined)
    restore()
  })
  return {
    place,
    text: draft ?? kept,
    isWritten: draft !== undefined,
    write: setDraft,
    settle(isSaved) {
      const next = draft?.trim()
      setDraft(undefined)
      if (isSaved && next !== undefined && (next !== '' || required !== true)) keep(next)
    },
  }
}
