'use client'

import type { ComponentPropsWithRef, CSSProperties, ElementType, ReactNode } from 'react'
import { useEdgeRoom, type EdgeKind } from '../../behavior/edge-room'
import { SIDES } from '../../behavior/sides'
import { writeAccent } from '../../theme/accent'
import { usePlace } from '../../theme/place'
import { flag, writeAxes } from '../cell/native'

export const LAYER_PLACES = ['anchor', 'over', 'tip', 'center', 'side', 'corner', 'sticky'] as const
export const LAYER_SIDES = SIDES
export const LAYER_ALIGNS = ['start', 'center', 'end'] as const

export const LAYER_CONTENT = { 'data-part': 'content' } as const

type LayerOwn = {
  readonly place: (typeof LAYER_PLACES)[number]
  readonly side?: (typeof LAYER_SIDES)[number] | undefined
  readonly align?: (typeof LAYER_ALIGNS)[number] | undefined
  readonly scrim?: boolean | undefined
  readonly stack?: boolean | undefined
  readonly children?: ReactNode
}

export type LayerProps = LayerOwn & Omit<ComponentPropsWithRef<'div'>, keyof LayerOwn>

export function Layer({ place, side, align, scrim, stack, ref, children, ...rest }: LayerProps) {
  const { mode, accent, size, dir } = usePlace()
  const { name, own } = writeAccent(accent)
  const root = useEdgeRoom(ref, findKind({ place, align, stack }), side)
  const Root: ElementType = 'div'
  return (
    <Root
      {...rest}
      {...writeAxes(rest, { align, accent: own })}
      {...(side && { 'data-side': side })}
      {...(align && { 'data-align': align })}
      ref={root}
      dir={rest.dir ?? dir}
      data-block="layer"
      data-place={place}
      data-scrim={flag(scrim)}
      data-stack={flag(stack)}
      data-mode={mode}
      data-accent={name}
      data-size={size}
    >
      {children}
    </Root>
  )
}

export function standInStack(index: number, offset: number): typeof LAYER_CONTENT & { readonly style?: CSSProperties } {
  return { ...LAYER_CONTENT, ...writeAxes({}, { stack: index, side: `${offset}px` }) }
}

function findKind({ place, align, stack }: Pick<LayerOwn, 'place' | 'align' | 'stack'>): EdgeKind | undefined {
  if (place === 'sticky') return align ? 'float' : 'bar'
  if (place === 'corner') return stack ? 'stack' : 'corner'
  return undefined
}
