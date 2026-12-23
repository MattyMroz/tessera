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

const BARS = { x: ['horizontal'], y: ['vertical'], both: ['vertical', 'horizontal'] } as const


export function View({ axis, children, ...rest }: ViewProps) {
  const way = axis ?? 'y'
  return (
    <ScrollArea.Root {...rest} data-block="view" data-axis={way}>
      <ScrollArea.Viewport data-slot="content" {...(way !== 'both' && fade(way))}>
        <ScrollArea.Content>{children}</ScrollArea.Content>
      </ScrollArea.Viewport>
      {BARS[way].map((orientation) => (
        <ScrollArea.Scrollbar key={orientation} orientation={orientation} data-slot="bar">
          <ScrollArea.Thumb data-slot="thumb" />
        </ScrollArea.Scrollbar>
      ))}
    </ScrollArea.Root>
  )
}
