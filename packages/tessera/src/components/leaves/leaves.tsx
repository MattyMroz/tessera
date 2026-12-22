'use client'

import ArrowDown from 'lucide-react/icons/arrow-down'
import ArrowLeft from 'lucide-react/icons/arrow-left'
import ArrowLeftRight from 'lucide-react/icons/arrow-left-right'
import ArrowRight from 'lucide-react/icons/arrow-right'
import ArrowUp from 'lucide-react/icons/arrow-up'
import Ellipsis from 'lucide-react/icons/ellipsis'
import PanelTop from 'lucide-react/icons/panel-top'
import Plus from 'lucide-react/icons/plus'
import X from 'lucide-react/icons/x'
import { memo, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type ComponentProps, type ReactNode } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import type { Unstyled } from '../../parts/unstyled'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import type { Size } from '../../sliding/targets'
import { Button } from '../button/button'
import { ContextMenu, ContextMenuArea, ContextMenuContent } from '../context-menu/context-menu'
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuSubmenu, MenuSubmenuContent, MenuSubmenuTrigger, MenuTrigger } from '../menu/menu'
import { Tab, Tabs, TabsList } from '../tabs/tabs'
import { Tooltip, TooltipBar } from '../tooltip/tooltip'
import { edgesOf, LEAST_PANE } from './leaves-arrange'
import { createLeaves, type LeavesControl } from './leaves-drive'
import { towards } from './leaves-drop'
import { barOf, closePane, completed, dropPane, isBare, leafOf, leavesOf, openPane, type DropTarget, type LeafNode, type LeavesAxis, type LeavesLayout, type LeavesSide } from './leaves-layout'

export { closePane, dropPane, openPane, panesOf, repairLayout } from './leaves-layout'
export type { DropTarget, LayoutNode, LeafBar, LeafNode, LeavesAxis, LeavesLayout, LeavesSide, PaneHome, SplitNode } from './leaves-layout'

// ── Types ─────────────────────────────────────────────────────────────────────

export const LEAVES_LOOKS = ['islands', 'joined', 'drawers'] as const

export type LeavesLook = (typeof LEAVES_LOOKS)[number]

export type LeavesPane = {
  readonly title: string
  readonly icon: ReactNode
  readonly min?: Size
  readonly closable?: boolean
  readonly dirty?: boolean
  readonly children: ReactNode
}

export type LeavesPanes = Readonly<Record<string, LeavesPane>>

export type LeavesPlace =
  | { readonly kind: 'into'; readonly near: string }
  | { readonly kind: 'swap'; readonly near: string }
  | { readonly kind: 'beside'; readonly near: string; readonly side: LeavesSide }
  | { readonly kind: 'edge'; readonly side: LeavesSide }

export type LeavesLabels = {
  readonly tabs: string
  readonly menu: string
  readonly moveLeft: string
  readonly moveRight: string
  readonly moveUp: string
  readonly moveDown: string
  readonly join: string
  readonly swap: string
  readonly open: string
  readonly close: string
  readonly asTab: string
  readonly asSwap: string
  readonly dirty: (title: string) => string
  readonly moved: (title: string, place: LeavesPlace) => string
  readonly opened: (title: string) => string
  readonly closed: (title: string) => string
}

export type LeavesProps = Unstyled<ComponentProps<'div'>, 'children'> & {
  readonly layout: LeavesLayout
  readonly onLayoutChange: (layout: LeavesLayout) => void
  readonly panes: LeavesPanes
  readonly look?: LeavesLook
  readonly labels: LeavesLabels
}

type Desk = {
  readonly main: string
  readonly panes: LeavesPanes
  readonly labels: LeavesLabels
  readonly control: LeavesControl
  readonly uid: string
}

type LeafProps = { readonly desk: Desk; readonly leaf: LeafNode; readonly folded: LeavesAxis | undefined; readonly floating: boolean }

const SPOT = "[data-slot='spot']"
const WAY = "[data-slot='way']"
const MOVES = [
  { side: 'left', label: 'moveLeft', icon: <ArrowLeft /> },
  { side: 'right', label: 'moveRight', icon: <ArrowRight /> },
  { side: 'top', label: 'moveUp', icon: <ArrowUp /> },
  { side: 'bottom', label: 'moveDown', icon: <ArrowDown /> },
] as const

// ── Desk ──────────────────────────────────────────────────────────────────────

function paneOf(panes: LeavesPanes, id: string): LeavesPane {
  const pane = panes[id]
  if (!pane) throw new Error(`Tessera: the layout of <Leaves> holds the pane "${id}", which is not in its panes.`)
  return pane
}

