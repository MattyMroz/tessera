'use client'

import { Radio as BaseRadio } from '@base-ui/react/radio'
import type { NativeProps } from '../../blocks/cell/native'
import { Mark } from '../../blocks/mark/mark'
import { PRESSED_MARK } from '../checkbox/choice'
import { OneGroup, type OneChoice } from '../checkbox/choice-group'

export type SwatchItem<Id extends string = string> = {
  readonly id: Id
  readonly title: string
  readonly color: string
  readonly disabled?: boolean | undefined
}

type SwatchOwn<Id extends string> = Omit<OneChoice<Id>, 'children'> & {
  readonly items: readonly SwatchItem<Id>[]
  readonly children?: undefined
}

export type SwatchProps<Id extends string = string> = NativeProps<'div', SwatchOwn<Id>>

export function Swatch<Id extends string = string>({ items, ...rest }: SwatchProps<Id>) {
  return (
    <OneGroup<Id> {...rest}>
      {items.map(({ id, title, color, disabled }) => (
        <BaseRadio.Root
          key={id}
          value={id}
          aria-label={title}
          disabled={disabled}
          render={<Mark {...PRESSED_MARK} look="check" frame="circle" height="inner" paint={color} />}
        />
      ))}
    </OneGroup>
  )
}
