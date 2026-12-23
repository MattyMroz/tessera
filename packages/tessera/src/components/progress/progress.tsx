'use client'

import { Progress as BaseProgress } from '@base-ui/react/progress'
import { toShare } from '../../behavior/range'
import { Bar } from '../../blocks/bar/bar'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Field, type FieldProps } from '../../blocks/field/field'
import { Text } from '../../blocks/text/text'
import { fillParts } from './parts'

export const PROGRESS_VARIANTS = ['parts', 'line'] as const

type ProgressOwn = Pick<FieldProps, 'aside'> & {
  readonly label: string
  readonly value: number | null
  readonly min?: number | undefined
  readonly max?: number | undefined
  readonly variant?: (typeof PROGRESS_VARIANTS)[number] | undefined
  readonly bare?: boolean | undefined
  readonly format?: ((value: number) => string) | undefined
  readonly children?: undefined
}

export type ProgressProps = NativeProps<'div', ProgressOwn>

const PARTS = 10

export function Progress({ label, value, min, max, variant, bare, aside, format, ...rest }: ProgressProps) {
  const range = { min: min ?? 0, max: max ?? 100 }
  const share = value === null ? 0 : toShare(value, range)
  const words = value === null ? undefined : (format?.(value) ?? `${Math.round(share * 100)}%`)
  const parts = variant === 'line' || value === null ? undefined : PARTS
  const number = (
    <Text quiet numeric>
      {words}
    </Text>
  )
  return (
    <BaseProgress.Root
      {...rest}
      {...BARE}
      {...range}
      value={value}
      aria-label={label}
      getAriaValueText={() => words ?? label}
      render={
        <Field
          aside={aside}
          label={!bare && <Text kind="label">{label}</Text>}
          value={!bare && words !== undefined && number}
          control={<Bar look="rail" to={parts === undefined ? share : fillParts(share, parts)} parts={parts} unknown={value === null} />}
        />
      }
    />
  )
}
