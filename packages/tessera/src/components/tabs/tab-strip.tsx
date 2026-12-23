'use client'

import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import X from 'lucide-react/icons/x'
import type { KeyboardEvent, MouseEvent, ReactNode, Ref } from 'react'
import { Box } from '../../blocks/box/box'
import { flag } from '../../blocks/cell/native'
import { Mark } from '../../blocks/mark/mark'
import { Pill } from '../../blocks/pill/pill'
import { ring } from '../../blocks/ring/ring'
import { TILE_MAIN, Track } from '../../blocks/track/track'
import { Button } from '../button/button'

export const TABS_VARIANTS = ['folder', 'track'] as const

export type Tab = {
  readonly id: string
  readonly title: string
  readonly icon?: ReactNode
  readonly end?: ReactNode
  readonly unsaved?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly content?: ReactNode
}

export type Closing =
  | { readonly onClose: (id: string) => void; readonly closeLabel: (tab: Tab) => string }
  | { readonly onClose?: undefined; readonly closeLabel?: undefined }

type TabStripProps = Closing & {
  readonly label: string
  readonly tabs: readonly Tab[]
  readonly chosen: string | undefined
  readonly variant: (typeof TABS_VARIANTS)[number]
  readonly unsavedLabel: string | undefined
  readonly ref: Ref<HTMLDivElement>
}

type TileProps = { readonly tab: Tab; readonly unsavedLabel: string | undefined }

type ClosableTileProps = TileProps & Extract<Closing, { readonly closeLabel: unknown }> & { readonly isChosen: boolean }

const MIDDLE_BUTTON = 1
const CLOSE_KEY = 'Delete'

export function TabStrip({ label, tabs, chosen, variant, unsavedLabel, onClose, closeLabel, ref }: TabStripProps) {
  const isFolder = variant === 'folder'
  return (
    <BaseTabs.List
      ref={ref}
      activateOnFocus
      aria-label={label}
      render={<Track look={isFolder ? 'folder' : 'well'} share={isFolder ? 'content' : 'equal'} />}
    >
      <Pill look="hover" />
      <Pill look={isFolder ? 'folder' : 'raised'} />
      {tabs.map((tab) =>
        onClose && !tab.disabled ? (
          <ClosableTile key={tab.id} tab={tab} unsavedLabel={unsavedLabel} isChosen={tab.id === chosen} onClose={onClose} closeLabel={closeLabel} />
        ) : (
          <Tile key={tab.id} tab={tab} unsavedLabel={unsavedLabel} />
        ),
      )}
    </BaseTabs.List>
  )
}

function Tile({ tab, unsavedLabel }: TileProps) {
  const { id, title, icon, end, unsaved, disabled } = tab
  const box = <Box as="button" {...ring('inside')} look="ghost" icon={icon} end={end} iconEnd={unsaved && <Mark look="dot" height="dot" />} data-press="" />
  return (
    <BaseTabs.Tab value={id} disabled={disabled} aria-label={nameUnsaved(tab, unsavedLabel)} render={box}>
      {title}
    </BaseTabs.Tab>
  )
}

function ClosableTile({ tab, unsavedLabel, isChosen, onClose, closeLabel }: ClosableTileProps) {
  const { id, title, icon, end, unsaved } = tab
  const closeWithMiddle = ({ button }: MouseEvent): void => (button === MIDDLE_BUTTON ? onClose(id) : undefined)
  const closeWithKey = ({ key }: KeyboardEvent): void => (key === CLOSE_KEY ? onClose(id) : undefined)
  const cross = (
    <Button
      variant="ghost"
      icon={<X />}
      label={closeLabel(tab)}
      tabIndex={-1}
      aria-hidden="true"
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => onClose(id)}
    />
  )
  return (
    <Box
      look="ghost"
      icon={icon}
      end={end}
      cellsEnd={
        <>
          {unsaved && <Mark look="dot" height="dot" />}
          {cross}
        </>
      }
      data-press=""
      data-chosen={flag(isChosen)}
      onMouseDown={(event) => event.button === MIDDLE_BUTTON && event.preventDefault()}
      onAuxClick={closeWithMiddle}
    >
      <BaseTabs.Tab
        {...TILE_MAIN}
        value={id}
        aria-label={nameUnsaved(tab, unsavedLabel)}
        aria-description={closeLabel(tab)}
        aria-keyshortcuts={CLOSE_KEY}
        onKeyDown={closeWithKey}
      >
        {title}
      </BaseTabs.Tab>
    </Box>
  )
}

function nameUnsaved({ title, unsaved }: Tab, unsavedLabel: string | undefined): string | undefined {
  return unsaved && unsavedLabel !== undefined ? `${title} ${unsavedLabel}` : undefined
}
