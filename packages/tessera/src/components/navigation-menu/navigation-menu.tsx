'use client'

import { NavigationMenu as BaseMenu } from '@base-ui/react/navigation-menu'
import ChevronDown from 'lucide-react/icons/chevron-down'
import MenuIcon from 'lucide-react/icons/menu'
import {
  createContext,
  createElement,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type FocusEvent,
  type MouseEvent,
  type MouseEventHandler,
  type ReactNode,
  type RefCallback,
} from 'react'
import { composeRefs } from '../../parts/compose-refs'
import { createScopeAnchor } from '../../parts/scope'
import { useHost } from '../../parts/slot'
import type { Unstyled } from '../../parts/unstyled'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'
import { Accordion, AccordionItem } from '../accordion/accordion'
import type { ButtonLink } from '../button/button'
import { Item, ItemList, type ItemProps } from '../item/item'
import { Sheet, SheetActions, SheetBody, SheetDismiss, SheetPopup, SheetTitle, SheetTrigger } from '../sheet/sheet'
import { anchorUnder, createPanelFlight, watchBarPointer, watchRoom, type PanelAnchor } from './navigation-menu-drive'
import { LIST_LEVEL, wayBetween, WINDOW_MARGIN, type PanelWay } from './navigation-menu-values'

// ── Constants ─────────────────────────────────────────────────────────────────

export const NAVIGATION_MENU_PANELS = ['item', 'wide'] as const

const HOST = 'NavigationMenu'
const ITEMS = "[data-slot='items']"
const ITEM = "[data-slot='item']"
const OPENER = `${ITEM}[aria-expanded]`
const LINK = 'a[href], button'

// ── Types ─────────────────────────────────────────────────────────────────────

export type NavigationMenuPanel = (typeof NAVIGATION_MENU_PANELS)[number]

export type NavigationMenuProps = Unstyled<ComponentProps<'nav'>, 'children' | 'aria-label' | 'defaultValue'> & {
  readonly 'aria-label': string
  readonly menuLabel: string
  readonly closeLabel: string
  readonly panel?: NavigationMenuPanel
  readonly actions?: ReactNode
  readonly size?: Choices['size']
  readonly sliding?: Choices['sliding']
  readonly children: ReactNode
}

type PanelItem = { readonly href?: undefined; readonly link?: undefined; readonly onClick?: undefined; readonly aside?: ReactNode; readonly footer?: ReactNode; readonly children: ReactNode }

type LinkItem = {
  readonly href: string
  readonly link?: ButtonLink
  readonly onClick?: MouseEventHandler<HTMLAnchorElement>
  readonly aside?: undefined
  readonly footer?: undefined
  readonly children?: undefined
}

export type NavigationMenuItemProps = (PanelItem | LinkItem) & { readonly label: ReactNode; readonly current?: boolean }

export type NavigationMenuGroupProps = { readonly children: ReactNode } & ({ readonly label: ReactNode; readonly 'aria-label'?: undefined } | { readonly label?: undefined; readonly 'aria-label': string })

export type NavigationMenuLinkProps = Pick<ItemProps, 'title' | 'description' | 'icon' | 'media' | 'badge' | 'trail'> & {
  readonly href: string
  readonly link?: ButtonLink
  readonly onClick?: MouseEventHandler<HTMLAnchorElement>
  readonly current?: boolean
}

type Shown = { readonly opener: HTMLElement; readonly anchor: PanelAnchor | HTMLElement; readonly way: PanelWay | null }

type Room = 'bar' | 'list'

type Place =
  | { readonly room: 'bar'; readonly hold: RefCallback<HTMLElement>; readonly enter: (opener: HTMLElement) => void; readonly arrive: RefCallback<HTMLElement> }
  | { readonly room: 'list'; readonly leave: () => void }

const PlaceContext = createContext<Place | null>(null)
const PanelLinkContext = createContext<ButtonLink | 'a' | null>(null)

