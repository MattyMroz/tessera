'use client'

import type { ReactNode } from 'react'
import { flag, isFilled, type NativeProps } from '../cell/native'

type FieldOwn = {
  readonly aside?: boolean | undefined
  readonly label?: ReactNode
  readonly value?: ReactNode
  readonly control: ReactNode
  readonly hint?: ReactNode
  readonly error?: ReactNode
  readonly children?: undefined
}

export type FieldProps = NativeProps<'div', FieldOwn>

export function Field({ aside, label, value, control, hint, error, ...rest }: FieldProps) {
  const [hasLabel, hasValue] = [isFilled(label), isFilled(value)]
  const hasHead = hasLabel || hasValue
  return (
    <div {...rest} data-block="field" data-aside={flag(aside)} data-labelled={flag(hasHead)}>
      {hasHead && (
        <div data-part="head">
          {hasLabel && <div data-slot="label">{label}</div>}
          {hasValue && <div data-slot="value">{value}</div>}
        </div>
      )}
      <div data-slot="control">{control}</div>
      <div data-slot="error">{error}</div>
      {isFilled(hint) && <div data-slot="hint">{hint}</div>}
    </div>
  )
}
