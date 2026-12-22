'use client'

import { Button } from '@mattymroz/tessera/button'
import { closePane, Leaves, LEAVES_LOOKS, openPane, panesOf } from '@mattymroz/tessera/leaves'
import { Menu, MenuCheckboxItem, MenuContent, MenuTrigger } from '@mattymroz/tessera/menu'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import ArrowLeft from 'lucide-react/icons/arrow-left'
import ChevronDown from 'lucide-react/icons/chevron-down'
import RotateCcw from 'lucide-react/icons/rotate-ccw'
import { LinkButton } from '../link-button'
import { IssueProvider } from './issue'
import { LAYOUT_NAMES, LAYOUTS } from './layouts'
import { LABELS, PANES } from './panes'
import { keep, useSaved } from './saved'

const LOOK_NAMES = { islands: 'Islands', joined: 'Joined', drawers: 'Drawers' } as const

function TopBar() {
  const { layout, look } = useSaved()
  const open = panesOf(layout)
  const chosen = LAYOUT_NAMES.find(({ value }) => LAYOUTS[value] === layout)
  return (
    <header
      data-recipe="surface"
      {...(look === 'joined' ? ({ 'data-variant': 'header' } as const) : ({ 'data-level': 'raised', 'data-surface': '', 'data-content': 'controls' } as const))}
      className={look === 'joined' ? 'flex flex-wrap items-center gap-group' : 'm-1.5 mb-0 flex flex-wrap items-center gap-group'}
    >
      <LinkButton href="/components/leaves" icon={<ArrowLeft />}>
        Leaves
      </LinkButton>
      <ToggleGroup aria-label="Look" value={look} onValueChange={(next) => keep({ look: LEAVES_LOOKS.find((known) => known === next) ?? look })}>
        {LEAVES_LOOKS.map((name) => (
          <ToggleGroupItem key={name} value={name}>
            {LOOK_NAMES[name]}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="ml-auto flex flex-wrap items-center gap-group">
        <ToggleGroup aria-label="Layout" value={chosen?.value ?? ''} onValueChange={(next) => keep({ layout: LAYOUT_NAMES.map(({ value }) => (value === next ? LAYOUTS[value] : undefined)).find((found) => found !== undefined) ?? layout })}>
          {LAYOUT_NAMES.map(({ value, label }) => (
            <ToggleGroupItem key={value} value={value}>
              {label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Menu>
          <MenuTrigger iconEnd={<ChevronDown />}>Panels</MenuTrigger>
          <MenuContent>
            {Object.entries(PANES).map(([id, { title }]) => (
              <MenuCheckboxItem key={id} checked={open.includes(id)} disabled={id === layout.main} onCheckedChange={(shown) => keep({ layout: shown ? openPane(layout, id) : closePane(layout, id) })}>
                {title}
              </MenuCheckboxItem>
            ))}
          </MenuContent>
        </Menu>
        <Button icon={<RotateCcw />} onClick={() => keep({ layout: LAYOUTS.design })}>
          Reset
        </Button>
      </div>
    </header>
  )
}

export function Workspace() {
  const { layout, look } = useSaved()
  return (
    <IssueProvider>
      <div data-recipe="surface" data-level="sunken" className="flex h-dvh flex-col">
        <TopBar />
        <main className="min-h-0 flex-1">
          <Leaves layout={layout} onLayoutChange={(next) => keep({ layout: next })} panes={PANES} look={look} labels={LABELS} />
        </main>
      </div>
    </IssueProvider>
  )
}
