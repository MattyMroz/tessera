'use client'

import { CheckboxGroup as BaseCheckboxGroup } from '@base-ui/react/checkbox-group'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import type { ReactElement, ReactNode } from 'react'
import { OffScope } from '../../behavior/off-scope'
import { BARE, type NativeProps } from '../../blocks/cell/native'

type Shared = {
  readonly label?: string | undefined
  readonly disabled?: boolean | undefined
  readonly children: ReactNode
}

export type ManyChoices = Shared & {
  readonly chosenItems?: readonly string[] | undefined
  readonly defaultChosenItems?: readonly string[] | undefined
  readonly onChosenItemsChange?: ((items: readonly string[]) => void) | undefined
}

export type OneChoice<Value extends string> = Shared & {
  readonly value?: Value | undefined
  readonly defaultValue?: Value | undefined
  readonly onValueChange?: ((value: Value) => void) | undefined
  readonly name?: string | undefined
  readonly required?: boolean | undefined
}

type Laid = { readonly layout: ReactElement }

export function ManyGroup(props: NativeProps<'div', ManyChoices> & Laid) {
  const { layout, label, chosenItems, defaultChosenItems, onChosenItemsChange, disabled, children, ...rest } = props
  return (
    <BaseCheckboxGroup
      {...rest}
      {...BARE}
      aria-label={label}
      value={chosenItems && [...chosenItems]}
      defaultValue={defaultChosenItems && [...defaultChosenItems]}
      onValueChange={(items) => onChosenItemsChange?.(items)}
      disabled={disabled}
      render={layout}
    >
      <OffScope disabled={disabled}>{children}</OffScope>
    </BaseCheckboxGroup>
  )
}

export function OneGroup<Value extends string>(props: NativeProps<'div', OneChoice<Value>> & Laid) {
  const { layout, label, value, defaultValue, onValueChange, disabled, children, ...rest } = props
  return (
    <BaseRadioGroup<Value>
      {...rest}
      {...BARE}
      aria-label={label}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(next)}
      disabled={disabled}
      render={layout}
    >
      <OffScope disabled={disabled}>{children}</OffScope>
    </BaseRadioGroup>
  )
}
