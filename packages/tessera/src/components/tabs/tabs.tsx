'use client'

import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import { createContext, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import { useHost } from '../../parts/slot'
import type { Unstyled } from '../../parts/unstyled'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'

// ── Types ─────────────────────────────────────────────────────────────────────

export type TabsVariant = 'track' | 'line'

export type TabsProps = Unstyled<BaseTabs.Root.Props, 'value' | 'defaultValue' | 'onValueChange' | 'orientation'> & {
  readonly value?: string
  readonly defaultValue: string
  readonly onValueChange?: (value: string) => void
}

export type TabsListProps = Unstyled<BaseTabs.List.Props, 'aria-label'> & {
  readonly 'aria-label': string
  readonly variant?: TabsVariant
  readonly size?: Choices['size']
  readonly sliding?: Choices['sliding']
}

export type TabProps = Unstyled<BaseTabs.Tab.Props, 'children'> & { readonly icon?: ReactNode; readonly children: ReactNode }

const TAB = '[role="tab"]'
const TabsContext = createContext<{ readonly chosen: string } | null>(null)

// ── Parts ─────────────────────────────────────────────────────────────────────

export function Tabs({ value, defaultValue, onValueChange, ...props }: TabsProps) {
  const [own, setOwn] = useState(defaultValue)
  const chosen = value ?? own
  return (
    <TabsContext value={{ chosen }}>
      <BaseTabs.Root
        {...props}
        value={chosen}
        onValueChange={(next: string) => {
          setOwn(next)
          onValueChange?.(next)
        }}
        data-component="tabs"
      />
    </TabsContext>
  )
}

export function TabsList({ variant, size, sliding, children, ref, ...props }: TabsListProps) {
  const { chosen } = useHost(TabsContext, 'Tabs', 'TabsList')
  const list = useRef<HTMLDivElement>(null)
  const active = usePill({ axis: 'x', items: TAB })
  const hover = usePill({ axis: 'x', items: TAB, hover: true })
  const line = variant === 'line'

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
      data-level={line ? undefined : 'sunken'}
      data-surface={line ? 'line' : 'track'}
      data-inset="inset"
      data-size={size}
      data-sliding={sliding}
    >
      <Pill variant="hover" pill={hover.pill} />
      <Pill variant={line ? 'line' : 'raised'} pill={active.pill} />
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
  return <BaseTabs.Panel {...props} data-slot="panel" />
}
