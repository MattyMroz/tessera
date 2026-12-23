'use client'

import type { ElementType, ReactNode } from 'react'
import { followLight, followShapes } from '../../behavior/shapes/follow-shapes'
import { SIZES } from '../../theme/choices'
import { flag, isFilled, writeAxes, type PolymorphicProps } from '../cell/native'
import { writeStops } from './stops'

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
  readonly share?: number | undefined
  readonly down?: number | undefined
  readonly paints?: readonly string[] | undefined
  readonly shades?: readonly string[] | undefined
  readonly waiting?: boolean | undefined
  readonly photo?: ReactNode
  readonly drawing?: ReactNode
  readonly fallback?: ReactNode
  readonly over?: ReactNode
  readonly grip?: ReactNode
  readonly children?: undefined
}

export type MediaProps<Tag extends ElementType = 'span'> = PolymorphicProps<Tag, MediaOwn>

export function Media<Tag extends ElementType = 'span'>(props: MediaProps<Tag>) {
  const { as, shape, fit, ratio, size, pile, cut, share, down, paints, shades, waiting, photo, drawing, fallback, over, grip, ...rest } = props
  const Root: ElementType = as ?? 'span'
  const isPainted = paints !== undefined
  return (
    <Root
      {...rest}
      {...writeAxes(rest, { ratio, share, down, paints: writeStops(paints), shades: writeStops(shades) })}
      data-block="media"
      data-shape={shape ?? 'round'}
      data-fit={fit ?? 'cover'}
      data-ratio={flag(ratio !== undefined)}
      data-size={size}
      data-pile={flag(pile)}
      data-cut={flag(cut)}
      data-share={flag(share !== undefined)}
      data-paints={flag(isPainted)}
      data-waiting={flag(waiting)}
    >
      <span data-part="window">
        {isFilled(fallback) && (
          <span data-slot="fallback" dir="auto">
            {fallback}
          </span>
        )}
        {isFilled(photo) && <span data-slot="photo">{photo}</span>}
        {isFilled(drawing) && <span data-slot="drawing">{drawing}</span>}
        {share !== undefined && !isPainted && <span data-part="line" />}
      </span>
      {waiting && (
        <span ref={shape === 'none' ? followShapes : followLight} data-part="shapes">
          <span data-part="tile" />
          {shape === 'none' && (
            <svg data-part="outline">
              <path />
            </svg>
          )}
        </span>
      )}
      {isFilled(over) && <span data-slot="over">{over}</span>}
      {isFilled(grip) && (
        <span data-slot="grip" data-mode="light">
          <span data-part="path">{grip}</span>
        </span>
      )}
    </Root>
  )
}