// ── Items ─────────────────────────────────────────────────────────────────────

type BarPlace = Extract<Place, { room: 'bar' }>

function BarPanel({ bar, label, current, aside, footer, children }: PanelItem & { readonly bar: BarPlace; readonly label: ReactNode; readonly current: boolean }) {
  const id = useId()
  const { hold, enter, arrive } = bar
  return (
    <BaseMenu.Item value={id}>
      <BaseMenu.Trigger
        id={id}
        ref={current ? hold : undefined}
        onMouseEnter={(event) => event.preventBaseUIHandler()}
        onMouseMove={(event) => event.preventBaseUIHandler()}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowDown') return
          event.preventDefault()
          event.preventBaseUIHandler()
          enter(event.currentTarget)
        }}
        aria-current={current ? 'true' : undefined}
        data-recipe="row"
        data-variant="nav"
        data-slot="item"
        data-focus="inset"
      >
        <span data-slot="label">{label}</span>
        <span data-slot="icon">
          <ChevronDown />
        </span>
      </BaseMenu.Trigger>
      <BaseMenu.Content ref={arrive} data-slot="content">
        <div data-slot="groups">{children}</div>
        {aside != null && <div data-slot="aside">{aside}</div>}
        {footer != null && <div data-slot="footer">{footer}</div>}
      </BaseMenu.Content>
    </BaseMenu.Item>
  )
}

function BarLink({ bar, label, current, href, link, onClick }: Omit<LinkItem, 'children' | 'aside' | 'footer'> & { readonly bar: BarPlace; readonly label: ReactNode; readonly current: boolean }) {
  const Anchor = link ?? 'a'
  const { hold } = bar
  return (
    <BaseMenu.Item>
      <BaseMenu.Link
        render={<Anchor href={href} />}
        ref={current ? hold : undefined}
        active={current}
        onClick={(event: MouseEvent<HTMLAnchorElement>) => onClick?.(event)}
        data-recipe="row"
        data-variant="nav"
        data-slot="item"
        data-focus="inset"
      >
        <span data-slot="label">{label}</span>
      </BaseMenu.Link>
    </BaseMenu.Item>
  )
}

function ListLink({ label, current, href, link, onClick, leave }: Omit<LinkItem, 'children' | 'aside' | 'footer'> & { readonly label: ReactNode; readonly current: boolean; readonly leave: () => void }) {
  const Anchor = link ?? 'a'
  const look = { 'aria-current': current ? 'page' : undefined, 'data-recipe': 'row', 'data-slot': 'trigger', 'data-focus': 'inset' } as const
  return (
    <div data-recipe="accordion">
      <Anchor
        {...look}
        href={href}
        onClick={(event: MouseEvent<HTMLAnchorElement>) => {
          onClick?.(event)
          leave()
        }}
      >
        <span data-slot="label">{label}</span>
      </Anchor>
    </div>
  )
}

export function NavigationMenuItem({ label, current: isCurrent, ...item }: NavigationMenuItemProps) {
  const current = isCurrent ?? false
  const id = useId()
  const place = useHost(PlaceContext, HOST, 'NavigationMenuItem')
  if (place.room === 'bar') {
    return item.href === undefined ? <BarPanel {...item} bar={place} label={label} current={current} /> : <BarLink {...item} bar={place} label={label} current={current} />
  }
  if (item.href !== undefined) return <ListLink {...item} label={label} current={current} leave={place.leave} />
  return (
    <AccordionItem value={id} title={label}>
      <div data-recipe="navigation-menu" data-component="navigation-menu" data-slot="list">
        {item.children}
        {item.footer != null && <div data-slot="footer">{item.footer}</div>}
      </div>
    </AccordionItem>
  )
}

// ── Panel ─────────────────────────────────────────────────────────────────────

function PanelLink({ href, children, ...props }: ComponentProps<ButtonLink>) {
  const anchor = createElement(useHost(PanelLinkContext, 'NavigationMenuLink', 'PanelLink'), { href })
  return (
    <BaseMenu.Link {...props} closeOnClick render={anchor}>
      {children}
    </BaseMenu.Link>
  )
}