function idOf(uid: string, panes: LeavesPanes, pane: string): string {
  return `${uid}${Object.keys(panes).indexOf(pane)}`
}

function nameOf({ title, dirty }: LeavesPane, labels: LeavesLabels): string {
  return dirty ? labels.dirty(title) : title
}

function placeOf({ panes, control }: Desk, target: DropTarget): LeavesPlace {
  if (target.kind === 'edge') return target
  const near = leavesOf(control.layout().root).find(({ id }) => id === target.leaf)
  const title = near ? paneOf(panes, near.active).title : ''
  return target.kind === 'beside' ? { kind: target.kind, near: title, side: target.side } : { kind: target.kind, near: title }
}

function movePane(desk: Desk, pane: string, target: DropTarget): void {
  const { panes, labels, control } = desk
  control.change(dropPane(control.layout(), pane, target), labels.moved(paneOf(panes, pane).title, placeOf(desk, target)), pane)
}

function showPane({ panes, labels, control }: Desk, pane: string): void {
  control.change(openPane(control.layout(), pane), labels.opened(paneOf(panes, pane).title), pane)
}

function shutPane({ panes, labels, control }: Desk, pane: string): void {
  const layout = control.layout()
  const next = closePane(layout, pane)
  const near = leavesOf(next.root).find(({ id }) => id === leafOf(layout, pane)?.id)
  control.change(next, labels.closed(paneOf(panes, pane).title), near?.active ?? layout.main)
}

// ── Menus ─────────────────────────────────────────────────────────────────────

function PaneMoves({ desk, pane }: { readonly desk: Desk; readonly pane: string }) {
  const { main, panes, labels, control } = desk
  const layout = useSyncExternalStore(control.subscribe, control.layout, control.layout)
  const own = leafOf(layout, pane)
  const others = leavesOf(layout.root).filter((leaf) => leaf !== own)
  const hosts = own && !isBare(own) ? others.filter((leaf) => !isBare(leaf)) : []
  const shut = Object.entries(panes).filter(([id]) => !leafOf(layout, id))
  const list = (leaves: readonly LeafNode[], targetOf: (leaf: LeafNode) => DropTarget) =>
    leaves.map((leaf) => {
      const { title, icon } = paneOf(panes, leaf.active)
      return (
        <MenuItem key={leaf.id} icon={icon} onClick={() => movePane(desk, pane, targetOf(leaf))}>
          {title}
        </MenuItem>
      )
    })
  return (
    <>
      {MOVES.map(({ side, label, icon }) => {
        const target = towards(layout, pane, side)
        return (
          <MenuItem key={side} icon={icon} disabled={!target} onClick={() => target && movePane(desk, pane, target)}>
            {labels[label]}
          </MenuItem>
        )
      })}
      {(others.length > 0 || shut.length > 0) && <MenuSeparator />}
      {hosts.length > 0 && (
        <MenuSubmenu>
          <MenuSubmenuTrigger icon={<PanelTop />}>{labels.join}</MenuSubmenuTrigger>
          <MenuSubmenuContent>{list(hosts, (leaf) => ({ kind: 'into', leaf: leaf.id, index: leaf.panes.length }))}</MenuSubmenuContent>
        </MenuSubmenu>
      )}
      {others.length > 0 && (
        <MenuSubmenu>
          <MenuSubmenuTrigger icon={<ArrowLeftRight />}>{labels.swap}</MenuSubmenuTrigger>
          <MenuSubmenuContent>{list(others, (leaf) => ({ kind: 'swap', leaf: leaf.id }))}</MenuSubmenuContent>
        </MenuSubmenu>
      )}
      {shut.length > 0 && (
        <MenuSubmenu>
          <MenuSubmenuTrigger icon={<Plus />}>{labels.open}</MenuSubmenuTrigger>
          <MenuSubmenuContent>
            {shut.map(([id, { title, icon }]) => (
              <MenuItem key={id} icon={icon} onClick={() => showPane(desk, id)}>
                {title}
              </MenuItem>
            ))}
          </MenuSubmenuContent>
        </MenuSubmenu>
      )}
      {pane !== main && paneOf(panes, pane).closable && (
        <>
          <MenuSeparator />
          <MenuItem icon={<X />} onClick={() => shutPane(desk, pane)}>
            {labels.close}
          </MenuItem>
        </>
      )}
    </>
  )
}

// ── Leaves ────────────────────────────────────────────────────────────────────

function PaneIcon({ pane: { icon, dirty } }: { readonly pane: LeavesPane }) {
  return (
    <>
      {icon}
      {dirty && <span data-slot="unsaved" />}
    </>
  )
}

