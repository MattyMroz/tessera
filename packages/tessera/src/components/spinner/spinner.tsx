'use client'

import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Mark } from '../../blocks/mark/mark'
import type { SIZES } from '../../theme/choices'

type SpinnerOwn = {
  readonly label: string
  readonly quiet?: boolean | undefined
  readonly size?: (typeof SIZES)[number] | undefined
  readonly children?: undefined
}

export type SpinnerProps = NativeProps<'span', SpinnerOwn>

export function Spinner({ label, quiet, size, ...rest }: SpinnerProps) {
  return <Mark role="status" aria-label={label} {...rest} {...BARE} look="spinner" quiet={quiet} data-size={size} />
}
