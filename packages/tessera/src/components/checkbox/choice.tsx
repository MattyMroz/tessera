'use client'

import { useId, type ReactElement, type ReactNode } from 'react'
import { Box } from '../../blocks/box/box'
import { flag, isFilled } from '../../blocks/cell/native'
import { ring } from '../../blocks/ring/ring'
import { Text } from '../../blocks/text/text'

export type ChoiceWords =
  | { readonly children: ReactNode; readonly description?: ReactNode; readonly label?: undefined }
  | { readonly children?: undefined; readonly description?: undefined; readonly label: string }

type MarkNames =
  | { readonly 'aria-label': string | undefined }
  | { readonly 'aria-labelledby': string; readonly 'aria-describedby'?: string }

type ChoiceProps = ChoiceWords & {
  readonly isOff: boolean
  readonly place: 'icon' | 'cells'
  readonly mark: (names: MarkNames) => ReactElement
}

export const PRESSED_MARK = { ...ring('around'), 'data-press': '' } as const

export function Choice({ isOff, place, mark, label, children, description }: ChoiceProps) {
  const [name, details] = [useId(), useId()]
  if (!isFilled(children)) return mark({ 'aria-label': label })
  const isDescribed = isFilled(description)
  const sign = mark({ 'aria-labelledby': name, ...(isDescribed && { 'aria-describedby': details }) })
  return (
    <Box as="label" look="bare" lines="many" {...{ [place]: sign }} data-press="" data-disabled={flag(isOff)}>
      <span id={name}>{children}</span>
      {isDescribed && (
        <Text id={details} kind="caption" quiet>
          {description}
        </Text>
      )}
    </Box>
  )
}
