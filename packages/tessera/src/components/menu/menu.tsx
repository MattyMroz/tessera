'use client'

import { Menu as BaseMenu } from '@base-ui/react/menu'
import type { ReactElement, ReactNode } from 'react'
import { MenuPopup } from './menu-popup'

export type MenuProps = {
  readonly trigger: ReactElement
  readonly open?: boolean | undefined
  readonly defaultOpen?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
  readonly children: ReactNode
}

export { MenuCheckItem, MenuGroup, MenuItem, MenuLine, MenuRadioGroup, MenuRadioItem } from './menu-rows'
export type { MenuCheckItemProps, MenuGroupProps, MenuItemProps, MenuRadioGroupProps, MenuRadioItemProps } from './menu-rows'
export { MenuSubmenu, type MenuSubmenuProps } from './menu-submenu'

export function Menu({ trigger, open, defaultOpen, onOpenChange, children }: MenuProps) {
  return (
    <BaseMenu.Root modal={false} open={open} defaultOpen={defaultOpen} onOpenChange={(next) => onOpenChange?.(next)}>
      <BaseMenu.Trigger render={trigger} />
      <BaseMenu.Portal>
        <MenuPopup way="below">{children}</MenuPopup>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  )
}
