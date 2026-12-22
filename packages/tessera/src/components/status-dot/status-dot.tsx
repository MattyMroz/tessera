'use client'

import type { ComponentProps, ReactNode } from 'react'
import type { Tone } from '../../parts/tone'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'

// ── Types ─────────────────────────────────────────────────────────────────────

export const STATUS_DOT_VARIANTS = ['full', 'ring', 'minus', 'live'] as const

export type StatusDotVariant = (typeof STATUS_DOT_VARIANTS)[number]

type Name = { readonly children: ReactNode; readonly 'aria-label'?: undefined } | { readonly children?: undefined; readonly 'aria-label': string }

export type StatusDotProps = Unstyled<ComponentProps<'span'>, 'children' | 'aria-label' | 'role'> &
  Name & {
    readonly variant?: StatusDotVariant
    readonly tone?: Tone
    readonly size?: Choices['size']
    readonly announce?: boolean
  }

// ── Dot ───────────────────────────────────────────────────────────────────────

export function StatusDot({ variant, tone, size, announce, children, 'aria-label': label, ...props }: StatusDotProps) {
  const role = announce ? 'status' : children == null ? 'img' : undefined
  return (
    <span {...props} role={role} aria-label={label} data-component="status-dot" data-recipe="status-dot" data-variant={variant ?? 'full'} data-tone={tone} data-size={size}>
      <span data-slot="sign" aria-hidden="true" />
      {children != null && <span data-slot="label">{children}</span>}
    </span>
  )
}
