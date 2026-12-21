'use client'

import { useLayoutEffect, useRef, type ComponentProps, type CSSProperties, type ReactNode } from 'react'
import type { InstanceValues } from '../../parts/instance'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'
import { driveScrollArea } from './scroll-area-drive'

// ── Types ─────────────────────────────────────────────────────────────────────

export const SCROLL_ORIENTATIONS = ['vertical', 'horizontal', 'both'] as const

export type ScrollOrientation = (typeof SCROLL_ORIENTATIONS)[number]

export const SCROLL_BARS = ['thin', 'grow', 'always'] as const

export type ScrollBar = (typeof SCROLL_BARS)[number]

export type ScrollAreaProps = Unstyled<ComponentProps<'div'>, 'children' | 'aria-label' | 'role' | 'tabIndex'> & {
  readonly 'aria-label': string
  readonly orientation?: ScrollOrientation
  readonly bar?: ScrollBar
  readonly fade?: boolean
  readonly maxHeight?: number
  readonly size?: Choices['size']
  readonly children: ReactNode
}

const LANES = { vertical: ['y'], horizontal: ['x'], both: ['y', 'x'] } as const

// ── Area ──────────────────────────────────────────────────────────────────────

export function ScrollArea({ orientation, bar, fade, maxHeight, size, children, ...props }: ScrollAreaProps) {
  const root = useRef<HTMLDivElement>(null)
  const direction = orientation ?? 'vertical'
  const always = bar === 'always'
  const fades = fade === false || direction === 'both' ? null : LANES[direction][0]

  useLayoutEffect(() => {
    if (!root.current) return
    return driveScrollArea(root.current, { always, fades })
  }, [always, fades, direction])

  return (
    <div ref={root} data-component="scroll-area" data-recipe="scroll-area" data-orientation={direction} data-bar={bar ?? 'thin'} data-size={size}>
      <div
        {...props}
        role="region"
        tabIndex={0}
        data-slot="viewport"
        data-fades={fades ?? undefined}
        data-bounded={maxHeight === undefined ? undefined : ''}
        style={{ '--ts-i-block-size': `${maxHeight ?? 0}px` } satisfies InstanceValues as CSSProperties}
      >
        <div data-slot="content">{children}</div>
      </div>
      {LANES[direction].map((axis) => (
        <div key={axis} data-slot="lane" data-axis={axis} aria-hidden="true">
          <span data-slot="thumb" />
        </div>
      ))}
    </div>
  )
}
