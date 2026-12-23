'use client'

import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import { useRef } from 'react'
import { useFormValue } from '../../behavior/form-reset'
import { useOff } from '../../behavior/off-scope'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Mark } from '../../blocks/mark/mark'
import { Choice, PRESSED_MARK, type ChoiceWords } from './choice'
import { ManyGroup, type ManyChoices } from './choice-group'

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

export type CheckboxGroupProps<Value extends string = string> = NativeProps<'div', ManyChoices<Value>>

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
  return <ManyGroup {...props} layout={{ axis: 'column', gap: 'seam' }} />
}
