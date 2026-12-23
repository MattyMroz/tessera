'use client'

import { useId, type ReactElement, type ReactNode } from 'react'
import { Box } from '../box/box'
import { PRESSED } from '../cell/cell'
import { flag, isFilled } from '../cell/native'
import { ring } from '../ring/ring'
import { Text } from '../text/text'

export type MarkWords =
  | { readonly children: ReactNode; readonly description?: ReactNode; readonly label?: undefined }
  | { readonly children?: undefined; readonly description?: undefined; readonly label: string }

type MarkNames =
  | { readonly 'aria-label': string | undefined }
  | { readonly 'aria-labelledby': string; readonly 'aria-describedby'?: string }

type LabelledMarkProps = MarkWords & {
  readonly isOff: boolean
  readonly place: 'icon' | 'cells'
  readonly mark: (names: MarkNames) => ReactElement
}

export const PRESSED_MARK = { ...ring('around'), ...PRESSED } as const

export function LabelledMark({ isOff, place, mark, label, children, description }: LabelledMarkProps) {
  const [name, details] = [useId(), useId()]
  if (!isFilled(children)) return mark({ 'aria-label': label })
  const isDescribed = isFilled(description)
  const sign = mark({ 'aria-labelledby': name, ...(isDescribed && { 'aria-describedby': details }) })
  return (
    <Box as="label" look="bare" lines="many" {...{ [place]: sign }} {...PRESSED} data-disabled={flag(isOff)}>
      <span id={name}>{children}</span>
      {isDescribed && (
        <Text id={details} kind="caption" quiet>
          {description}
        </Text>
      )}
    </Box>
  )
}
