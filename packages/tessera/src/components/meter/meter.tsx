'use client'

import { Meter as BaseMeter } from '@base-ui/react/meter'
import { toShare } from '../../behavior/range'
import { Bar, REST_OF_SERIES, SERIES } from '../../blocks/bar/bar'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Field } from '../../blocks/field/field'
import { Group } from '../../blocks/group/group'
import { Mark } from '../../blocks/mark/mark'
import { Text } from '../../blocks/text/text'

export type MeterItem = { readonly title: string; readonly value: number }

type MeterOwn = {
  readonly label: string
  readonly items: readonly [first: MeterItem, second?: MeterItem, third?: MeterItem]
  readonly max: number
  readonly usedLabel?: string | undefined
  readonly restLabel?: string | undefined
  readonly format?: ((value: number) => string) | undefined
  readonly children?: undefined
}

export type MeterProps = NativeProps<'div', MeterOwn>

type EntryProps = { readonly title: string; readonly amount: string; readonly paint: string | undefined }

export function Meter({ label, items, max, usedLabel, restLabel, format, ...rest }: MeterProps) {
  const parts = items.filter((item) => item !== undefined)
  const used = parts.reduce((sum, { value }) => sum + value, 0)
  const write = format ?? String
  const words = usedLabel ?? write(used)
  return (
    <Field
      {...rest}
      {...BARE}
      label={<Text kind="label">{label}</Text>}
      value={
        <Text quiet numeric>
          {words}
        </Text>
      }
      control={
        <BaseMeter.Root
          value={used}
          max={max}
          aria-label={label}
          getAriaValueText={() => words}
          render={<Bar look="rail" parts={parts.map(({ value }) => toShare(value, { min: 0, max }))} />}
        />
      }
      hint={
        <Group role="list" columns={2} aria-label={label}>
          {parts.map(({ title, value }, place) => (
            <Entry key={title} title={title} amount={write(value)} paint={SERIES[place]} />
          ))}
          {restLabel !== undefined && <Entry title={restLabel} amount={write(Math.max(0, max - used))} paint={REST_OF_SERIES} />}
        </Group>
      }
    />
  )
}

function Entry({ title, amount, paint }: EntryProps) {
  return (
    <Group role="listitem" columns={['hug', 'fill']} gap="gap">
      <Text kind="caption">
        <Group>
          <Mark look="dot" height="dot" paint={paint} />
        </Group>
      </Text>
      <Text kind="caption">
        {title}{' '}
        <Text quiet numeric>
          {amount}
        </Text>
      </Text>
    </Group>
  )
}
