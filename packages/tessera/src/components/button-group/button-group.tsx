'use client'

import type { ReactNode, Ref } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'

// ── Types ─────────────────────────────────────────────────────────────────────

export const BUTTON_GROUP_VARIANTS = ['tiles', 'track', 'joined'] as const

export type ButtonGroupVariant = (typeof BUTTON_GROUP_VARIANTS)[number]

export type ButtonGroupOrientation = 'horizontal' | 'vertical'

type Shape =
  | { readonly variant?: 'tiles' | 'track'; readonly orientation?: ButtonGroupOrientation }
  | { readonly variant: 'joined'; readonly orientation?: 'horizontal' }

type GroupProps = {
  readonly 'aria-label': string
  readonly size?: Choices['size']
  readonly sliding?: Choices['sliding']
  readonly ref?: Ref<HTMLDivElement>
  readonly children: ReactNode
}

export type ButtonGroupProps = GroupProps & Shape

const BUTTON = "[data-recipe='control']"

// ── Parts ─────────────────────────────────────────────────────────────────────

function Track({ size, sliding, vertical, ref, children, ...props }: GroupProps & { readonly vertical: boolean }) {
  const { container, pill } = usePill({ axis: vertical ? 'y' : 'x', items: BUTTON, hover: true })
  return (
    <div
      {...props}
      ref={composeRefs(ref, container)}
      role="group"
      data-component="button-group"
      data-orientation={vertical ? 'vertical' : undefined}
      data-recipe="surface"
      data-level="sunken"
      data-surface="track"
      data-inset="inset"
      data-size={size}
      data-sliding={sliding}
    >
      <Pill variant="hover" pill={pill} />
      {children}
    </div>
  )
}

export function ButtonGroup({ variant, orientation, sliding, ...props }: ButtonGroupProps) {
  const vertical = orientation === 'vertical'
  if (variant === 'track') return <Track {...props} {...(sliding ? { sliding } : {})} vertical={vertical} />
  const { size, children, ...group } = props
  return variant === 'joined' ? (
    <div {...group} role="group" data-component="button-group" data-recipe="surface" data-surface="joined" data-size={size}>
      {children}
    </div>
  ) : (
    <div {...group} role="group" data-component="button-group" data-recipe="join" data-join={vertical ? 'y' : 'x'} data-size={size}>
      {children}
    </div>
  )
}
