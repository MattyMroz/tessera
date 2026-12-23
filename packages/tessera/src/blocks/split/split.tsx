'use client'

import type { ReactNode } from 'react'
import type { AXES } from '../cell/axes'
import { flag, isFilled, type NativeProps } from '../cell/native'
import { Text } from '../text/text'

type SplitOwn = {
  readonly axis?: (typeof AXES)[number] | undefined
  readonly label?: ReactNode
  readonly children?: undefined
}

export type SplitProps = NativeProps<'div', SplitOwn>

export function Split({ axis, label, ...rest }: SplitProps) {
  return (
    <div {...rest} data-block="split" data-axis={axis ?? 'row'} data-labelled={flag(isFilled(label))}>
      {isFilled(label) && (
        <span data-slot="label">
          <Text kind="caption" quiet>
            {label}
          </Text>
        </span>
      )}
    </div>
  )
}
