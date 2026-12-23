'use client'

import { Radio as BaseRadio } from '@base-ui/react/radio'
import { useOff } from '../../behavior/off-scope'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { Mark } from '../../blocks/mark/mark'
import { Choice, PRESSED_MARK, type ChoiceWords } from '../checkbox/choice'
import { OneGroup, type OneChoice } from '../checkbox/choice-group'

type RadioOwn = ChoiceWords & {
  readonly value: string
  readonly disabled?: boolean | undefined
}

export type RadioProps = NativeProps<'span', RadioOwn>

export type RadioGroupProps<Value extends string = string> = NativeProps<'div', OneChoice<Value>>

export function Radio({ label, children, description, disabled, ...rest }: RadioProps) {
  const isOff = useOff(disabled)
  const words = children === undefined ? { label: label ?? '' } : { children, description }
  return (
    <Choice
      {...words}
      isOff={isOff}
      place="icon"
      mark={(names) => <BaseRadio.Root {...rest} {...names} {...BARE} disabled={isOff} render={<Mark {...PRESSED_MARK} frame="circle" look="dot" />} />}
    />
  )
}

export function RadioGroup<Value extends string = string>(props: RadioGroupProps<Value>) {
  return <OneGroup {...props} layout={<Group axis="column" gap="seam" />} />
}
