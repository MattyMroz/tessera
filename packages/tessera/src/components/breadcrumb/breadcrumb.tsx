'use client'

import { Menu as BaseMenu } from '@base-ui/react/menu'
import ChevronRight from 'lucide-react/icons/chevron-right'
import Ellipsis from 'lucide-react/icons/ellipsis'
import { Children, createContext, isValidElement, useLayoutEffect, useRef, useState, type ComponentProps, type MouseEvent, type ReactNode, type Ref } from 'react'
import { titleWhenCut } from '../../behavior/title-when-cut'
import { composeRefs } from '../../parts/compose-refs'
import { ScopeContext } from '../../parts/scope'
import { useHost } from '../../parts/slot'
import type { Unstyled } from '../../parts/unstyled'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'
import type { ButtonLink } from '../button/button'
import { ListRow, Menu, MenuContent, MenuTrigger } from '../menu/menu'
import { foldPath, SHOWN_LEVELS } from './breadcrumb-path'

// ── Types ─────────────────────────────────────────────────────────────────────

export const BREADCRUMB_VARIANTS = ['link', 'button', 'track'] as const

export type BreadcrumbVariant = (typeof BREADCRUMB_VARIANTS)[number]

export const BREADCRUMB_SEPARATORS = ['chevron', 'slash'] as const

export type BreadcrumbSeparator = (typeof BREADCRUMB_SEPARATORS)[number]

export type BreadcrumbProps = Unstyled<ComponentProps<'nav'>, 'children' | 'aria-label'> & {
  readonly 'aria-label': string
  readonly moreLabel: string
  readonly shown?: number
  readonly variant?: BreadcrumbVariant
  readonly separator?: BreadcrumbSeparator
  readonly size?: Choices['size']
  readonly sliding?: Choices['sliding']
  readonly children: ReactNode
}

export type BreadcrumbItemProps = {
  readonly href?: string
  readonly link?: ButtonLink
  readonly onClick?: (event: MouseEvent<HTMLElement>) => void
  readonly icon?: ReactNode
  readonly children: ReactNode
}

type Place = 'text' | 'plate' | 'menu'

const LEVEL = ":is(a, button)[data-slot='crumb']"
const CURRENT = "[data-slot='crumb'][aria-current='page']"
const CRUMB = { 'data-recipe': 'row', 'data-variant': 'nav', 'data-slot': 'crumb' } as const

const PlaceContext = createContext<Place | null>(null)

function titled(node: HTMLElement | null): (() => void) | undefined {
  return node ? titleWhenCut(node) : undefined
}

// ── Levels ────────────────────────────────────────────────────────────────────

function FoldedItem({ href, link, onClick, icon, children }: BreadcrumbItemProps) {
  const row = <ListRow icon={icon} label={<span data-slot="label">{children}</span>} />
  if (href === undefined) {
    return (
      <BaseMenu.Item onClick={onClick} data-recipe="row">
        {row}
      </BaseMenu.Item>
    )
  }
  const Anchor = link
  return (
    <BaseMenu.LinkItem href={href} onClick={onClick} closeOnClick render={Anchor && <Anchor href={href} />} data-recipe="row" data-variant="nav">
      {row}
    </BaseMenu.LinkItem>
  )
}

export function BreadcrumbItem(props: BreadcrumbItemProps) {
  const place = useHost(PlaceContext, 'Breadcrumb', 'BreadcrumbItem')
  if (place === 'menu') return <FoldedItem {...props} />
  const { href, link, onClick, icon, children } = props
  const look = { ...CRUMB, 'data-focus': place === 'text' ? 'outer' : 'inset' } as const
  const content = (
    <>
      {icon != null && <span data-slot="icon">{icon}</span>}
      <span data-slot="label">{children}</span>
    </>
  )
  if (href !== undefined) {
    const Anchor = link ?? 'a'
    return (
      <Anchor {...look} ref={titled} href={href} onClick={(event: MouseEvent<HTMLAnchorElement>) => onClick?.(event)}>
        {content}
      </Anchor>
    )
  }
  if (onClick) {
    return (
      <button {...look} ref={titled} type="button" onClick={onClick}>
        {content}
      </button>
    )
  }
  return (
    <span {...look} ref={titled} aria-current="page">
      {content}
    </span>
  )
}

function MoreTrigger({ label, ref }: { readonly label: string; readonly ref: Ref<HTMLButtonElement> }) {
  const { register } = useHost(ScopeContext, 'Breadcrumb', 'BreadcrumbItem')
  if (useHost(PlaceContext, 'Breadcrumb', 'BreadcrumbItem') === 'text') return <MenuTrigger data-slot="more" aria-label={label} icon={<Ellipsis />} />
  return (
    <BaseMenu.Trigger {...CRUMB} ref={composeRefs<HTMLButtonElement>(ref, register)} aria-label={label} data-focus="inset">
      <span data-slot="icon">
        <Ellipsis />
      </span>
    </BaseMenu.Trigger>
  )
}

// ── Path ──────────────────────────────────────────────────────────────────────

function Separator({ slash }: { readonly slash: boolean }) {
  return (
    <span data-recipe="control" data-variant="ghost" data-slot="separator" aria-hidden="true">
      {slash ? (
        <span data-slot="label">/</span>
      ) : (
        <span data-slot="icon">
          <ChevronRight />
        </span>
      )}
    </span>
  )
}

export function Breadcrumb({ moreLabel, shown, variant, separator, size, sliding, children, ref, ...props }: BreadcrumbProps) {
  const root = useRef<HTMLElement>(null)
  const more = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const active = usePill({ axis: 'x', items: CURRENT })
  const hover = usePill({ axis: 'x', items: LEVEL, hover: true, focus: true })
  const look = variant ?? 'link'
  const track = look === 'track'
  const place: Place = look === 'link' ? 'text' : 'plate'
  const { head, folded, tail } = foldPath(Children.toArray(children), shown ?? SHOWN_LEVELS)

  useLayoutEffect(() => {
    active.select(root.current?.querySelector<HTMLElement>(CURRENT) ?? null, null)
    hover.select(open ? more.current : null, null)
  })

  const fold = folded.length > 0 && (
    <Menu key="more" open={open} onOpenChange={setOpen}>
      <MoreTrigger label={moreLabel} ref={more} />
      <MenuContent>
        <PlaceContext value="menu">{folded}</PlaceContext>
      </MenuContent>
    </Menu>
  )

  return (
    <nav
      {...props}
      ref={composeRefs(ref, root, active.container, hover.container)}
      data-component="breadcrumb"
      data-recipe="surface"
      data-level={track ? 'sunken' : undefined}
      data-surface={track ? 'track' : 'bar'}
      data-inset="inset"
      data-size={size}
      data-sliding={sliding}
    >
      {place === 'plate' && <Pill variant="hover" pill={hover.pill} />}
      {track && <Pill variant="raised" pill={active.pill} />}
      <ol data-recipe="breadcrumb" data-slot="path" data-variant={look}>
        {[...head, ...(fold ? [fold] : []), ...tail].map((step, index) => (
          <li key={isValidElement(step) ? step.key : index} data-slot="step">
            {index > 0 && <Separator slash={separator === 'slash'} />}
            <PlaceContext value={place}>{step}</PlaceContext>
          </li>
        ))}
      </ol>
    </nav>
  )
}
