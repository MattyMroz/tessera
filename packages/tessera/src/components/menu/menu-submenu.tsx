'use client'

import { Menu as BaseMenu } from '@base-ui/react/menu'
import ChevronRight from 'lucide-react/icons/chevron-right'
import type { ReactNode } from 'react'
import { useSubmenu } from '../../behavior/submenu/use-submenu'
import { PRESSED, SIDEWAYS } from '../../blocks/cell/cell'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Row } from '../../blocks/row/row'
import { MenuPopup } from './menu-popup'

type MenuSubmenuOwn = {
  readonly title: ReactNode
  readonly description?: ReactNode
  readonly icon?: ReactNode
  readonly disabled?: boolean | undefined
  readonly children: ReactNode
}

export type MenuSubmenuProps = NativeProps<'div', MenuSubmenuOwn>

export function MenuSubmenu({ title, description, icon, children, ...rest }: MenuSubmenuProps) {
  const { isOpen, attach, change, stepBack } = useSubmenu()
  const row = <Row ref={attach} icon={icon} description={description} iconEnd={<ChevronRight {...SIDEWAYS} />} onKeyDown={stepBack} {...PRESSED} />
  return (
    <BaseMenu.SubmenuRoot open={isOpen} onOpenChange={(open, { reason }) => change(open, reason)}>
      <BaseMenu.SubmenuTrigger {...rest} {...BARE} openOnHover={false} render={row}>
        {title}
      </BaseMenu.SubmenuTrigger>
      <BaseMenu.Portal>
        <MenuPopup way="beside">{children}</MenuPopup>
      </BaseMenu.Portal>
    </BaseMenu.SubmenuRoot>
  )
}