function BareBar({ desk: { panes, labels, control }, leaf: { active } }: { readonly desk: Desk; readonly leaf: LeafNode }) {
  return (
    <div data-slot="bar">
      <Button size="xs" aria-label={nameOf(paneOf(panes, active), labels)} aria-haspopup="menu" data-slot="tab" data-tab={active} data-active="" onClick={(event) => control.openMenu(event.currentTarget)} />
    </div>
  )
}

function LeafBar({ desk, leaf }: { readonly desk: Desk; readonly leaf: LeafNode }) {
  const { panes, labels, control, uid } = desk
  const { active } = leaf
  return (
    <div data-slot="bar">
      <div data-slot="tabs">
        <Tabs variant="track" value={active} onValueChange={(next) => control.change(openPane(control.layout(), next))}>
          <TabsList aria-label={labels.tabs}>
            {leaf.panes.map((id) => {
              const pane = paneOf(panes, id)
              return (
                <Tab key={id} value={id} icon={<PaneIcon pane={pane} />} aria-label={nameOf(pane, labels)} aria-controls={idOf(uid, panes, id)} data-slot="tab" data-tab={id}>
                  {pane.title}
                </Tab>
              )
            })}
          </TabsList>
        </Tabs>
      </div>
      <span data-slot="grip" aria-hidden="true" />
      <Menu>
        <MenuTrigger icon={<Ellipsis />} aria-label={labels.menu} />
        <MenuContent finalFocus={control.finalFocus}>
          <PaneMoves desk={desk} pane={active} />
        </MenuContent>
      </Menu>
    </div>
  )
}

function Rail({ desk, leaf, folded, floating }: LeafProps & { readonly folded: LeavesAxis }) {
  const { panes, labels, control } = desk
  const press = (id: string): void => {
    control.change(openPane(control.layout(), id))
    control.float(floating && leaf.active === id ? null : leaf.id)
  }
  return (
    <div data-slot="rail" data-leaf={leaf.id} data-active={leaf.active} data-axis={folded} data-recipe="surface" data-level="raised" data-surface="" data-content="controls" role="group" aria-label={labels.tabs}>
      <TooltipBar orientation={folded === 'columns' ? 'vertical' : 'horizontal'}>
        {leaf.panes.map((id) => {
          const pane = paneOf(panes, id)
          const name = nameOf(pane, labels)
          const chosen = leaf.active === id
          return (
            <Tooltip key={id} content={name}>
              <Button icon={<PaneIcon pane={pane} />} aria-label={name} aria-expanded={floating && chosen} data-slot="tab" data-tab={id} data-active={chosen ? '' : undefined} onClick={() => press(id)} />
            </Tooltip>
          )
        })}
      </TooltipBar>
    </div>
  )
}

const Leaf = memo(function Leaf({ desk, leaf, folded, floating }: LeafProps) {
  return (
    <>
      <div
        data-slot="leaf"
        data-leaf={leaf.id}
        data-active={leaf.active}
        data-main={leaf.panes.includes(desk.main) ? '' : undefined}
        data-shown={folded === undefined || floating ? '' : undefined}
        data-floating={floating ? '' : undefined}
        data-bar={barOf(leaf)}
        data-recipe="surface"
        data-level="raised"
        data-surface=""
        data-content="controls"
      >
        {isBare(leaf) ? <BareBar desk={desk} leaf={leaf} /> : <LeafBar desk={desk} leaf={leaf} />}
      </div>
      {folded && <Rail desk={desk} leaf={leaf} folded={folded} floating={floating} />}
    </>
  )
})

function Carry({ control, panes }: { readonly control: LeavesControl; readonly panes: LeavesPanes }) {
  const id = useSyncExternalStore(control.subscribe, control.carried, control.carried)
  const pane = id === null ? undefined : panes[id]
  return (
    <div data-slot="carry" data-shown={pane ? '' : undefined} aria-hidden="true">
      {pane && (
        <span data-slot="chip" data-recipe="control" data-variant="raised">
          <span data-slot="icon">
            <PaneIcon pane={pane} />
          </span>
          <span data-slot="label">{pane.title}</span>
        </span>
      )}
    </div>
  )
}

