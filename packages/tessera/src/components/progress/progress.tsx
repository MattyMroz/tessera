'use client'

import { Bar } from '../../blocks/bar/bar'
import type { NativeProps } from '../../blocks/cell/native'
import { Field, type FieldProps } from '../../blocks/field/field'
import { Text } from '../../blocks/text/text'
import { fillParts } from './parts'
import { ProgressRoot, type ProgressOwn } from './progress-root'

export const PROGRESS_VARIANTS = ['parts', 'line'] as const

type ProgressLook = Pick<FieldProps, 'aside'> & {
  readonly variant?: (typeof PROGRESS_VARIANTS)[number] | undefined
  readonly bare?: boolean | undefined
}

export type ProgressProps = NativeProps<'div', ProgressOwn & ProgressLook>

const PARTS = 10

export function Progress({ variant, bare, aside, ...rest }: ProgressProps) {
  const { label, value } = rest
  const parts = variant === 'line' || value === null ? undefined : PARTS
  return (
    <ProgressRoot
      {...rest}
      draw={({ share, words }) => (
        <Field
          aside={aside}
          label={!bare && <Text kind="label">{label}</Text>}
          value={
            !bare &&
            words !== undefined && (
              <Text quiet numeric>
                {words}
              </Text>
            )
          }
          control={<Bar look="rail" to={parts === undefined ? share : fillParts(share, parts)} parts={parts} unknown={value === null} />}
        />
      )}
    />
  )
}
