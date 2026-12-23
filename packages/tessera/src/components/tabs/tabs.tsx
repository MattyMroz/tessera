'use client'

import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import { useControlled } from '../../behavior/controlled'
import { BARE, isFilled, type NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { ring } from '../../blocks/ring/ring'
import { JOINED, Surface } from '../../blocks/surface/surface'
import { wrapWords } from '../../blocks/text/words'
import { TabStrip, type Closing, type Tab, type TABS_VARIANTS } from './tab-strip'
import { useHeirOfClosed, useStrip } from './tabs-drive'

export { TABS_VARIANTS, type Tab } from './tab-strip'

type TabsOwn = Closing & {
  readonly label: string
  readonly tabs: readonly Tab[]
  readonly variant?: (typeof TABS_VARIANTS)[number] | undefined
  readonly value?: string | undefined
  readonly defaultValue?: string | undefined
  readonly onValueChange?: ((id: string) => void) | undefined
  readonly unsavedLabel?: string | undefined
}

export type TabsProps = NativeProps<'div', TabsOwn>

type SheetProps = { readonly tab: Tab; readonly variant: (typeof TABS_VARIANTS)[number] }

export function Tabs({ label, tabs, variant, value, defaultValue, onValueChange, unsavedLabel, onClose, closeLabel, ...rest }: TabsProps) {
  const look = variant ?? 'folder'
  const usable = tabs.filter(({ disabled }) => disabled !== true).map(({ id }) => id)
  const [chosen, choose] = useControlled(value, defaultValue ?? usable[0], (id) => id !== undefined && onValueChange?.(id))
  const strip = useStrip(chosen)
  useHeirOfClosed({ ids: tabs.map(({ id }) => id), usable, chosen, choose })
  const open = tabs.find(({ id }) => id === chosen)
  const closing = onClose ? { onClose, closeLabel } : {}
  return (
    <BaseTabs.Root {...rest} {...BARE} value={chosen ?? null} onValueChange={choose} render={look === 'folder' ? <div {...JOINED} /> : <Group axis="column" />}>
      <TabStrip {...closing} ref={strip} label={label} tabs={tabs} chosen={chosen} choose={choose} variant={look} unsavedLabel={unsavedLabel} />
      {open && (look === 'folder' || isFilled(open.content)) && <Sheet key={open.id} tab={open} variant={look} />}
    </BaseTabs.Root>
  )
}

function Sheet({ tab, variant }: SheetProps) {
  const sheet = variant === 'folder' ? <Surface {...ring('inside')} level="card" joined="top" /> : <Group {...ring('around')} axis="column" gap="pad" />
  return (
    <BaseTabs.Panel value={tab.id} render={sheet}>
      {variant === 'folder' ? tab.content : wrapWords(tab.content)}
    </BaseTabs.Panel>
  )
}