export function Leaves({ layout, onLayoutChange, panes, look, labels, onKeyDown, ref, ...props }: LeavesProps) {
  const root = useRef<HTMLDivElement>(null)
  const [control] = useState(createLeaves)
  const { holdEdge } = control
  const [subject, setSubject] = useState<string | null>(null)
  const uid = useId()
  const { folded, floating } = useSyncExternalStore(control.subscribe, control.folds, control.folds)
  const ghost = usePill({ axis: 'x', items: SPOT, follow: true })
  const mark = usePill({ axis: 'x', items: SPOT, follow: true })
  const { container: ways, pill: way, select: selectWay } = usePill({ axis: 'x', items: WAY, follow: true })
  const desk: Desk = { main: layout.main, panes, labels, control, uid }
  const leaves = leavesOf(layout.root)

  useLayoutEffect(() => (root.current ? control.connect(root.current) : undefined), [control])

  useLayoutEffect(() => {
    control.show({
      layout,
      least: (id) => paneOf(panes, id).min ?? LEAST_PANE,
      pills: { ghost: ghost.select, mark: mark.select, way: selectWay },
      change: (next) => onLayoutChange(completed(next, Object.keys(panes))),
      drop: (pane, target) => movePane(desk, pane, target),
    })
  })

  return (
    <div
      {...props}
      ref={composeRefs(ref, root)}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        control.press(event.nativeEvent)
      }}
      data-component="leaves"
      data-recipe="leaves"
      data-look={look ?? 'islands'}
    >
      <ContextMenu>
        <ContextMenuArea
          onContextMenu={(event) => {
            const target = event.target instanceof Element ? event.target : null
            const pane = target?.closest<HTMLElement>('[data-tab]')?.dataset.tab ?? target?.closest<HTMLElement>('[data-leaf]')?.dataset.active
            if (pane === undefined) event.preventBaseUIHandler()
            else setSubject(pane)
          }}
        >
          {leaves.map((leaf) => (
            <Leaf key={leaf.id} desk={desk} leaf={leaf} folded={folded.get(leaf.id)} floating={floating === leaf.id} />
          ))}
        </ContextMenuArea>
        <ContextMenuContent finalFocus={control.finalFocus}>{subject !== null && leafOf(layout, subject) && <PaneMoves desk={desk} pane={subject} />}</ContextMenuContent>
      </ContextMenu>
      {Object.entries(panes).map(([id, { title, children }]) => {
        const leaf = leafOf(layout, id)
        if (!leaf) return null
        const bare = isBare(leaf)
        const lifted = floating === leaf.id
        const shown = leaf.active === id && (lifted || !folded.has(leaf.id))
        return (
          <div
            key={id}
            id={idOf(uid, panes, id)}
            role={bare ? 'region' : 'tabpanel'}
            aria-label={title}
            tabIndex={0}
            data-slot="pane"
            data-pane={id}
            data-main={id === layout.main ? '' : undefined}
            data-bare={bare ? '' : undefined}
            data-shown={shown ? '' : undefined}
            data-floating={lifted ? '' : undefined}
            data-focus="inset"
          >
            <div data-slot="content">{children}</div>
          </div>
        )
      })}
      {edgesOf(layout.root, new Set(folded.keys())).map(({ split, index, axis, before }) => (
        <div
          key={`${split} ${index}`}
          ref={holdEdge}
          role="separator"
          tabIndex={0}
          aria-orientation={axis === 'columns' ? 'vertical' : 'horizontal'}
          aria-label={paneOf(panes, before).title}
          aria-controls={idOf(uid, panes, before)}
          data-slot="handle"
          data-split={split}
          data-index={index}
          data-focus="outer"
        >
          <span data-slot="dash" aria-hidden="true" />
        </div>
      ))}
      <div ref={composeRefs(ghost.container, mark.container)} data-slot="ghosts" aria-hidden="true">
        <span data-slot="spot" />
        <span data-slot="spot" />
        <span data-slot="spot" data-mark="" />
        <span data-slot="spot" data-mark="" />
        <Pill variant="hover" fill pill={ghost.pill} />
        <Pill variant="solid" pill={mark.pill} />
      </div>
      <div data-slot="offer" aria-hidden="true">
        <div ref={ways} data-slot="ways" data-recipe="surface" data-level="sunken" data-surface="track">
          <Pill variant="raised" pill={way} />
          <span data-slot="way" data-recipe="control" data-variant="ghost">
            <span data-slot="icon">
              <PanelTop />
            </span>
            <span data-slot="label">{labels.asTab}</span>
          </span>
          <span data-slot="way" data-recipe="control" data-variant="ghost">
            <span data-slot="icon">
              <ArrowLeftRight />
            </span>
            <span data-slot="label">{labels.asSwap}</span>
          </span>
        </div>
      </div>
      <Carry control={control} panes={panes} />
      <div data-slot="news" role="status" />
    </div>
  )
}
