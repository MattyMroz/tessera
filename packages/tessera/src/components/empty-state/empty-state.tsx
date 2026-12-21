'use client'

import type { ComponentProps, ReactNode } from 'react'
import type { Unstyled } from '../../parts/unstyled'
import { Heading, type HeadingLevel } from '../heading/heading'
import { Text } from '../text/text'

// ── Types ─────────────────────────────────────────────────────────────────────

export const EMPTY_STATE_VARIANTS = ['tile', 'plain'] as const

export type EmptyStateVariant = (typeof EMPTY_STATE_VARIANTS)[number]

export type EmptyStateProps = Unstyled<ComponentProps<'div'>, 'children' | 'title'> & {
  readonly title: ReactNode
  readonly level: HeadingLevel
  readonly description?: ReactNode
  readonly icon?: ReactNode
  readonly actions?: ReactNode
  readonly variant?: EmptyStateVariant
}

// ── Empty state ───────────────────────────────────────────────────────────────

function Tile({ children }: { readonly children: ReactNode }) {
  return (
    <span data-recipe="control" data-variant="soft" data-size="xl" aria-hidden="true">
      <span data-slot="icon">{children}</span>
    </span>
  )
}

export function EmptyState({ title, level, description, icon, actions, variant, ...props }: EmptyStateProps) {
  return (
    <div {...props} data-component="empty-state" data-recipe="empty-state">
      {icon != null && variant !== 'plain' && <Tile>{icon}</Tile>}
      {icon != null && variant === 'plain' && (
        <span data-slot="icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <div data-slot="text">
        <Heading level={level}>{title}</Heading>
        {description != null && (
          <Text as="p" variant="description">
            {description}
          </Text>
        )}
      </div>
      {actions != null && <div data-slot="actions">{actions}</div>}
    </div>
  )
}
