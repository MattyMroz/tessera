'use client'

import { Progress as BaseProgress } from '@base-ui/react/progress'
import type { ReactElement } from 'react'
import { toShare } from '../../behavior/range'
import { BARE, type NativeProps } from '../../blocks/cell/native'

export type ProgressOwn = {
  readonly label: string
  readonly value: number | null
  readonly min?: number | undefined
  readonly max?: number | undefined
  readonly format?: ((value: number) => string) | undefined
  readonly children?: undefined
}

export type Done = { readonly share: number; readonly words: string | undefined }

export type ProgressRootProps = NativeProps<'div', ProgressOwn & { readonly draw: (done: Done) => ReactElement }>

export function ProgressRoot({ label, value, min, max, format, draw, ...rest }: ProgressRootProps) {
  const range = { min: min ?? 0, max: max ?? 100 }
  const share = value === null ? 0 : toShare(value, range)
  const words = value === null ? undefined : (format?.(value) ?? `${Math.round(share * 100)}%`)
  return (
    <BaseProgress.Root
      {...rest}
      {...BARE}
      {...range}
      value={value}
      aria-label={label}
      getAriaValueText={() => words ?? label}
      render={draw({ share, words })}
    />
  )
}
