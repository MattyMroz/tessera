'use client'

import { useLayoutEffect, useRef, type ComponentProps, type ReactNode } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'
import { connectTravel } from './bento-travel'

// ── Types ─────────────────────────────────────────────────────────────────────

export type BentoColumns = 2 | 3 | 4

export type BentoProps = Unstyled<ComponentProps<'div'>, 'children'> & {
  readonly columns?: BentoColumns
  readonly sliding?: Choices['sliding']
  readonly children: ReactNode
}

export type BentoItemProps = Unstyled<ComponentProps<'div'>, 'children'> & {
  readonly wide?: boolean
  readonly tall?: boolean
  readonly children: ReactNode
}

// ── Parts ─────────────────────────────────────────────────────────────────────

export function Bento({ columns, sliding, children, ref, ...props }: BentoProps) {
  const grid = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => (grid.current ? connectTravel(grid.current) : undefined), [])

  return (
    <div {...props} ref={composeRefs(ref, grid)} data-component="bento" data-recipe="bento" data-columns={columns} data-sliding={sliding}>
      {children}
    </div>
  )
}

export function BentoItem({ wide, tall, children, ...props }: BentoItemProps) {
  return (
    <div {...props} data-slot="tile" data-wide={wide || undefined} data-tall={tall || undefined}>
      {children}
    </div>
  )
}
