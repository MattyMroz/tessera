'use client'

import type { ComponentProps, MouseEvent, ReactNode } from 'react'
import type { Unstyled } from '../../parts/unstyled'
import { Button } from '../button/button'

// ── Types ─────────────────────────────────────────────────────────────────────

export type FieldButtonProps = Unstyled<ComponentProps<'button'>, 'children' | 'aria-label' | 'aria-busy'> & {
  readonly 'aria-label': string
  readonly icon: ReactNode
  readonly variant?: 'ghost' | 'solid'
  readonly busy?: boolean
}

// ── Button ────────────────────────────────────────────────────────────────────

export function keepFocus(event: MouseEvent<HTMLElement>): void {
  event.preventDefault()
}

export function FieldButton(props: FieldButtonProps) {
  return <Button {...props} data-search-field="button" />
}
