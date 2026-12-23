'use client'

import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import { writeAccent, type Accent } from '../../theme/accent'
import type { Mode, SIZES } from '../../theme/choices'
import { PlaceScope } from '../../theme/place'
import { flag, isFilled, writeAxes, type PolymorphicProps } from '../cell/native'
import { Group } from '../group/group'
import { wrapWords } from '../text/words'

export const SURFACE_LEVELS = ['flat', 'canvas', 'card', 'popup', 'window'] as const
export const SURFACE_INSETS = ['pad', 'inset', 'none'] as const
export const SURFACE_EDGES = ['round', 'flush'] as const
export const SURFACE_WIDTHS = ['rail', 'tile', 'input', 'side', 'narrow', 'medium', 'wide', 'page', 'text'] as const

type SurfaceOwn = Pick<HTMLAttributes<HTMLElement>, 'dir'> & {
  readonly level: (typeof SURFACE_LEVELS)[number]
  readonly tone?: 'danger' | undefined
  readonly inset?: (typeof SURFACE_INSETS)[number] | undefined
  readonly width?: (typeof SURFACE_WIDTHS)[number] | undefined
  readonly edge?: (typeof SURFACE_EDGES)[number] | undefined
  readonly size?: (typeof SIZES)[number] | undefined
  readonly mode?: Mode | undefined
  readonly accent?: Accent | undefined
  readonly media?: ReactNode
  readonly children?: ReactNode
}

export type SurfaceProps<Tag extends ElementType = 'div'> = PolymorphicProps<Tag, SurfaceOwn>

const GROUNDS = { flat: 'fill', canvas: 'canvas', card: 'card', popup: 'popup', window: 'window' } as const

export function Surface<Tag extends ElementType = 'div'>(props: SurfaceProps<Tag>) {
  const { as, level, tone, inset, width, edge, size, mode, accent, dir, media, children, ...rest } = props
  const Root: ElementType = as ?? 'div'
  const { name, own } = writeAccent(accent)
  const isPressed = Reflect.get(rest, 'data-press') !== undefined
  return (
    <Root
      {...rest}
      {...writeAxes(rest, { width: width && `var(--ts-layout-${width})`, accent: own })}
      dir={dir}
      data-block="surface"
      data-level={level}
      data-tone={tone}
      data-inset={inset ?? 'pad'}
      data-width={flag(width !== undefined)}
      data-edge={edge}
      data-size={size}
      data-mode={mode}
      data-accent={name}
    >
      {isPressed && (
        <span data-part="frame">
          <span data-part="fill" />
        </span>
      )}
      {isFilled(media) && <div data-slot="media">{media}</div>}
      <div data-part="content" data-place="free" data-ground={GROUNDS[level]}>
        <PlaceScope mode={mode} accent={accent} size={size} dir={dir}>
          <Group axis="column" gap="pad">
            {wrapWords(children)}
          </Group>
        </PlaceScope>
      </div>
    </Root>
  )
}
