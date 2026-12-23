'use client'

import { Menu as BaseMenu } from '@base-ui/react/menu'
import type { ReactNode } from 'react'
import { writeAriaHotkey, writeCaps } from '../../behavior/hotkey/caps'
import { useSystem } from '../../behavior/hotkey/hotkey'
import { Mark } from '../../blocks/mark/mark'
import { Row, RowGroup, RowTitle, type RowProps } from '../../blocks/row/row'
import { Split } from '../../blocks/split/split'

type Parts = {
  readonly children: ReactNode
  readonly description?: ReactNode
  readonly shortcut?: string | undefined
  readonly disabled?: boolean | undefined
}

export type MenuItemProps = Parts & {
  readonly icon?: ReactNode
  readonly tone?: 'danger' | undefined
  readonly onSelect: () => void
}

export type MenuCheckItemProps = Parts & {
  readonly checked?: boolean | undefined
  readonly defaultChecked?: boolean | undefined
  readonly onCheckedChange?: ((checked: boolean) => void) | undefined
}

export type MenuGroupProps = { readonly title: ReactNode; readonly children: ReactNode }

export type MenuRadioGroupProps = {
  readonly title?: ReactNode
  readonly value?: string | undefined
  readonly defaultValue?: string | undefined
  readonly onValueChange?: ((value: string) => void) | undefined
  readonly children: ReactNode
}

export type MenuRadioItemProps = Parts & { readonly value: string }

export function MenuItem({ icon, tone, disabled, onSelect, children, ...parts }: MenuItemProps) {
  return (
    <BaseMenu.Item disabled={disabled} onClick={onSelect} render={<MenuRow {...parts} icon={icon} tone={tone} />}>
      {children}
    </BaseMenu.Item>
  )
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

function MenuRow({ shortcut, ...row }: RowProps & Pick<Parts, 'shortcut'>) {
  const system = useSystem()
  if (shortcut === undefined) return <Row {...row} data-press="" />
  return <Row {...row} data-press="" end={writeCaps(shortcut, system)} aria-keyshortcuts={writeAriaHotkey(shortcut, system)} />
}
