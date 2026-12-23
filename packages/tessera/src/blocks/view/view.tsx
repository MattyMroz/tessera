'use client'

import { ScrollArea } from '@base-ui/react/scroll-area'
import { useRef, type ReactNode } from 'react'
import type { RowCount } from '../../behavior/long-list/place-rows'
import { flag, type NativeProps } from '../cell/native'
import { ring } from '../ring/ring'
import { fade } from './fade'
import { LongListContext } from './view-rows'

export { ViewDots } from './view-dots'
export { ViewRows } from './view-rows'

export const VIEW_AXES = ['x', 'y', 'both'] as const

type ViewOwn = {
  readonly axis?: (typeof VIEW_AXES)[number] | undefined
  readonly snap?: boolean | undefined
  readonly count?: RowCount | undefined
  readonly children: ReactNode
}

export type ViewProps = NativeProps<'div', ViewOwn>

const BARS = { x: ['x'], y: ['y'], both: ['y', 'x'] } as const
const ORIENTATIONS = { x: 'horizontal', y: 'vertical' } as const
const AS_WIDE_AS_THE_VIEW = { minWidth: 0 } as const

export function View({ axis, snap, count, children, ...rest }: ViewProps) {
  const { tabIndex, ...native } = rest
  const scroller = useRef<HTMLDivElement>(null)
  const way = axis ?? 'y'
  const content = <ScrollArea.Content style={way === 'y' || snap ? AS_WIDE_AS_THE_VIEW : undefined}>{children}</ScrollArea.Content>
  return (
    <ScrollArea.Root {...native} data-block="view" data-axis={way} data-snap={flag(snap)}>
      <ScrollArea.Viewport ref={scroller} {...('tabIndex' in rest && { tabIndex })} data-part="content" {...ring(snap ? 'around' : 'inside')} {...fade(way === 'both' ? 'x' : way)}>
        {count === undefined ? content : <LongListContext value={{ count, scroller }}>{content}</LongListContext>}
      </ScrollArea.Viewport>
      {!snap &&
        BARS[way].map((side) => (
          <ScrollArea.Scrollbar key={side} orientation={ORIENTATIONS[side]} data-part="bar" data-axis={side}>
            <ScrollArea.Thumb data-part="thumb" />
          </ScrollArea.Scrollbar>
        ))}
    </ScrollArea.Root>
  )
}
