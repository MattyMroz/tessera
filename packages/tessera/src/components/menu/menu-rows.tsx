'use client'

import { Menu as BaseMenu } from '@base-ui/react/menu'
import type { ElementType, ReactNode } from 'react'
import { writeAriaHotkey, writeCaps } from '../../behavior/hotkey/caps'
import { useSystem } from '../../behavior/hotkey/hotkey'
import { useLinkTag } from '../../behavior/link-scope'
import { PRESSED } from '../../blocks/cell/cell'
import { BARE, isFilled, type NativeProps } from '../../blocks/cell/native'
import { Mark } from '../../blocks/mark/mark'
import { Row, RowGroup, RowTitle, type RowProps } from '../../blocks/row/row'
import { Split } from '../../blocks/split/split'

type Parts = {
  readonly children: ReactNode
  readonly description?: ReactNode
  readonly shortcut?: string | undefined
}

type MenuItemOwn = Parts & {
  readonly icon?: ReactNode
  readonly tone?: 'danger' | undefined
  readonly stay?: boolean | undefined
  readonly onClick?: undefined
}

type ActionProps = NativeProps<'div', MenuItemOwn & { readonly href?: undefined; readonly disabled?: boolean | undefined; readonly onSelect: () => void }>

type LinkProps = NativeProps<'a', MenuItemOwn & { readonly href: string; readonly disabled?: undefined; readonly onSelect?: (() => void) | undefined }>

export type MenuItemProps = ActionProps | LinkProps

type MenuCheckItemOwn = Parts & {
  readonly checked: boolean
  readonly onCheckedChange?: ((checked: boolean) => void) | undefined
  readonly disabled?: boolean | undefined
}

export type MenuCheckItemProps = NativeProps<'div', MenuCheckItemOwn>

export type MenuGroupProps = NativeProps<'div', { readonly title: ReactNode; readonly children: ReactNode }>

type MenuRadioGroupOwn<Value extends string> = {
  readonly title?: ReactNode
  readonly value: Value | null
  readonly onValueChange?: ((value: Value) => void) | undefined
  readonly children: ReactNode
}

export type MenuRadioGroupProps<Value extends string = string> = NativeProps<'div', MenuRadioGroupOwn<Value>>

export type MenuRadioItemProps = NativeProps<'div', Parts & { readonly value: string; readonly disabled?: boolean | undefined }>

export type MenuLineProps = NativeProps<'div', { readonly children?: undefined }>

export function MenuItem({ icon, tone, description, shortcut, stay, onSelect, ...rest }: MenuItemProps) {
  const link = useLinkTag()
  const look = { icon, tone, description, shortcut }
  const answer = { closeOnClick: stay !== true, onClick: () => onSelect?.() }
  if (rest.href !== undefined) return <BaseMenu.LinkItem {...rest} {...BARE} {...answer} render={<MenuRow {...look} as={link} />} />
  return <BaseMenu.Item {...rest} {...BARE} {...answer} render={<MenuRow {...look} />} />
}

export function MenuCheckItem({ description, shortcut, onCheckedChange, ...rest }: MenuCheckItemProps) {
  const icon = <BaseMenu.CheckboxItemIndicator render={<Mark look="check" />} />
  return (
    <BaseMenu.CheckboxItem
      {...rest}
      {...BARE}
      onCheckedChange={(next) => onCheckedChange?.(next)}
      render={<MenuRow icon={icon} description={description} shortcut={shortcut} />}
    />
  )
}

export function MenuGroup({ title, children, ...rest }: MenuGroupProps) {
  return (
    <BaseMenu.Group {...rest} {...BARE} render={<RowGroup />}>
      <BaseMenu.GroupLabel render={<RowTitle />}>{title}</BaseMenu.GroupLabel>
      {children}
    </BaseMenu.Group>
  )
}

export function MenuRadioGroup<Value extends string = string>(props: MenuRadioGroupProps<Value>) {
  const { title, onValueChange, children, ...rest } = props
  return (
    <BaseMenu.RadioGroup<Value | null> {...rest} {...BARE} onValueChange={(next) => next !== null && onValueChange?.(next)} render={<RowGroup />}>
      {isFilled(title) && <BaseMenu.GroupLabel render={<RowTitle />}>{title}</BaseMenu.GroupLabel>}
      {children}
    </BaseMenu.RadioGroup>
  )
}

export function MenuRadioItem({ description, shortcut, ...rest }: MenuRadioItemProps) {
  const icon = <BaseMenu.RadioItemIndicator render={<Mark look="check" />} />
  return <BaseMenu.RadioItem {...rest} {...BARE} render={<MenuRow icon={icon} description={description} shortcut={shortcut} />} />
}

export function MenuLine(props: MenuLineProps) {
  return <BaseMenu.Separator {...props} {...BARE} render={<Split />} />
}

function MenuRow({ shortcut, ...row }: RowProps<ElementType> & Pick<Parts, 'shortcut'>) {
  const system = useSystem()
  if (shortcut === undefined) return <Row {...row} {...PRESSED} />
  return <Row {...row} {...PRESSED} end={writeCaps(shortcut, system)} aria-keyshortcuts={writeAriaHotkey(shortcut, system)} />
}
