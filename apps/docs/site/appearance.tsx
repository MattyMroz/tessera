'use client'

import { Popover, PopoverPopup, PopoverTitle, PopoverTrigger } from '@mattymroz/tessera/popover'
import Palette from 'lucide-react/icons/palette'
import { ThemeChoices } from './theme-choices'

export function Appearance() {
  return (
    <Popover>
      <PopoverTrigger variant="ghost" icon={<Palette />}>
        Appearance
      </PopoverTrigger>
      <PopoverPopup>
        <PopoverTitle>Appearance</PopoverTitle>
        <div className="w-84 max-w-full">
          <ThemeChoices />
        </div>
      </PopoverPopup>
    </Popover>
  )
}
