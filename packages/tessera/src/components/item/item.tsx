'use client'

import {
  createContext,
  use,
  useId,
  useLayoutEffect,
  useState,
  type ComponentProps,
  type MouseEvent,
  type MouseEventHandler,
  type ReactNode,
  type RefCallback,
} from 'react'
import { watchPresses } from '../../behavior/press'
import { titleWhenCut } from '../../behavior/title-when-cut'
import { composeRefs } from '../../parts/compose-refs'
import { TITLE_LINE_SIZE } from '../../parts/popup-slots'
import type { Unstyled } from '../../parts/unstyled'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'
import type { ButtonLink } from '../button/button'

// ── Types ─────────────────────────────────────────────────────────────────────

export const ITEM_LIST_VARIANTS = ['plain', 'tiles'] as const

export type ItemListVariant = (typeof ITEM_LIST_VARIANTS)[number]

export type ItemListProps = Unstyled<ComponentProps<'ul'>, 'children'> & {
  readonly variant?: ItemListVariant
  readonly size?: Choices['size']
  readonly sliding?: Choices['sliding']
  readonly children: ReactNode
}

type Target =
  | { readonly href: string; readonly link?: ButtonLink; readonly onClick?: MouseEventHandler<HTMLAnchorElement>; readonly current?: boolean; readonly disabled?: boolean }
  | { readonly href?: undefined; readonly link?: undefined; readonly onClick: MouseEventHandler<HTMLButtonElement>; readonly current?: boolean; readonly disabled?: boolean }
  | { readonly href?: undefined; readonly link?: undefined; readonly onClick?: undefined; readonly current?: undefined; readonly disabled?: undefined }

export type ItemProps = Target & {
  readonly title: ReactNode
  readonly description?: ReactNode
  readonly icon?: ReactNode
  readonly media?: ReactNode
  readonly badge?: ReactNode
  readonly trail?: ReactNode
  readonly actions?: ReactNode
  readonly size?: Choices['size']
}

type List = { readonly place: 'plain' | 'tile'; readonly hold: RefCallback<HTMLElement> | undefined }

const ROW = "[data-slot='row'][data-target]"
const TILES: List = { place: 'tile', hold: undefined }

const ListContext = createContext<List | null>(null)

// ── Lists ─────────────────────────────────────────────────────────────────────

function SlidingList({ sliding, size, children, ref, ...props }: Omit<ItemListProps, 'variant'>) {
  const [current, hold] = useState<HTMLElement | null>(null)
  const [list] = useState<List>(() => ({ place: 'plain', hold }))
  const active = usePill({ axis: 'y', items: ROW })
  const hover = usePill({ axis: 'y', items: ROW, hover: true })

  useLayoutEffect(() => {
    active.select(current, null)
    hover.select(null, current)
  }, [active, hover, current])

  return (
    <div
      ref={composeRefs(active.container, hover.container)}
      data-component="item"
      data-recipe="item"
      data-slot="list"
      data-variant="plain"
      data-size={size}
      data-sliding={sliding}
    >
      <Pill variant="hover" pill={hover.pill} />
      {current && <Pill variant="active" pill={active.pill} />}
      <ul {...props} ref={ref} data-slot="rows">
        <ListContext value={list}>{children}</ListContext>
      </ul>
    </div>
  )
}

export function ItemList({ variant, sliding, ...props }: ItemListProps) {
  if (variant !== 'tiles') return <SlidingList {...props} {...(sliding ? { sliding } : {})} />
  const { size, children, ref, ...list } = props
  return (
    <div data-component="item" data-recipe="item" data-slot="list" data-variant="tiles" data-size={size}>
      <ul {...list} ref={ref} data-slot="rows" data-join="y">
        <ListContext value={TILES}>{children}</ListContext>
      </ul>
    </div>
  )
}

// ── Items ─────────────────────────────────────────────────────────────────────

function titled(node: HTMLElement | null): (() => void) | undefined {
  return node ? titleWhenCut(node) : undefined
}

const watchTarget = composeRefs<HTMLElement>(titled, watchPresses)

function Title({ href, link, onClick, current, disabled, described, children }: Target & { readonly described: string | undefined; readonly children: ReactNode }) {
  const label = (
    <span data-slot="label" data-recipe="text" data-variant="label">
      {children}
    </span>
  )
  if (href === undefined && onClick === undefined) return label
  const look = {
    ref: watchTarget,
    'aria-current': current ? true : undefined,
    'aria-describedby': described,
    'data-slot': 'target',
    'data-focus': 'inset',
    'data-press': '',
  } as const
  if (href === undefined) {
    return (
      <button {...look} type="button" disabled={disabled} onClick={onClick}>
        {label}
      </button>
    )
  }
  if (disabled) {
    return (
      <a {...look} role="link" aria-disabled="true">
        {label}
      </a>
    )
  }
  const Anchor = link ?? 'a'
  return (
    <Anchor {...look} href={href} onClick={(event: MouseEvent<HTMLAnchorElement>) => onClick?.(event)}>
      {label}
    </Anchor>
  )
}

export function Item({ title, description, icon, media, badge, trail, actions, size, ...target }: ItemProps) {
  const id = useId()
  const list = use(ListContext)
  const clickable = target.href !== undefined || target.onClick !== undefined
  const Row = list === null ? 'div' : 'li'
  const described = clickable && description != null ? id : undefined
  return (
    <Row
      ref={target.current ? list?.hold : undefined}
      data-component="item"
      data-recipe="item"
      data-slot="row"
      data-variant={list?.place ?? 'alone'}
      data-target={clickable ? '' : undefined}
      data-current={target.current ? '' : undefined}
      data-disabled={target.disabled ? '' : undefined}
      data-size={size}
    >
      {icon != null && (
        <span data-slot="icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {media != null && <span data-slot="media">{media}</span>}
      <div data-slot="body">
        <div data-slot="text">
          <div data-slot="title">
            <Title {...target} described={described}>
              {title}
            </Title>
            {badge != null && (
              <span data-slot="badge" data-size={TITLE_LINE_SIZE}>
                {badge}
              </span>
            )}
          </div>
          {description != null && (
            <div id={described} data-slot="description" data-recipe="text" data-variant="description">
              {description}
            </div>
          )}
        </div>
        {(trail != null || actions != null) && (
          <div data-slot="end">
            {trail != null && (
              <span data-slot="trail" data-recipe="text" data-variant="description" data-numeric="">
                {trail}
              </span>
            )}
            {actions != null && <div data-slot="actions">{actions}</div>}
          </div>
        )}
      </div>
    </Row>
  )
}
