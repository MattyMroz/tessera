'use client'

import { Menu as BaseMenu } from '@base-ui/react/menu'
import type { ElementType, ReactNode } from 'react'
import { writeAriaHotkey, writeCaps } from '../../behavior/hotkey/caps'
import { useSystem } from '../../behavior/hotkey/hotkey'
import { useLinkTag } from '../../behavior/link-scope'
import { BARE, type NativeProps } from '../../blocks/cell/native'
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

export type MenuCheckItemProps = Parts & {
  readonly checked?: boolean | undefined
  readonly defaultChecked?: boolean | undefined
  readonly onCheckedChange?: ((checked: boolean) => void) | undefined
  readonly disabled?: boolean | undefined
}

export type MenuGroupProps = { readonly title: ReactNode; readonly children: ReactNode }

export type MenuRadioGroupProps = {
  readonly title?: ReactNode
  readonly value?: string | undefined
  readonly defaultValue?: string | undefined
  readonly onValueChange?: ((value: string) => void) | undefined
  readonly children: ReactNode
}

export type MenuRadioItemProps = Parts & { readonly value: string; readonly disabled?: boolean | undefined }

export function MenuItem({ icon, tone, description, shortcut, stay, onSelect, ...rest }: MenuItemProps) {
  const link = useLinkTag()
  const look = { icon, tone, description, shortcut }
  const answer = { closeOnClick: stay !== true, onClick: () => onSelect?.() }
  if (rest.href !== undefined) return <BaseMenu.LinkItem {...rest} {...BARE} {...answer} render={<MenuRow {...look} as={link} />} />
  return <BaseMenu.Item {...rest} {...BARE} {...answer} render={<MenuRow {...look} />} />
}

export function MenuCheckItem({ checked, defaultChecked, onCheckedChange, disabled, children, ...parts }: MenuCheckItemProps) {
  return (
    <BaseMenu.CheckboxItem
      checked={checked}
      defaultChecked={defaultChecked}
      disabled={disabled}
      onCheckedChange={(next) => onCheckedChange?.(next)}
      render={<MenuRow {...parts} icon={<BaseMenu.CheckboxItemIndicator render={<Mark look="check" />} />} />}
    >
      {children}
    </BaseMenu.CheckboxItem>
  )
}

export function MenuGroup({ title, children }: MenuGroupProps) {
  return (
    <BaseMenu.Group render={<RowGroup />}>
      <BaseMenu.GroupLabel render={<RowTitle />}>{title}</BaseMenu.GroupLabel>
      {children}
    </BaseMenu.Group>
  )
}

export function MenuRadioGroup({ title, value, defaultValue, onValueChange, children }: MenuRadioGroupProps) {
  const change = (next: unknown): void => {
    if (typeof next === 'string') onValueChange?.(next)
  }
  return (
    <BaseMenu.RadioGroup value={value} defaultValue={defaultValue} onValueChange={change} render={<RowGroup />}>
      {title !== undefined && <BaseMenu.GroupLabel render={<RowTitle />}>{title}</BaseMenu.GroupLabel>}
      {children}
    </BaseMenu.RadioGroup>
  )
}

export function MenuRadioItem({ value, disabled, children, ...parts }: MenuRadioItemProps) {
  return (
    <BaseMenu.RadioItem
      value={value}
      disabled={disabled}
      render={<MenuRow {...parts} icon={<BaseMenu.RadioItemIndicator render={<Mark look="check" />} />} />}
    >
      {children}
    </BaseMenu.RadioItem>
  )
}

export function MenuLine() {
  return <BaseMenu.Separator render={<Split />} />
}

function MenuRow({ shortcut, ...row }: RowProps<ElementType> & Pick<Parts, 'shortcut'>) {
  const system = useSystem()
  if (shortcut === undefined) return <Row {...row} data-press="" />
  return <Row {...row} data-press="" end={writeCaps(shortcut, system)} aria-keyshortcuts={writeAriaHotkey(shortcut, system)} />
}
