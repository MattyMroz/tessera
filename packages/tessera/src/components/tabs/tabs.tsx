'use client'

import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import { createContext, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import { useHost } from '../../parts/slot'
import type { Unstyled } from '../../parts/unstyled'
import { usePill } from '../../sliding/pill'
import { Pill, type PillVariant } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'

// ── Types ─────────────────────────────────────────────────────────────────────

export const TABS_VARIANTS = ['folder', 'folder-bare', 'track', 'line'] as const

export type TabsVariant = (typeof TABS_VARIANTS)[number]

export type TabsProps = Unstyled<BaseTabs.Root.Props, 'value' | 'defaultValue' | 'onValueChange' | 'orientation'> & {
  readonly value?: string
  readonly defaultValue: string
  readonly onValueChange?: (value: string) => void
  readonly variant?: TabsVariant
}

export type TabsListProps = Unstyled<BaseTabs.List.Props, 'aria-label'> & {
  readonly 'aria-label': string
  readonly size?: Choices['size']
  readonly sliding?: Choices['sliding']
}

export type TabProps = Unstyled<BaseTabs.Tab.Props, 'children'> & { readonly icon?: ReactNode; readonly children: ReactNode }

const TAB = '[role="tab"]'
const PILLS = { folder: 'folder', 'folder-bare': 'folder', track: 'raised', line: 'line' } as const satisfies Record<TabsVariant, PillVariant>
const SHEET = { 'data-recipe': 'surface', 'data-variant': 'sheet', 'data-surface': '', 'data-inset': 'card-small' } as const
const TabsContext = createContext<{ readonly chosen: string; readonly variant: TabsVariant } | null>(null)

// ── Parts ─────────────────────────────────────────────────────────────────────

export function Tabs({ value, defaultValue, onValueChange, variant: wanted, ...props }: TabsProps) {
  const [own, setOwn] = useState(defaultValue)
  const chosen = value ?? own
  const variant = wanted ?? 'folder'
  return (
    <TabsContext value={{ chosen, variant }}>
      <BaseTabs.Root
        {...props}
        value={chosen}
        onValueChange={(next: string) => {
          setOwn(next)
          onValueChange?.(next)
        }}
        data-component="tabs"
        data-layout={variant}
      />
    </TabsContext>
  )
}

export function TabsList({ size, sliding, children, ref, ...props }: TabsListProps) {
  const { chosen, variant } = useHost(TabsContext, 'Tabs', 'TabsList')
  const list = useRef<HTMLDivElement>(null)
  const active = usePill({ axis: 'x', items: TAB })
  const hover = usePill({ axis: 'x', items: TAB, hover: true })
  const track = variant === 'track'
  const pill = PILLS[variant]

  useLayoutEffect(() => {
    const current = list.current?.querySelector<HTMLElement>(`${TAB}[aria-selected="true"]`) ?? null
    active.select(current, null)
    hover.select(null, current)
  }, [active, hover, chosen])

  return (
    <BaseTabs.List
      {...props}
      ref={composeRefs(ref, list, active.container, hover.container)}
      data-slot="list"
      data-recipe="surface"
      data-level={track ? 'sunken' : undefined}
      data-surface={track ? 'track' : 'line'}
      data-variant={pill === 'folder' ? pill : undefined}
      data-bare={variant === 'folder-bare' ? '' : undefined}
      data-inset="inset"
      data-size={size}
      data-sliding={sliding}
    >
      <Pill variant="hover" pill={hover.pill} />
      <Pill variant={pill} pill={active.pill} />
      {children}
    </BaseTabs.List>
  )
}

export function Tab({ icon, children, ...props }: TabProps) {
  return (
    <BaseTabs.Tab {...props} data-recipe="control" data-variant="tab" data-focus="inset">
      {icon != null && <span data-slot="icon">{icon}</span>}
      <span data-slot="label">{children}</span>
    </BaseTabs.Tab>
  )
}

export function TabPanel(props: Unstyled<BaseTabs.Panel.Props>) {
  const { variant } = useHost(TabsContext, 'Tabs', 'TabPanel')
  const folder = PILLS[variant] === 'folder'
  return <BaseTabs.Panel {...props} {...(folder && SHEET)} data-slot="panel" data-bare={variant === 'folder-bare' ? '' : undefined} data-focus="outer" />
}
