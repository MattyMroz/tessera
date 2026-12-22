'use client'

import type { ComponentProps, MouseEvent, ReactNode } from 'react'
import type { Unstyled } from '../../parts/unstyled'
import { Button } from '../button/button'
import { Kbd, type KbdProps } from '../kbd/kbd'

// ── Types ─────────────────────────────────────────────────────────────────────

type Face = { readonly icon: ReactNode; readonly 'aria-label': string; readonly children?: undefined } | { readonly icon?: undefined; readonly children: ReactNode }

export type FieldButtonProps = Unstyled<ComponentProps<'button'>, 'children' | 'aria-label' | 'aria-busy'> &
  Face & {
    readonly variant?: 'ghost' | 'solid'
    readonly busy?: boolean
  }

// ── Parts ─────────────────────────────────────────────────────────────────────

export function keepFocus(event: MouseEvent<HTMLElement>): void {
  event.preventDefault()
}

export function FieldButton(props: FieldButtonProps) {
  return <Button hug {...props} data-search-field="button" />
}

export function FieldCap(props: KbdProps) {
  return <Kbd {...props} data-search-field="cap" />
}
