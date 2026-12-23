'use client'

import type { ElementType, ReactNode } from 'react'
import { SIZES } from '../../theme/choices'
import { flag, isFilled, writeAxes, type PolymorphicProps } from '../cell/native'

export const MEDIA_SHAPES = ['round', 'circle', 'none'] as const
export const MEDIA_FITS = ['cover', 'contain'] as const
export const MEDIA_SIZES = ['xs', ...SIZES] as const

type MediaOwn = {
  readonly shape?: (typeof MEDIA_SHAPES)[number] | undefined
  readonly fit?: (typeof MEDIA_FITS)[number] | undefined
  readonly ratio?: number | undefined
  readonly size?: (typeof MEDIA_SIZES)[number] | undefined
  readonly pile?: boolean | undefined
  readonly cut?: boolean | undefined
  readonly photo?: ReactNode
  readonly fallback?: ReactNode
  readonly over?: ReactNode
  readonly children?: undefined
}

export type MediaProps<Tag extends ElementType = 'span'> = PolymorphicProps<Tag, MediaOwn>

export function Media<Tag extends ElementType = 'span'>(props: MediaProps<Tag>) {
  const { as, shape, fit, ratio, size, pile, cut, photo, fallback, over, ...rest } = props
  const Root: ElementType = as ?? 'span'
  return (
    <Root
      {...rest}
      {...writeAxes(rest, { ratio })}
      data-block="media"
      data-shape={shape ?? 'round'}
      data-fit={fit ?? 'cover'}
      data-ratio={flag(ratio !== undefined)}
      data-size={size}
      data-pile={flag(pile)}
      data-cut={flag(cut)}
    >
      <span data-part="window">
        {isFilled(fallback) && (
          <span data-slot="fallback" dir="auto">
            {fallback}
          </span>
        )}
        {isFilled(photo) && <span data-slot="photo">{photo}</span>}
      </span>
      {isFilled(over) && <span data-slot="over">{over}</span>}
    </Root>
  )
}
