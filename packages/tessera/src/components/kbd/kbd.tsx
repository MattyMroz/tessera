'use client'

import { Fragment, type ComponentProps, type ReactNode } from 'react'
import type { Choices } from '../../theme/theme'
import type { Unstyled } from '../../parts/unstyled'

// ── Constants ─────────────────────────────────────────────────────────────────

const CAP = { 'data-recipe': 'control', 'data-variant': 'raised', 'data-numeric': '' } as const

// ── Types ─────────────────────────────────────────────────────────────────────

export type KbdVariant = 'joined' | 'apart' | 'plus'

type KbdBase = Unstyled<ComponentProps<'kbd'>, 'children'> & {
  size?: Choices['size']
}

export type KbdProps = KbdBase &
  ({ children: ReactNode; keys?: undefined; variant?: undefined } | { keys: readonly string[]; variant?: KbdVariant; children?: undefined })

// ── Keys ──────────────────────────────────────────────────────────────────────

export function Kbd({ size, keys, variant, children, ...props }: KbdProps) {
  if (variant === 'apart' || variant === 'plus') {
    return (
      <kbd {...props} data-recipe="text" data-variant="kbd" data-size={size}>
        {keys.map((key, index) => (
          <Fragment key={`${index}-${key}`}>
            {index > 0 && (variant === 'plus' ? '+' : ' ')}
            <kbd {...CAP}>
              <span data-slot="label">{key}</span>
            </kbd>
          </Fragment>
        ))}
      </kbd>
    )
  }
  return (
    <kbd {...props} {...CAP} data-size={size}>
      <span data-slot="label">
        {children}
        {keys?.map((key, index) => (
          <Fragment key={`${index}-${key}`}>
            {index > 0 && <span data-slot="sign">+</span>}
            {key}
          </Fragment>
        ))}
      </span>
    </kbd>
  )
}
