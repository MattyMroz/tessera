'use client'

import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import { CheckboxGroup as BaseCheckboxGroup } from '@base-ui/react/checkbox-group'
import type { ReactNode } from 'react'
import { OffScope, useOff } from '../../behavior/off-scope'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { LabelledMark, PRESSED_MARK, type MarkWords } from '../../blocks/mark/labelled-mark'
import { Mark } from '../../blocks/mark/mark'

type CheckboxOwn = MarkWords & {
  readonly checked?: boolean | undefined
  readonly defaultChecked?: boolean | undefined
  readonly onCheckedChange?: ((checked: boolean) => void) | undefined
  readonly mixed?: boolean | undefined
  readonly name?: string | undefined
  readonly value?: string | undefined
  readonly required?: boolean | undefined
  readonly disabled?: boolean | undefined
}

export type CheckboxProps = NativeProps<'span', CheckboxOwn>

type CheckboxGroupOwn = {
  readonly label?: string | undefined
  readonly chosenItems?: readonly string[] | undefined
  readonly defaultChosenItems?: readonly string[] | undefined
  readonly onChosenItemsChange?: ((items: readonly string[]) => void) | undefined
  readonly disabled?: boolean | undefined
  readonly children: ReactNode
}

export type CheckboxGroupProps = NativeProps<'div', CheckboxGroupOwn>

export function Checkbox({ label, children, description, mixed, onCheckedChange, disabled, ...rest }: CheckboxProps) {
  const isOff = useOff(disabled)
  const words = children === undefined ? { label: label ?? '' } : { children, description }
  return (
    <LabelledMark
      {...words}
      isOff={isOff}
      place="icon"
      mark={(names) => (
        <BaseCheckbox.Root
          {...rest}
          {...names}
          {...BARE}
          disabled={isOff}
          indeterminate={mixed}
          onCheckedChange={(next) => onCheckedChange?.(next)}
          render={<Mark {...PRESSED_MARK} frame="square" look={mixed ? 'dash' : 'check'} />}
        />
      )}
    />
  )
}

export function CheckboxGroup({ label, chosenItems, defaultChosenItems, onChosenItemsChange, disabled, children, ...rest }: CheckboxGroupProps) {
  return (
    <BaseCheckboxGroup
      {...rest}
      {...BARE}
      aria-label={label}
      value={chosenItems && [...chosenItems]}
      defaultValue={defaultChosenItems && [...defaultChosenItems]}
      onValueChange={(items) => onChosenItemsChange?.(items)}
      disabled={disabled}
      render={<Group axis="column" gap="seam" />}
    >
      <OffScope disabled={disabled}>{children}</OffScope>
    </BaseCheckboxGroup>
  )
}
