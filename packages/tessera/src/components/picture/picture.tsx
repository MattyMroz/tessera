'use client'

import ImageOff from 'lucide-react/icons/image-off'
import { useId, type ComponentProps, type ReactNode } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import type { Unstyled } from '../../parts/unstyled'
import { Text } from '../text/text'
import { watchPhoto } from './picture-photo'

// ── Types ─────────────────────────────────────────────────────────────────────

export const PICTURE_RATIOS = ['natural', 'square', 'photo', 'wide', 'page'] as const

export type PictureRatio = (typeof PICTURE_RATIOS)[number]

export const PICTURE_FITS = ['cover', 'contain'] as const

export type PictureFit = (typeof PICTURE_FITS)[number]

type Place = { readonly edge: boolean; readonly caption?: undefined } | { readonly edge?: undefined; readonly caption?: ReactNode }

export type PictureProps = Unstyled<ComponentProps<'img'>, 'src' | 'alt' | 'children'> &
  Place & {
    readonly src: string | undefined
    readonly alt: string
    readonly ratio?: PictureRatio
    readonly fit?: PictureFit
    readonly fallback?: ReactNode
  }

// ── Picture ───────────────────────────────────────────────────────────────────

export function Picture({ src, alt, ratio, fit, edge, caption, fallback, ref, ...props }: PictureProps) {
  const captionId = useId()
  const frame = (
    <span
      data-component="picture"
      data-slot="media"
      data-recipe="picture"
      data-ratio={ratio ?? 'natural'}
      data-fit={fit ?? 'cover'}
      data-edge={edge || undefined}
      data-surface={edge ? undefined : ''}
      data-state={src === undefined ? 'waiting' : undefined}
    >
      {src !== undefined && <img decoding="async" {...props} key={src} ref={composeRefs(ref, watchPhoto)} src={src} alt={alt} data-slot="photo" />}
      <span data-slot="fallback" aria-hidden="true">
        {fallback ?? <ImageOff />}
      </span>
    </span>
  )
  if (caption == null) return frame
  return (
    <div role="figure" aria-labelledby={captionId} data-component="picture" data-slot="media" data-captioned="">
      {frame}
      <Text id={captionId} as="p" variant="description">
        {caption}
      </Text>
    </div>
  )
}
