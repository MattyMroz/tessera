'use client'

import { Radio } from '@base-ui/react/radio'
import { RadioGroup } from '@base-ui/react/radio-group'
import type { ReactNode } from 'react'
import { Box } from '../../blocks/box/box'
import { PRESSED } from '../../blocks/cell/cell'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Pill } from '../../blocks/pill/pill'
import { ring } from '../../blocks/ring/ring'
import { Track, type TrackProps } from '../../blocks/track/track'

type ToggleGroupOwn<Value extends string> = {
  readonly label?: string | undefined
  readonly value?: Value | undefined
  readonly defaultValue?: Value | undefined
  readonly onValueChange?: ((value: Value) => void) | undefined
  readonly share?: TrackProps['share']
  readonly name?: string | undefined
  readonly required?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly children: ReactNode
}

export type ToggleGroupProps<Value extends string = string> = NativeProps<'div', ToggleGroupOwn<Value>>

type Content =
  | { readonly children: ReactNode; readonly icon?: ReactNode; readonly label?: string | undefined }
  | { readonly children?: undefined; readonly icon: ReactNode; readonly label: string }

type ToggleGroupItemOwn = Content & {
  readonly value: string
  readonly end?: ReactNode
  readonly disabled?: boolean | undefined
}

export type ToggleGroupItemProps = NativeProps<'button', ToggleGroupItemOwn>

export function ToggleGroup<Value extends string = string>(props: ToggleGroupProps<Value>) {
  const { label, value, defaultValue, onValueChange, share, children, ...rest } = props
  return (
    <RadioGroup<Value>
      {...rest}
      {...BARE}
      aria-label={label}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(next)}
      render={<Track look="well" share={share} />}
    >
      <Pill look="hover" />
      <Pill look="raised" />
      {children}
    </RadioGroup>
  )
}

export function ToggleGroupItem({ value, icon, end, label, children, disabled, ...rest }: ToggleGroupItemProps) {
  const tile = <Box as="button" {...ring('inside')} {...rest} {...BARE} look="ghost" icon={icon} end={end} aria-label={label} {...PRESSED} />
  return (
    <Radio.Root value={value} disabled={disabled} nativeButton render={tile}>
      {children}
    </Radio.Root>
  )
}
