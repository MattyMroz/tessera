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

export type SelectProps = FromBase & {
  readonly items: readonly (SelectItem | SelectSection)[]
  readonly placeholder: string
  readonly value?: string | null
  readonly onValueChange?: (value: string) => void
}

export function Select({ items, placeholder, value, onValueChange, side, ...root }: SelectProps) {
  return (
    <Base.Root<string>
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
