'use client'

import { useLayoutEffect, useRef, type ComponentProps, type MouseEvent, type ReactNode } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import type { Unstyled } from '../../parts/unstyled'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'
import type { ButtonLink } from '../button/button'

// ── Types ─────────────────────────────────────────────────────────────────────

export const NAV_VARIANTS = ['active', 'raised'] as const

export type NavVariant = (typeof NAV_VARIANTS)[number]

export type NavOrientation = 'vertical' | 'horizontal'

export type NavProps = Unstyled<ComponentProps<'nav'>, 'children' | 'aria-label'> & {
  readonly 'aria-label': string
  readonly orientation?: NavOrientation
  readonly variant?: NavVariant
  readonly size?: Choices['size']
  readonly sliding?: Choices['sliding']
  readonly children: ReactNode
}

export type NavGroupProps = { readonly label?: ReactNode; readonly count?: ReactNode; readonly children: ReactNode }

export type NavItemProps = Unstyled<ComponentProps<'a'>, 'children' | 'href' | 'aria-current'> & {
  readonly href: string
  readonly current?: boolean
  readonly link?: ButtonLink
  readonly icon?: ReactNode
  readonly trail?: ReactNode
  readonly children: ReactNode
}

const ITEM = "a[data-recipe='row']"
const CURRENT = `${ITEM}[aria-current='page']`

// ── Parts ─────────────────────────────────────────────────────────────────────

export function Nav({ orientation, variant, size, sliding, children, ref, ...props }: NavProps) {
  const root = useRef<HTMLElement>(null)
  const axis = orientation === 'horizontal' ? 'x' : 'y'
  const active = usePill({ axis, items: ITEM })
  const hover = usePill({ axis, items: ITEM, hover: true, focus: true })

  useLayoutEffect(() => {
    const current = root.current?.querySelector<HTMLElement>(CURRENT) ?? null
    active.select(current, null)
    hover.select(null, current)
  })

  return (
    <nav {...props} ref={composeRefs(ref, root, active.container, hover.container)} data-component="nav" data-orientation={orientation ?? 'vertical'} data-size={size} data-sliding={sliding}>
      <Pill variant="hover" pill={hover.pill} />
      <Pill variant={variant ?? 'active'} pill={active.pill} />
      {children}
    </nav>
  )
}

export function NavGroup({ label, count, children }: NavGroupProps) {
  return (
    <div data-slot="group">
      {label != null && (
        <div data-recipe="row" data-variant="group-label">
          <span data-slot="label">{label}</span>
          {count != null && <span data-slot="trail">{count}</span>}
        </div>
      )}
      {children}
    </div>
  )
}

export function NavItem({ current, link, icon, trail, children, ref, onClick, onAuxClick, ...props }: NavItemProps) {
  const Anchor = link ?? 'a'
  return (
    <Anchor
      {...props}
      ref={composeRefs(ref)}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => onClick?.(event)}
      onAuxClick={(event: MouseEvent<HTMLAnchorElement>) => onAuxClick?.(event)}
      aria-current={current ? 'page' : undefined}
      data-recipe="row"
      data-variant="nav"
      data-focus="inset"
    >
      {icon != null && <span data-slot="icon">{icon}</span>}
      <span data-slot="label">{children}</span>
      {trail != null && <span data-slot="trail">{trail}</span>}
    </Anchor>
  )
}
