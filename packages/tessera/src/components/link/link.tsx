'use client'

import ArrowUpRight from 'lucide-react/icons/arrow-up-right'
import type { ComponentProps, MouseEvent, ReactNode } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import type { Unstyled } from '../../parts/unstyled'
import type { ButtonLink } from '../button/button'
import { drawLines } from './link-lines'

// ── Constants ─────────────────────────────────────────────────────────────────

const NO_BREAK = '\u2060'
const ANOTHER_TAB = { target: '_blank', rel: 'noreferrer' } as const

// ── Types ─────────────────────────────────────────────────────────────────────

export const LINK_VARIANTS = ['line', 'draw', 'quiet'] as const

export type LinkVariant = (typeof LINK_VARIANTS)[number]

export type LinkProps = Unstyled<ComponentProps<'a'>, 'children' | 'href'> & {
  readonly href: string
  readonly link?: ButtonLink
  readonly variant?: LinkVariant
  readonly external?: string
  readonly children: ReactNode
}

// ── Link ──────────────────────────────────────────────────────────────────────

export function Link({ variant, external, link, children, ref, onClick, onAuxClick, ...props }: LinkProps) {
  const Anchor = link ?? 'a'
  const look = variant ?? 'line'
  return (
    <Anchor
      {...(external === undefined ? {} : ANOTHER_TAB)}
      {...props}
      ref={composeRefs(ref)}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => onClick?.(event)}
      onAuxClick={(event: MouseEvent<HTMLAnchorElement>) => onAuxClick?.(event)}
      data-recipe="link"
      data-variant={look}
      data-focus="outer"
    >
      <span data-slot="label">{children}</span>
      {(external !== undefined || look === 'draw') && (
        <span data-slot="tail">
          {NO_BREAK}
          {external !== undefined && (
            <span data-slot="arrow" role="img" aria-label={external}>
              <ArrowUpRight />
            </span>
          )}
          {look === 'draw' && <span ref={drawLines} data-slot="lines" aria-hidden="true" />}
          {NO_BREAK}
        </span>
      )}
    </Anchor>
  )
}
