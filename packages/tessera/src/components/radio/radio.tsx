'use client'

import { Radio as BaseRadio } from '@base-ui/react/radio'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import type { ReactNode } from 'react'
import { OffScope, useOff } from '../../behavior/off-scope'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { LabelledMark, PRESSED_MARK, type MarkWords } from '../../blocks/mark/labelled-mark'
import { Mark } from '../../blocks/mark/mark'

type RadioOwn = MarkWords & {
  readonly value: string
  readonly disabled?: boolean | undefined
}

export type RadioProps = NativeProps<'span', RadioOwn>

type RadioGroupOwn<Value extends string> = {
  readonly label?: string | undefined
  readonly value?: Value | undefined
  readonly defaultValue?: Value | undefined
  readonly onValueChange?: ((value: Value) => void) | undefined
  readonly name?: string | undefined
  readonly required?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly children: ReactNode
}

export type RadioGroupProps<Value extends string = string> = NativeProps<'div', RadioGroupOwn<Value>>

export function Radio({ label, children, description, disabled, ...rest }: RadioProps) {
  const isOff = useOff(disabled)
  const words = children === undefined ? { label: label ?? '' } : { children, description }
  return (
    <LabelledMark
      {...words}
      isOff={isOff}
      place="icon"
      mark={(names) => <BaseRadio.Root {...rest} {...names} {...BARE} disabled={isOff} render={<Mark {...PRESSED_MARK} frame="circle" look="dot" />} />}
    />
  )
}

export function RadioGroup<Value extends string = string>(props: RadioGroupProps<Value>) {
  const { label, value, defaultValue, onValueChange, disabled, children, ...rest } = props
  return (
    <BaseRadioGroup<Value>
      {...rest}
      {...BARE}
      aria-label={label}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(next)}
      disabled={disabled}
      render={<Group axis="column" gap="seam" />}
    >
      <OffScope disabled={disabled}>{children}</OffScope>
    </BaseRadioGroup>
  )
}
