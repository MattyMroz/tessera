'use client'

import { Separator as BaseSeparator } from '@base-ui/react/separator'
import { useId, type ReactNode } from 'react'
import type { Unstyled } from '../../parts/unstyled'

// ── Types ─────────────────────────────────────────────────────────────────────

type Line =
  | { readonly orientation?: 'horizontal'; readonly children?: ReactNode }
  | { readonly orientation: 'vertical'; readonly children?: undefined }

export type SeparatorProps = Line & Unstyled<BaseSeparator.Props, 'children' | 'orientation' | 'aria-labelledby'>

// ── Separator ─────────────────────────────────────────────────────────────────

export function Separator({ orientation, children, ...props }: SeparatorProps) {
  const id = useId()
  return (
    <BaseSeparator
      {...props}
      orientation={orientation ?? 'horizontal'}
      aria-labelledby={children == null ? undefined : id}
      data-component="separator"
      data-recipe="separator"
    >
      {children != null && (
        <span id={id} data-slot="label" data-recipe="text" data-variant="description">
          {children}
        </span>
      )}
    </BaseSeparator>
  )
}
