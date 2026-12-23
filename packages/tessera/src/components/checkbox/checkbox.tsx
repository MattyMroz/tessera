'use client'

import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import { CheckboxGroup as BaseCheckboxGroup } from '@base-ui/react/checkbox-group'
import { useRef, type ReactNode } from 'react'
import { useFormValue } from '../../behavior/form-reset'
import { OffScope, useOff } from '../../behavior/off-scope'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { Mark } from '../../blocks/mark/mark'
import { Choice, PRESSED_MARK, type ChoiceWords } from './choice'

type CheckboxOwn = ChoiceWords & {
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

type CheckboxGroupOwn<Value extends string> = {
  readonly label?: string | undefined
  readonly chosenItems?: readonly Value[] | undefined
  readonly defaultChosenItems?: readonly Value[] | undefined
  readonly onChosenItemsChange?: ((items: readonly Value[]) => void) | undefined
  readonly disabled?: boolean | undefined
  readonly children: ReactNode
}

export type CheckboxGroupProps<Value extends string = string> = NativeProps<'div', CheckboxGroupOwn<Value>>

type Chooser = { choose(items: readonly string[]): void }

const NOTHING: readonly never[] = []

export function Checkbox({ label, children, description, mixed, checked, defaultChecked, onCheckedChange, disabled, ...rest }: CheckboxProps) {
  const isOff = useOff(disabled)
  const field = useRef<HTMLInputElement>(null)
  const [isOn, turn] = useFormValue(field, checked, defaultChecked ?? false, onCheckedChange)
  const words = children === undefined ? { label: label ?? '' } : { children, description }
  return (
    <Choice
      {...words}
      isOff={isOff}
      place="icon"
      mark={(names) => (
        <BaseCheckbox.Root
          {...rest}
          {...names}
          {...BARE}
          inputRef={field}
          disabled={isOff}
          indeterminate={mixed}
          checked={isOn}
          onCheckedChange={(next) => turn(next)}
          render={<Mark {...PRESSED_MARK} frame="square" look={mixed ? 'dash' : 'check'} />}
        />
      )}
    />
  )
}

export function CheckboxGroup<Value extends string = string>(props: CheckboxGroupProps<Value>) {
  const { label, chosenItems, defaultChosenItems, onChosenItemsChange, disabled, children, ...rest } = props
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
      render={<Group ref={group} axis="column" gap="seam" />}
    >
      <OffScope disabled={disabled}>{children}</OffScope>
    </BaseCheckboxGroup>
  )
}
