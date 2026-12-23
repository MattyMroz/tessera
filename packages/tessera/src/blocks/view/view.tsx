'use client'

import { ScrollArea } from '@base-ui/react/scroll-area'
import type { ReactNode } from 'react'
import type { NativeProps } from '../cell/native'
import { fade } from './fade'

export const VIEW_AXES = ['x', 'y', 'both'] as const

type ViewOwn = {
  readonly axis?: (typeof VIEW_AXES)[number] | undefined
  readonly children: ReactNode
}

export type ViewProps = NativeProps<'div', ViewOwn>

const BARS = { x: ['x'], y: ['y'], both: ['y', 'x'] } as const
const ORIENTATIONS = { x: 'horizontal', y: 'vertical' } as const
const AS_WIDE_AS_THE_VIEW = { minWidth: 0 } as const

export function View({ axis, children, ...rest }: ViewProps) {
  const { tabIndex, ...native } = rest
  const way = axis ?? 'y'
  return (
    <ScrollArea.Root {...native} data-block="view" data-axis={way}>
      <ScrollArea.Viewport {...('tabIndex' in rest && { tabIndex })} data-part="content" {...(way !== 'both' && fade(way))}>
        <ScrollArea.Content style={way === 'y' ? AS_WIDE_AS_THE_VIEW : undefined}>{children}</ScrollArea.Content>
      </ScrollArea.Viewport>
      {BARS[way].map((side) => (
        <ScrollArea.Scrollbar key={side} orientation={ORIENTATIONS[side]} data-part="bar" data-axis={side}>
          <ScrollArea.Thumb data-part="thumb" />
        </ScrollArea.Scrollbar>
      ))}
    </ScrollArea.Root>
  )
}