export function NavigationMenuGroup({ label, 'aria-label': name, children }: NavigationMenuGroupProps) {
  const id = useId()
  return (
    <div data-slot="group">
      {label != null && (
        <div id={id} data-recipe="row" data-variant="group-label" data-slot="heading">
          <span data-slot="label">{label}</span>
        </div>
      )}
      <ItemList {...(label == null ? { 'aria-label': name } : { 'aria-labelledby': id })}>{children}</ItemList>
    </div>
  )
}

export function NavigationMenuLink({ link, onClick, ...item }: NavigationMenuLinkProps) {
  const place = useHost(PlaceContext, HOST, 'NavigationMenuLink')
  const follow = (event: MouseEvent<HTMLAnchorElement>): void => {
    onClick?.(event)
    if (place.room === 'list') place.leave()
  }
  if (place.room === 'list') return <Item {...item} {...(link && { link })} onClick={follow} />
  return (
    <PanelLinkContext value={link ?? 'a'}>
      <Item {...item} link={PanelLink} onClick={follow} />
    </PanelLinkContext>
  )
}

// ── Menu ──────────────────────────────────────────────────────────────────────

type ListProps = Pick<NavigationMenuProps, 'menuLabel' | 'closeLabel' | 'actions' | 'children'> & { readonly label: string }

function MenuList({ label, menuLabel, closeLabel, actions, children }: ListProps) {
  const [open, setOpen] = useState(false)
  const [place] = useState<Place>(() => ({ room: 'list', leave: () => setOpen(false) }))
  return (
    <div data-slot="menu">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger variant="ghost" icon={<MenuIcon />} aria-label={menuLabel} />
        <SheetPopup>
          <SheetTitle>{menuLabel}</SheetTitle>
          <SheetBody aria-label={menuLabel}>
            <nav aria-label={label}>
              <PlaceContext value={place}>
                <Accordion level={LIST_LEVEL} size="xl">
                  {children}
                </Accordion>
              </PlaceContext>
            </nav>
          </SheetBody>
          {actions != null && <SheetActions data-size="xl">{actions}</SheetActions>}
          <SheetDismiss aria-label={closeLabel} />
        </SheetPopup>
      </Sheet>
    </div>
  )
}

