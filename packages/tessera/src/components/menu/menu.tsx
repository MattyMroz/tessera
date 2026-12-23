'use client'

import { Menu as BaseMenu } from '@base-ui/react/menu'
import type { ReactElement, ReactNode } from 'react'
import { useOff } from '../../behavior/off-scope'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { MenuPopup } from './menu-popup'

type MenuOwn = {
  readonly trigger: ReactElement
  readonly open?: boolean | undefined
  readonly defaultOpen?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
  readonly type?: undefined
  readonly children: ReactNode
}

export type MenuProps = NativeProps<'button', MenuOwn>

export { MenuCheckItem, MenuGroup, MenuItem, MenuLine, MenuRadioGroup, MenuRadioItem } from './menu-rows'
export type { MenuCheckItemProps, MenuGroupProps, MenuItemProps, MenuLineProps, MenuRadioGroupProps, MenuRadioItemProps } from './menu-rows'
export { MenuSubmenu, type MenuSubmenuProps } from './menu-submenu'

export function Menu({ trigger, open, defaultOpen, onOpenChange, disabled, children, ...rest }: MenuProps) {
  return (
    <BaseMenu.Root modal={false} open={open} defaultOpen={defaultOpen} onOpenChange={(next) => onOpenChange?.(next)}>
      <BaseMenu.Trigger {...rest} {...BARE} disabled={useOff(disabled)} render={trigger} />
      <BaseMenu.Portal>
        <MenuPopup way="below">{children}</MenuPopup>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  )
}
