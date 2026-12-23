'use client'

import { Select as Base } from '@base-ui/react/select'
import type { ReactNode } from 'react'
import { SelectPopup } from './select-popup'

export type SelectItem = {
  readonly id: string
  readonly title: string
  readonly end?: ReactNode
}

export type SelectSection = {
  readonly title: string
  readonly items: readonly SelectItem[]
}

type FromBase = Pick<Base.Root.Props<string>, 'name' | 'required'> & Pick<Base.Positioner.Props, 'side'>

export type SelectProps<Value extends string = string> = FromBase & {
  readonly items: readonly (SelectItem | SelectSection)[]
  readonly placeholder: string
  readonly value?: Value | null
  readonly defaultValue?: Value
  readonly onValueChange?: (value: Value) => void
}

export function Select<Value extends string = string>({ items, placeholder, value, onValueChange, side, ...root }: SelectProps<Value>) {
  return (
    <Base.Root<Value>
      {...root}
      value={value ?? null}
      onValueChange={(next) => {
        if (next !== null) onValueChange?.(next)
      }}
    >
      <Base.Trigger>{placeholder}</Base.Trigger>
      <SelectPopup items={items} side={side} />
    </Base.Root>
  )
}