export function NavigationMenu({ 'aria-label': label, menuLabel, closeLabel, panel: wantedPanel, actions, size, sliding, children, ref, ...props }: NavigationMenuProps) {
  const panel = wantedPanel ?? 'item'
  const [menu, setMenu] = useState<HTMLElement | null>(null)
  const [lane, setLane] = useState<HTMLElement | null>(null)
  const [end, setEnd] = useState<HTMLElement | null>(null)
  const [hanger, setHanger] = useState<HTMLElement | null>(null)
  const [popup, setPopup] = useState<HTMLElement | null>(null)
  const [current, hold] = useState<HTMLElement | null>(null)
  const [room, setRoom] = useState<Room>()
  const [shown, setShown] = useState<Shown | null>(null)
  const [flight] = useState(createPanelFlight)
  const [scope] = useState(createScopeAnchor)
  const entering = useRef(false)
  const opener = room === 'bar' ? (shown?.opener ?? null) : null
  const active = usePill({ axis: 'x', items: ITEM })
  const hover = usePill({ axis: 'x', items: ITEM, hover: true, focus: true })

  const show = (next: HTMLElement | null): void => {
    setShown((before) => {
      if (next === null || menu === null || lane === null) return null
      if (before?.opener === next) return before
      const openers = [...lane.querySelectorAll<HTMLElement>(OPENER)]
      return { opener: next, anchor: panel === 'wide' ? menu : anchorUnder(menu, next), way: wayBetween(openers, before?.opener ?? null, next) }
    })
  }

  const change: NonNullable<BaseMenu.Root.Props<string>['onValueChange']> = (next, details) => {
    const byMouse = details.event instanceof PointerEvent && details.event.pointerType === 'mouse'
    if (details.reason === 'trigger-hover' || (next === null && details.reason === 'trigger-press' && byMouse)) {
      details.cancel()
      return
    }
    show(next === null ? null : (menu?.ownerDocument.getElementById(next) ?? null))
  }

  const follow = (event: FocusEvent<HTMLElement>): void => {
    const item = event.target.closest<HTMLElement>(ITEM)
    if (!opener || !item || item === opener || !item.matches(':focus-visible')) return
    const along = event.relatedTarget instanceof Element && event.relatedTarget.closest(ITEM) !== null
    show(along && item.matches(OPENER) ? item : null)
  }

  const place: Place = {
    room: 'bar',
    hold,
    enter: (next) => {
      if (next === opener) popup?.querySelector<HTMLElement>(LINK)?.focus()
      else {
        entering.current = true
        show(next)
      }
    },
    arrive: (content) => {
      if (!content || !entering.current) return
      entering.current = false
      content.querySelector<HTMLElement>(LINK)?.focus({ preventScroll: true })
    },
  }

  useLayoutEffect(() => {
    const items = lane?.querySelector<HTMLElement>(ITEMS)
    if (!menu || !items) return
    return watchRoom(menu, end ? [items, end] : [items], (fits) => setRoom(fits ? 'bar' : 'list'))
  }, [menu, lane, end])

  useLayoutEffect(() => {
    if (!lane || !hanger || !popup) return
    return flight(hanger, popup, () => lane.querySelector(`${OPENER}[aria-expanded='true']`)?.id)
  }, [flight, lane, hanger, popup])

  useLayoutEffect(() => {
    if (!lane) return
    return watchBarPointer(lane, { items: ITEM, openers: OPENER, shown: opener, panel: () => popup, show })
  })

  useLayoutEffect(() => {
    active.select(current, null)
    hover.select(opener, current)
  }, [active, hover, current, opener])

  return (
    <BaseMenu.Root<string>
      {...props}
      ref={composeRefs<HTMLElement>(ref, setMenu, scope.register)}
      value={opener?.id ?? null}
      onValueChange={change}
      aria-label={label}
      data-component="navigation-menu"
      data-recipe="navigation-menu"
      data-slot="bar"
      data-room={room}
      data-size={size}
      data-sliding={sliding}
    >
      <div ref={composeRefs(setLane, active.container, hover.container)} onFocus={follow} data-slot="lane" data-orientation="horizontal">
        <Pill variant="hover" pill={hover.pill} />
        {current && <Pill variant="active" pill={active.pill} />}
        <BaseMenu.List data-slot="items">
          <PlaceContext value={place}>{children}</PlaceContext>
        </BaseMenu.List>
      </div>
      {actions != null && (
        <div ref={setEnd} data-slot="end">
          {actions}
        </div>
      )}
      {room !== 'bar' && (
        <MenuList label={label} menuLabel={menuLabel} closeLabel={closeLabel} actions={actions}>
          {children}
        </MenuList>
      )}
      <BaseMenu.Portal>
        <BaseMenu.Positioner
          ref={setHanger}
          anchor={shown?.anchor}
          align={panel === 'wide' ? 'center' : 'start'}
          collisionPadding={WINDOW_MARGIN}
          data-component="navigation-menu"
          data-recipe="navigation-menu"
          data-slot="hanger"
          data-panel={panel}
        >
          <BaseMenu.Popup
            ref={composeRefs<HTMLElement>(setPopup, scope.copyTo)}
            render={<div />}
            data-recipe="surface"
            data-level="overlay"
            data-variant="popover"
            data-surface=""
            data-inset="group"
            data-slot="panel"
            data-way={shown?.way ?? undefined}
          >
            <BaseMenu.Viewport data-slot="view" />
          </BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  )
}
