'use client'

import { Radio as BaseRadio } from '@base-ui/react/radio'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import { useRef } from 'react'
import { useControlled } from '../../behavior/controlled'
import { useFormReset } from '../../behavior/form-reset'
import { useOff } from '../../behavior/off-scope'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { PRESSED_MARK } from '../../blocks/mark/labelled-mark'
import { Mark } from '../../blocks/mark/mark'

export type SwatchItem<Id extends string = string> = {
  readonly id: Id
  readonly title: string
  readonly color: string
  readonly disabled?: boolean | undefined
}

type SwatchOwn<Id extends string> = {
  readonly items: readonly SwatchItem<Id>[]
  readonly label?: string | undefined
  readonly value?: Id | null | undefined
  readonly defaultValue?: Id | null | undefined
  readonly onValueChange?: ((value: Id) => void) | undefined
  readonly name?: string | undefined
  readonly required?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly children?: undefined
}

export type SwatchProps<Id extends string = string> = NativeProps<'div', SwatchOwn<Id>>

export function Swatch<Id extends string = string>(props: SwatchProps<Id>) {
  const { items, label, value, defaultValue, onValueChange, name, required, disabled, ...rest } = props
  const input = useRef<HTMLInputElement>(null)
  const [chosen, choose] = useControlled<Id | null>(value, defaultValue ?? null, (next) => next !== null && onValueChange?.(next))
  useFormReset(input, () => choose(defaultValue ?? null))
  return (
    <BaseRadioGroup<Id | null>
      {...rest}
      {...BARE}
      aria-label={label}
      value={chosen}
      onValueChange={choose}
      inputRef={input}
      name={name}
      required={required}
      disabled={useOff(disabled)}
      render={<Group />}
    >
      {items.map(({ id, title, color, disabled: isOff }) => (
        <BaseRadio.Root
          key={id}
          value={id}
          aria-label={title}
          disabled={isOff}
          render={<Mark {...PRESSED_MARK} look="check" frame="circle" height="inner" paint={color} />}
        />
      ))}
    </BaseRadioGroup>
  )
}
