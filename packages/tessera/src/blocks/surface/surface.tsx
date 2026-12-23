'use client'

import type { ElementType, ReactNode } from 'react'
import { writeAccent, type Accent } from '../../theme/accent'
import type { Choices } from '../../theme/choices'
import { PlaceScope } from '../../theme/place'
import { flag, isFilled, writeAxes, type PolymorphicProps } from '../cell/native'
import { Group, type SIZES } from '../group/group'
import { wrapWords } from '../text/words'

export const SURFACE_LEVELS = ['flat', 'canvas', 'card', 'popup', 'window'] as const
export const SURFACE_INSETS = ['pad', 'inset', 'none'] as const
export const SURFACE_WIDTHS = ['rail', 'tile', 'input', 'side', 'narrow', 'medium', 'wide', 'page', 'text'] as const

export const JOINED = { 'data-part': 'joined' } as const

type SurfaceOwn = {
  readonly level: (typeof SURFACE_LEVELS)[number]
  readonly tone?: 'danger' | undefined
  readonly inset?: (typeof SURFACE_INSETS)[number] | undefined
  readonly width?: (typeof SURFACE_WIDTHS)[number] | undefined
  readonly joined?: 'top' | undefined
  readonly edge?: 'round' | 'flush' | undefined
  readonly cut?: boolean | undefined
  readonly size?: (typeof SIZES)[number] | undefined
  readonly mode?: Choices['mode']
  readonly accent?: Accent | undefined
  readonly media?: ReactNode
  readonly bar?: ReactNode
  readonly corner?: ReactNode
  readonly children?: ReactNode
}

export type SurfaceProps<Tag extends ElementType = 'div'> = PolymorphicProps<Tag, SurfaceOwn>

const GROUNDS = { flat: 'fill', canvas: 'canvas', card: 'card', popup: 'popup', window: 'window' } as const

export function Surface<Tag extends ElementType = 'div'>(props: SurfaceProps<Tag>) {
  const { as, level, tone, inset, width, joined, edge, cut, size, mode, accent, media, bar, corner, children, ...rest } = props
  const Root: ElementType = as ?? 'div'
  const { name, own } = writeAccent(accent)
  const ground = GROUNDS[level]
  const isPressed = Reflect.get(rest, 'data-press') !== undefined
  return (
    <Root
      {...rest}
      {...writeAxes(rest, { width: width && `var(--ts-layout-${width})`, accent: own })}
      data-block="surface"
      data-level={level}
      data-tone={tone}
      data-inset={inset ?? 'pad'}
      data-width={flag(width !== undefined)}
      data-joined={joined}
      data-edge={edge}
      data-cut={flag(cut)}
      data-size={size}
      data-mode={mode}
      data-accent={name}
    >
      {isPressed && (
        <span data-part="frame">
          <span data-part="fill" />
        </span>
      )}
      <PlaceScope mode={mode} accent={accent} size={size}>
        {isFilled(bar) && (
          <div data-slot="bar" data-place="free" data-ground={ground}>
            <Group axis="column">
              <Group spread>{bar}</Group>
            </Group>
          </div>
        )}
        {isFilled(media) && <div data-slot="media">{media}</div>}
        <div data-part="content" data-place="free" data-ground={ground}>
          <Group axis="column" gap="pad">
            {wrapWords(children)}
          </Group>
        </div>
      </PlaceScope>
      {isFilled(corner) && (
        <div data-slot="corner">
          <div data-part="cut">{corner}</div>
        </div>
      )}
    </Root>
  )
}
