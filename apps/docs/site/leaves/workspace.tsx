'use client'

import { Button } from '@mattymroz/tessera/button'
import { closePane, Leaves, LEAVES_LOOKS, openPane, panesOf } from '@mattymroz/tessera/leaves'
import { Menu, MenuCheckboxItem, MenuContent, MenuTrigger } from '@mattymroz/tessera/menu'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import ArrowLeft from 'lucide-react/icons/arrow-left'
import BookmarkPlus from 'lucide-react/icons/bookmark-plus'
import ChevronDown from 'lucide-react/icons/chevron-down'
import RotateCcw from 'lucide-react/icons/rotate-ccw'
import { LinkButton } from '../link-button'
import { IssueProvider, useIssue } from './issue'
import { LABELS } from './labels'
import { isSame, READY, START, type ReadyLayout } from './layouts'
import { PANES, PANES_WITH_A_CHANGE } from './panes'
import { keep, useSaved } from './saved'

const LOOK_NAMES = { islands: 'Islands', joined: 'Joined', drawers: 'Drawers' } as const

function TopBar() {
  const { layout, look, mine } = useSaved()
  const open = panesOf(layout)
  const own: readonly ReadyLayout[] = mine ? [{ name: 'mine', title: 'Mine', layout: mine }] : []
  const choices = [...own, ...READY]
  return (
    <header data-recipe="surface" data-variant="header" className="flex flex-wrap items-center gap-group p-1.5">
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
        <ToggleGroup aria-label="Layout" value={choices.find((choice) => isSame(choice.layout, layout))?.name ?? ''} onValueChange={(next) => keep({ layout: choices.find(({ name }) => name === next)?.layout ?? layout })}>
          {READY.map(({ name, title }) => (
            <ToggleGroupItem key={name} value={name}>
              {title}
            </ToggleGroupItem>
          ))}
          <ToggleGroupItem value="mine" disabled={!mine}>
            Mine
          </ToggleGroupItem>
        </ToggleGroup>
        <Button icon={<BookmarkPlus />} onClick={() => keep({ mine: layout })}>
          Save as mine
        </Button>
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
        <Button icon={<RotateCcw />} onClick={() => keep({ layout: START })}>
          Reset
        </Button>
      </div>
    </header>
  )
}

function Desk() {
  const { layout, look } = useSaved()
  const { noted } = useIssue()
  return <Leaves layout={layout} onLayoutChange={(next) => keep({ layout: next })} panes={noted ? PANES : PANES_WITH_A_CHANGE} look={look} labels={LABELS} />
}

export function Workspace() {
  return (
    <IssueProvider>
      <div className="flex h-dvh flex-col">
        <TopBar />
        <main className="min-h-0 flex-1">
          <Desk />
        </main>
      </div>
    </IssueProvider>
  )
}
