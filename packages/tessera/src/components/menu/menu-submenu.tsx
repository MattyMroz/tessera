'use client'

import { Menu as BaseMenu } from '@base-ui/react/menu'
import ChevronRight from 'lucide-react/icons/chevron-right'
import type { ReactNode } from 'react'
import { useSubmenu } from '../../behavior/submenu/use-submenu'
import { Row } from '../../blocks/row/row'
import { MenuPopup } from './menu-popup'

export type MenuSubmenuProps = {
  readonly title: ReactNode
  readonly icon?: ReactNode
  readonly disabled?: boolean | undefined
  readonly children: ReactNode
}

export function MenuSubmenu({ title, icon, disabled, children }: MenuSubmenuProps) {
  const { isOpen, attach, change, stepBack } = useSubmenu()
  return (
    <BaseMenu.SubmenuRoot open={isOpen} onOpenChange={(open, { reason }) => change(open, reason)}>
      <BaseMenu.SubmenuTrigger
        ref={attach}
        openOnHover={false}
        disabled={disabled}
        onKeyDown={stepBack}
        render={<Row icon={icon} iconEnd={<ChevronRight />} data-press="" />}
      >
        {title}
      </BaseMenu.SubmenuTrigger>
      <BaseMenu.Portal>
        <MenuPopup way="beside">{children}</MenuPopup>
      </BaseMenu.Portal>
    </BaseMenu.SubmenuRoot>
  )
}
