'use client'

import LoaderCircle from 'lucide-react/icons/loader-circle'
import type { ComponentProps } from 'react'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'

// ── Types ─────────────────────────────────────────────────────────────────────

export const SPINNER_VARIANTS = ['arc', 'ring'] as const

export type SpinnerVariant = (typeof SPINNER_VARIANTS)[number]

type Naming = { readonly 'aria-label': string; readonly 'aria-hidden'?: undefined } | { readonly 'aria-label'?: undefined; readonly 'aria-hidden': true }

export type SpinnerProps = Naming &
  Unstyled<ComponentProps<'span'>, 'children' | 'role' | 'aria-label' | 'aria-hidden'> & {
    readonly variant?: SpinnerVariant
    readonly size?: Choices['size']
  }

// ── Spinner ───────────────────────────────────────────────────────────────────

export function Spinner({ variant, size, ...props }: SpinnerProps) {
  const ring = variant === 'ring'
  return (
    <span {...props} role={props['aria-hidden'] ? undefined : 'status'} data-component="spinner" data-recipe="spinner" data-size={size}>
      {ring && (
        <span data-slot="track">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <circle cx={12} cy={12} r={9} />
          </svg>
        </span>
      )}
      <span data-slot="turn">
        <span data-slot="mark">
          {ring ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
              <path d="M12 3a9 9 0 0 1 9 9" />
            </svg>
          ) : (
            <LoaderCircle />
          )}
        </span>
      </span>
    </span>
  )
}
