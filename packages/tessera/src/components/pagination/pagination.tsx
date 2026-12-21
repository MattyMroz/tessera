'use client'

import ChevronLeft from 'lucide-react/icons/chevron-left'
import ChevronRight from 'lucide-react/icons/chevron-right'
import Ellipsis from 'lucide-react/icons/ellipsis'
import { useLayoutEffect, useRef, useState, type ComponentProps, type MouseEvent, type ReactNode } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import type { Unstyled } from '../../parts/unstyled'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'
import { Button, type ButtonLink } from '../button/button'
import { clampPage, placedCells, type PageRoom } from './pagination-window'

// ── Types ─────────────────────────────────────────────────────────────────────

export const PAGINATION_VARIANTS = ['track', 'bare', 'compact'] as const

export type PaginationVariant = (typeof PAGINATION_VARIANTS)[number]

export type PaginationProps = Unstyled<ComponentProps<'nav'>, 'children' | 'aria-label'> & {
  readonly 'aria-label': string
  readonly count: number
  readonly page?: number
  readonly defaultPage?: number
  readonly onPageChange?: (page: number) => void
  readonly previousLabel: string
  readonly nextLabel: string
  readonly pageLabel: (page: number) => string
  readonly href?: (page: number) => string
  readonly link?: ButtonLink
  readonly variant?: PaginationVariant
  readonly size?: Choices['size']
  readonly sliding?: Choices['sliding']
}

type Target = {
  readonly to: number
  readonly slot: 'page' | 'step'
  readonly label: string
  readonly href: string | undefined
  readonly link: ButtonLink | undefined
  readonly onGo: (page: number) => void
  readonly current?: boolean
  readonly blocked?: boolean
  readonly room?: PageRoom | undefined
  readonly icon?: ReactNode
  readonly children?: ReactNode
}

const TARGET = ":is([data-slot='page'], [data-slot='step'])"
const CURRENT = "[data-slot='page'][aria-current='page']"

// ── Cells ─────────────────────────────────────────────────────────────────────

function opensElsewhere(event: MouseEvent): boolean {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
}

function Cell({ to, slot, label, href, link, onGo, current, blocked, room, icon, children }: Target) {
  const look = {
    hug: true,
    icon,
    children,
    'aria-label': label,
    'aria-current': current ? 'page' : undefined,
    'aria-disabled': blocked || undefined,
    'data-slot': slot,
    'data-room': room,
  } as const
  if (href === undefined || blocked) return <Button {...look} onClick={() => onGo(to)} />
  return <Button {...look} href={href} {...(link ? { link } : {})} onClick={(event) => !opensElsewhere(event) && onGo(to)} />
}

// ── Pagination ────────────────────────────────────────────────────────────────

export function Pagination({
  count,
  page,
  defaultPage,
  onPageChange,
  previousLabel,
  nextLabel,
  pageLabel,
  href,
  link,
  variant,
  size,
  sliding,
  ...props
}: PaginationProps) {
  const [own, setOwn] = useState(defaultPage ?? 1)
  const pages = useRef<HTMLDivElement>(null)
  const active = usePill({ axis: 'x', items: TARGET })
  const hover = usePill({ axis: 'x', items: TARGET, hover: true })
  const look = variant ?? 'track'
  const current = clampPage(page ?? own, count)
  const track = look !== 'bare'

  useLayoutEffect(() => {
    const cell = pages.current?.querySelector<HTMLElement>(CURRENT) ?? null
    active.select(cell, null)
    hover.select(null, cell)
  })

  const go = (to: number): void => {
    if (to === current) return
    setOwn(to)
    onPageChange?.(to)
  }
  const target = (to: number) => ({ to, href: href?.(to), link, onGo: go })

  return (
    <nav {...props} data-component="pagination" data-recipe="pagination" data-variant={look} data-size={size} data-sliding={sliding}>
      <div
        ref={composeRefs(pages, active.container, hover.container)}
        data-slot="pages"
        data-recipe="surface"
        data-level={track ? 'sunken' : undefined}
        data-surface={track ? 'track' : 'bar'}
        data-inset="inset"
      >
        <Pill variant="hover" pill={hover.pill} />
        {look !== 'compact' && <Pill variant={track ? 'raised' : 'active'} pill={active.pill} />}
        <Cell {...target(current - 1)} slot="step" label={previousLabel} blocked={current <= 1} icon={<ChevronLeft />} />
        {look === 'compact' ? (
          <span data-slot="status">
            <span data-slot="widest" aria-hidden="true">{`${count} / ${count}`}</span>
            <span data-slot="now" role="status">
              <span data-slot="digits">{current}</span>
              {` / ${count}`}
            </span>
          </span>
        ) : (
          placedCells(current, count).map(({ cell, room }) =>
            typeof cell === 'number' ? (
              <Cell key={cell} {...target(cell)} slot="page" label={pageLabel(cell)} current={cell === current} room={room}>
                {cell}
              </Cell>
            ) : (
              <span key={cell} data-recipe="control" data-variant="ghost" data-slot="gap" data-room={room} aria-hidden="true">
                <span data-slot="icon">
                  <Ellipsis />
                </span>
              </span>
            ),
          )
        )}
        <Cell {...target(current + 1)} slot="step" label={nextLabel} blocked={current >= count} icon={<ChevronRight />} />
      </div>
    </nav>
  )
}
