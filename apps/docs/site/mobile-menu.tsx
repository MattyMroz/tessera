'use client'

import { Popover, PopoverPopup, PopoverTrigger } from '@mattymroz/tessera/popover'
import MenuIcon from 'lucide-react/icons/menu'
import { usePathname } from 'next/navigation'
import { Sidebar, type SidebarGroup } from './sidebar'

export function MobileMenu({ groups }: { readonly groups: readonly SidebarGroup[] }) {
  return (
    <Popover key={usePathname()}>
      <PopoverTrigger variant="ghost" aria-label="Pages" icon={<MenuIcon />} />
      <PopoverPopup aria-label="Pages">
        <div className="flex w-72 max-w-full">
          <Sidebar groups={groups} />
        </div>
      </PopoverPopup>
    </Popover>
  )
}
