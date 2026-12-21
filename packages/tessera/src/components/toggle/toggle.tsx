'use client'

import { Toggle as BaseToggle } from '@base-ui/react/toggle'
import { useState, type ReactNode } from 'react'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'
import { Button, type ButtonVariant } from '../button/button'

// ── Types ─────────────────────────────────────────────────────────────────────

export const TOGGLE_VARIANTS = ['soft', 'solid', 'outline', 'glyph'] as const

export type ToggleVariant = (typeof TOGGLE_VARIANTS)[number]

type ToggleName = { readonly children: ReactNode } | { readonly children?: undefined; readonly 'aria-label': string }

export type ToggleProps = Unstyled<BaseToggle.Props, 'children' | 'pressed' | 'defaultPressed' | 'onPressedChange' | 'nativeButton' | 'value'> &
  ToggleName & {
    readonly pressed?: boolean
    readonly defaultPressed?: boolean
    readonly onPressedChange?: (pressed: boolean) => void
    readonly variant?: ToggleVariant
    readonly size?: Choices['size']
    readonly icon?: ReactNode
  }

type Look = { readonly button: ButtonVariant; readonly state: 'on' | 'off' | 'filled' }

// ── Looks ─────────────────────────────────────────────────────────────────────

const OFF: Readonly<Record<ToggleVariant, Look>> = {
  soft: { button: 'ghost', state: 'off' },
  solid: { button: 'ghost', state: 'off' },
  outline: { button: 'outline', state: 'off' },
  glyph: { button: 'ghost', state: 'off' },
}

const ON: Readonly<Record<ToggleVariant, Look>> = {
  soft: { button: 'ghost', state: 'on' },
  solid: { button: 'solid', state: 'on' },
  outline: { button: 'solid', state: 'on' },
  glyph: { button: 'ghost', state: 'filled' },
}

// ── Parts ─────────────────────────────────────────────────────────────────────

export function Toggle({ pressed, defaultPressed, onPressedChange, variant, size, icon, children, ...props }: ToggleProps) {
  const [own, setOwn] = useState(defaultPressed ?? false)
  const on = pressed ?? own
  const look = (on ? ON : OFF)[variant ?? 'soft']
  return (
    <BaseToggle
      {...props}
      pressed={on}
      onPressedChange={(next) => {
        setOwn(next)
        onPressedChange?.(next)
      }}
      render={
        <Button hug variant={look.button} {...(size ? { size } : {})} icon={icon} data-component="toggle" data-toggle={look.state}>
          {children}
        </Button>
      }
    />
  )
}
