'use client'

import { Menu as BaseMenu } from '@base-ui/react/menu'
import ChevronRight from 'lucide-react/icons/chevron-right'
import { createContext, use, useState, type ReactElement, type ReactNode, type Ref, type RefObject } from 'react'
import { markCutEnds } from '../../behavior/cut-ends'
import { composeRefs } from '../../parts/compose-refs'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import { createMenuFlight, usePopupFlight, type PopupFlight } from '../../sliding/popup-flight'
import { createScopeAnchor, ScopeContext, type ScopeAnchor } from '../../parts/scope'
import { createSubmenuStore, useMenuPointer, useSubmenu, type SubmenuStore } from './submenu-pointer'
import { useHost } from '../../parts/slot'
import type { Tone } from '../../parts/tone'
import type { Unstyled } from '../../parts/unstyled'
import { Button, type ButtonProps } from '../button/button'
import { Mark, type MarkKind } from '../checkbox/checkbox'


type RowContent = {
  icon?: ReactNode
  trail?: ReactNode
  children?: ReactNode
}

export type MenuWidth = 'content' | 'trigger'

export type MenuSide = 'top' | 'right' | 'bottom' | 'left'

type MenuPopupProps = Unstyled<BaseMenu.Popup.Props>

type MenuPopupWidthProps = MenuPopupProps & { width?: MenuWidth }

export type MenuContentProps = MenuPopupWidthProps & { side?: MenuSide; anchor?: RefObject<Element | null>; positioner?: Ref<HTMLDivElement>; place?: 'context' | 'bar' }

type Submenus = {
  readonly open: SubmenuStore<HTMLElement>
  readonly flight: PopupFlight<HTMLElement>
}

const MENU_ITEM = '[role^="menuitem"]'
const ROW = "[data-recipe='row']"
const SubmenusContext = createContext<Submenus | null>(null)
const SubmenuTriggerContext = createContext<((trigger: HTMLElement | null) => void) | null>(null)

function createSubmenus(): Submenus {
  return { open: createSubmenuStore<HTMLElement>(), flight: createMenuFlight() }
}

export const LIST_POPUP = {
  'data-recipe': 'surface',
  'data-level': 'overlay',
  'data-material': 'solid',
  'data-surface': '',
  'data-inset': 'inset',
  'data-content': 'controls',
} as const

export const FillContext = createContext<true | null>(null)

function shadeEnds(popup: Element | null): (() => void) | undefined {
  return popup ? markCutEnds(popup, ROW) : undefined
}

export function useListPill(items: string, fill: true | null = null, hover = true, axis: 'x' | 'y' = 'y') {
  const { container, pill, select } = usePill({ axis, items, hover, follow: !hover, focus: true })
  return { container: composeRefs(container, shadeEnds), select, pill: <Pill variant="hover" fill={fill} pill={pill} /> }
}

export function ListRow({ mark, icon, trail, label }: Omit<RowContent, 'children'> & { mark?: MarkKind | undefined; label: ReactElement }) {
  return (
    <>
      {mark !== undefined && <Mark kind={mark} />}
      {icon != null && <span data-slot="icon">{icon}</span>}
      {label}
      {trail != null && <span data-slot="trail">{trail}</span>}
    </>
  )
}

function Row({ mark, icon, trail, children }: RowContent & { mark?: MarkKind }) {
  return <ListRow mark={mark} icon={icon} trail={trail} label={<span data-slot="label">{children}</span>} />
}

export function MenuPopup({ children, width, scope, place, ref, ...props }: MenuPopupWidthProps & { readonly scope: ScopeAnchor; readonly place?: 'context' | 'bar' }) {
  const [submenus] = useState(createSubmenus)
  const { container, select, pill } = useListPill(MENU_ITEM, use(FillContext), false)
  const watch = useMenuPointer(MENU_ITEM, submenus.open, select)

  return (
    <BaseMenu.Popup {...props} {...LIST_POPUP} ref={composeRefs(ref, scope.copyTo, container, watch)} data-width={width === 'trigger' ? width : undefined} data-variant={place}>
      {pill}
      <SubmenusContext value={submenus}>{children}</SubmenusContext>
    </BaseMenu.Popup>
  )
}

export function MenuScope({ children }: { readonly children: ReactNode }) {
  const [anchor] = useState(createScopeAnchor)
  return <ScopeContext value={anchor}>{children}</ScopeContext>
}

export function Menu({ modal, ...props }: BaseMenu.Root.Props) {
  return (
    <MenuScope>
      <BaseMenu.Root {...props} modal={modal ?? false} />
    </MenuScope>
  )
}

export function MenuGroup(props: Unstyled<BaseMenu.Group.Props>) {
  return <BaseMenu.Group {...props} />
}

export function MenuTrigger(props: ButtonProps) {
  const { register } = useHost(ScopeContext, 'Menu', 'MenuTrigger')
  return <BaseMenu.Trigger ref={register} render={<Button {...props} />} />
}

