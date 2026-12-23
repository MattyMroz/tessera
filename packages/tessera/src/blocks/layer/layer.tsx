'use client'

import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react'
import { SIDES } from '../../behavior/sides'
import { writeAccent } from '../../theme/accent'
import { usePlace } from '../../theme/place'
import { flag, writeAxes } from '../cell/native'

export const LAYER_PLACES = ['anchor', 'over', 'tip', 'center'] as const
export const LAYER_SIDES = SIDES

export const LAYER_CONTENT = { 'data-part': 'content' } as const

type LayerOwn = {
  readonly place: (typeof LAYER_PLACES)[number]
  readonly side?: (typeof LAYER_SIDES)[number] | undefined
  readonly scrim?: boolean | undefined
  readonly children?: ReactNode
}

export type LayerProps = LayerOwn & Omit<ComponentPropsWithRef<'div'>, keyof LayerOwn>

export function Layer({ place, side, scrim, children, ...rest }: LayerProps) {
  const { mode, accent, size, dir } = usePlace()
  const { name, own } = writeAccent(accent)
  const Root: ElementType = 'div'
  return (
    <Root
      {...rest}
      {...writeAxes(rest, { accent: own })}
      {...(side && { 'data-side': side })}
      dir={rest.dir ?? dir}
      data-block="layer"
      data-place={place}
      data-scrim={flag(scrim)}
      data-mode={mode}
      data-accent={name}
      data-size={size}
    >
      {children}
    </Root>
  )
}
