'use client'

import { CheckboxGroup as BaseCheckboxGroup } from '@base-ui/react/checkbox-group'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import { useRef, type ReactNode } from 'react'
import { useFormValue } from '../../behavior/form-reset'
import { OffScope, useOff } from '../../behavior/off-scope'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Group, type GroupProps } from '../../blocks/group/group'

type Shared = {
  readonly label?: string | undefined
  readonly disabled?: boolean | undefined
  readonly children: ReactNode
}

export type ManyChoices<Value extends string> = Shared & {
  readonly chosenItems?: readonly Value[] | undefined
  readonly defaultChosenItems?: readonly Value[] | undefined
  readonly onChosenItemsChange?: ((items: readonly Value[]) => void) | undefined
}

export type OneChoice<Value extends string> = Shared & {
  readonly value?: Value | null | undefined
  readonly defaultValue?: Value | null | undefined
  readonly onValueChange?: ((value: Value) => void) | undefined
  readonly name?: string | undefined
  readonly required?: boolean | undefined
}

type Laid = { readonly layout?: Pick<GroupProps, 'axis' | 'gap' | 'columns'> }

type Chooser = { choose(items: readonly string[]): void }

const NOTHING: readonly never[] = []

export function ManyGroup<Value extends string>(props: NativeProps<'div', ManyChoices<Value>> & Laid) {
  const { layout, label, chosenItems, defaultChosenItems, onChosenItemsChange, disabled, children, ...rest } = props
  const group = useRef<HTMLDivElement>(null)
  const [chosen, choose] = useFormValue<readonly Value[]>(group, chosenItems, defaultChosenItems ?? NOTHING, onChosenItemsChange)
  const chooser: Chooser = { choose }
  return (
    <BaseCheckboxGroup
      {...rest}
      {...BARE}
      aria-label={label}
      value={[...chosen]}
      onValueChange={(items) => chooser.choose(items)}
      disabled={useOff(disabled)}
      render={<Group {...layout} ref={group} />}
    >
      <OffScope disabled={disabled}>{children}</OffScope>
    </BaseCheckboxGroup>
  )
}

export function OneGroup<Value extends string>(props: NativeProps<'div', OneChoice<Value>> & Laid) {
  const { layout, label, value, defaultValue, onValueChange, disabled, children, ...rest } = props
  const field = useRef<HTMLInputElement>(null)
  const [chosen, choose] = useFormValue<Value | null>(field, value, defaultValue ?? null, (next) => next !== null && onValueChange?.(next))
  return (
    <BaseRadioGroup<Value | null>
      {...rest}
      {...BARE}
      inputRef={field}
      aria-label={label}
      value={chosen}
      onValueChange={(next) => choose(next)}
      disabled={useOff(disabled)}
      render={<Group {...layout} />}
    >
      <OffScope disabled={disabled}>{children}</OffScope>
    </BaseRadioGroup>
  )
}