export function MenuContent({ side, anchor, positioner, ...props }: MenuContentProps) {
  const scope = useHost(ScopeContext, 'Menu', 'MenuContent')
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner align="start" side={side} anchor={anchor} ref={positioner}>
        <MenuPopup {...props} scope={scope} />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  )
}

export type MenuItemProps = Unstyled<BaseMenu.Item.Props, 'children'> & RowContent & { tone?: Tone }

export function MenuItem({ icon, trail, tone, children, ...props }: MenuItemProps) {
  return (
    <BaseMenu.Item {...props} data-recipe="row" data-tone={tone}>
      <Row icon={icon} trail={trail}>
        {children}
      </Row>
    </BaseMenu.Item>
  )
}

export type MenuCheckboxItemProps = Unstyled<BaseMenu.CheckboxItem.Props, 'children'> & Omit<RowContent, 'icon'>

export function MenuCheckboxItem({ trail, children, ...props }: MenuCheckboxItemProps) {
  return (
    <BaseMenu.CheckboxItem {...props} data-recipe="row">
      <Row mark="check" trail={trail}>
        {children}
      </Row>
    </BaseMenu.CheckboxItem>
  )
}

export function MenuRadioGroup(props: Unstyled<BaseMenu.RadioGroup.Props>) {
  return <BaseMenu.RadioGroup {...props} />
}

export type MenuRadioItemProps = Unstyled<BaseMenu.RadioItem.Props, 'children'> & Omit<RowContent, 'icon'>

export function MenuRadioItem({ trail, children, ...props }: MenuRadioItemProps) {
  return (
    <BaseMenu.RadioItem {...props} data-recipe="row">
      <Row mark="dot" trail={trail}>
        {children}
      </Row>
    </BaseMenu.RadioItem>
  )
}

export function MenuSeparator(props: Unstyled<BaseMenu.Separator.Props>) {
  return <BaseMenu.Separator {...props} data-recipe="row" data-variant="separator" />
}

export function MenuGroupLabel({ children, ...props }: Unstyled<BaseMenu.GroupLabel.Props>) {
  return (
    <BaseMenu.GroupLabel {...props} data-recipe="row" data-variant="group-label">
      <span data-slot="label">{children}</span>
    </BaseMenu.GroupLabel>
  )
}

export type MenuSubmenuProps = Omit<BaseMenu.SubmenuRoot.Props, 'open'>

export function MenuSubmenu({ onOpenChange, defaultOpen, ...props }: MenuSubmenuProps) {
  const [anchor] = useState(createScopeAnchor)
  const { open, change, setTrigger } = useSubmenu(useHost(SubmenusContext, 'MenuContent', 'MenuSubmenu').open, defaultOpen, onOpenChange)

  return (
    <ScopeContext value={anchor}>
      <SubmenuTriggerContext value={setTrigger}>
        <BaseMenu.SubmenuRoot {...props} open={open} onOpenChange={change} />
      </SubmenuTriggerContext>
    </ScopeContext>
  )
}

export type MenuSubmenuTriggerProps = Unstyled<BaseMenu.SubmenuTrigger.Props, 'children' | 'delay' | 'closeDelay' | 'openOnHover'> & Omit<RowContent, 'trail'>

export function MenuSubmenuTrigger({ icon, children, ref, onKeyDown, ...props }: MenuSubmenuTriggerProps) {
  const hold = useHost(SubmenuTriggerContext, 'MenuSubmenu', 'MenuSubmenuTrigger')
  const submenus = useHost(SubmenusContext, 'MenuContent', 'MenuSubmenuTrigger').open
  const { register } = useHost(ScopeContext, 'MenuSubmenu', 'MenuSubmenuTrigger')
  return (
    <BaseMenu.SubmenuTrigger
      {...props}
      ref={composeRefs(ref, hold, register)}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        const back = event.currentTarget.matches(':dir(rtl)') ? 'ArrowRight' : 'ArrowLeft'
        if (event.key !== back || event.currentTarget.getAttribute('aria-expanded') !== 'true') return
        event.preventDefault()
        event.stopPropagation()
        submenus.close(event.currentTarget)
      }}
      openOnHover={false}
      data-recipe="row"
    >
      <Row
        icon={icon}
        trail={
          <span data-slot="icon">
            <ChevronRight />
          </span>
        }
      >
        {children}
      </Row>
    </BaseMenu.SubmenuTrigger>
  )
}

export function MenuSubmenuContent({ ref, ...props }: MenuPopupProps) {
  const scope = useHost(ScopeContext, 'MenuSubmenu', 'MenuSubmenuContent')
  const { positioner, popup } = usePopupFlight(useHost(SubmenusContext, 'MenuContent', 'MenuSubmenuContent').flight)
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner ref={positioner}>
        <MenuPopup {...props} scope={scope} ref={composeRefs(ref, popup)} />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  )
}
