'use client'

import { Input as BaseInput } from '@base-ui/react/input'
import type { ReactNode } from 'react'
import { focusTyped } from '../../behavior/focus-typed'
import { Box } from '../../blocks/box/box'
import { BARE, flag, type NativeProps } from '../../blocks/cell/native'
import { TYPED } from '../../blocks/text/text'

export const INPUT_TYPES = ['text', 'email', 'url', 'tel'] as const

const WITHOUT_WORDS: ReadonlySet<string> = new Set(['email', 'url', 'tel'])

type InputOwn = {
  readonly label?: string | undefined
  readonly type?: (typeof INPUT_TYPES)[number] | undefined
  readonly icon?: ReactNode
  readonly end?: ReactNode
  readonly value?: string | undefined
  readonly defaultValue?: string | undefined
  readonly onValueChange?: ((value: string) => void) | undefined
}

export type InputProps = NativeProps<'input', InputOwn>

export function Input({ label, icon, end, onValueChange, ...rest }: InputProps) {
  const tail = typeof end === 'string' ? { end } : { cellsEnd: end }
  return (
    <BaseInput
      {...rest}
      aria-label={label}
      onValueChange={(next) => onValueChange?.(next)}
      render={(props, { disabled, valid }) => (
        <Box
          look="field"
          icon={icon}
          {...tail}
          invalid={valid === false}
          data-disabled={flag(disabled)}
          onMouseDown={focusTyped}
          input={<input spellCheck={WITHOUT_WORDS.has(rest.type ?? '') ? false : undefined} {...props} {...BARE} {...TYPED} />}
        />
      )}
    />
  )
}
