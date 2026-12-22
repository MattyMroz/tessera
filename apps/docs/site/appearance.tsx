'use client'

import { Popover, PopoverPopup, PopoverTitle, PopoverTrigger } from '@mattymroz/tessera/popover'
import Palette from 'lucide-react/icons/palette'
import { ThemeChoices } from './theme-choices'

export function Appearance({ compact }: { readonly compact?: boolean }) {
  return (
    <div data-size="lg" data-density="compact">
      <Popover>
        {compact ? (
          <PopoverTrigger variant="ghost" aria-label="Appearance" icon={<Palette />} />
        ) : (
          <PopoverTrigger variant="ghost" icon={<Palette />}>
            Appearance
          </PopoverTrigger>
        )}
        <PopoverPopup>
          <PopoverTitle>Appearance</PopoverTitle>
          <div className="w-84 max-w-full">
            <ThemeChoices />
          </div>
        </PopoverPopup>
      </Popover>
    </div>
  )
}
