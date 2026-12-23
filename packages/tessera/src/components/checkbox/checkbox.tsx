'use client'

import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import { useOff } from '../../behavior/off-scope'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { ManyGroup, type ManyChoices } from '../../blocks/group/choice-group'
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

export type CheckboxGroupProps = NativeProps<'div', ManyChoices>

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

export function CheckboxGroup(props: CheckboxGroupProps) {
  return <ManyGroup {...props} layout={<Group axis="column" gap="seam" />} />
}
