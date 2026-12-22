'use client'

import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import X from 'lucide-react/icons/x'
import { createContext, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import { useHost } from '../../parts/slot'
import type { Unstyled } from '../../parts/unstyled'
import { usePill } from '../../sliding/pill'
import { Pill, type PillVariant } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'
import { CLOSE_KEY, driveTabList, TAB, type Closers, type TabListDrive } from './tabs-drive'

// ── Types ─────────────────────────────────────────────────────────────────────

export const TABS_VARIANTS = ['folder', 'folder-bare', 'track', 'line'] as const

export type TabsVariant = (typeof TABS_VARIANTS)[number]

type TabsChoice =
  | { readonly value: string; readonly defaultValue?: undefined }
  | { readonly value?: undefined; readonly defaultValue: string }

export type TabsProps = Unstyled<BaseTabs.Root.Props, 'value' | 'defaultValue' | 'onValueChange' | 'orientation'> &
  TabsChoice & {
    readonly onValueChange?: (value: string) => void
    readonly variant?: TabsVariant
    readonly size?: Choices['size']
  }

export type TabsListProps = Unstyled<BaseTabs.List.Props, 'aria-label'> & {
  readonly 'aria-label': string
  readonly sliding?: Choices['sliding']
}

export type TabProps = Unstyled<BaseTabs.Tab.Props, 'children' | 'value' | 'nativeButton'> & {
  readonly value: string
  readonly icon?: ReactNode
  readonly dirty?: boolean
  readonly onClose?: () => void
  readonly children: ReactNode
}

type TabsHost = {
  readonly chosen: string
  readonly variant: TabsVariant
  readonly choose: (value: string) => void
  readonly closers: Closers
}

const PILLS = { folder: 'folder', 'folder-bare': 'folder', track: 'raised', line: 'line' } as const satisfies Record<TabsVariant, PillVariant>
const SHEET = { 'data-recipe': 'surface', 'data-variant': 'sheet' } as const
const TabsContext = createContext<TabsHost | null>(null)

// ── Parts ─────────────────────────────────────────────────────────────────────

export function Tabs({ value, defaultValue, onValueChange, variant: wanted, size, ...props }: TabsProps) {
  'use no memo'
  const [own, setOwn] = useState(value ?? defaultValue ?? '')
  const [closers] = useState<Closers>(() => new Map())
  const chosen = value ?? own
  const variant = wanted ?? 'folder'
  const choose = (next: string): void => {
    setOwn(next)
    onValueChange?.(next)
  }
  return (
    <TabsContext value={{ chosen, variant, choose, closers }}>
      <BaseTabs.Root {...props} value={chosen} onValueChange={choose} data-component="tabs" data-layout={variant} data-size={size} />
    </TabsContext>
  )
}

export function TabsList({ sliding, children, ref, ...props }: TabsListProps) {
  const { chosen, variant, choose, closers } = useHost(TabsContext, 'Tabs', 'TabsList')
  const list = useRef<HTMLDivElement>(null)
  const drive = useRef<TabListDrive>(null)
  const active = usePill({ axis: 'x', items: TAB })
  const hover = usePill({ axis: 'x', items: TAB, hover: true })
  const track = variant === 'track'
  const pill = PILLS[variant]

  useLayoutEffect(() => {
    if (!list.current) return
    drive.current = driveTabList(list.current, closers)
    return drive.current.disconnect
  }, [closers])

  useLayoutEffect(() => {
    const current = drive.current?.settle(chosen, choose) ?? null
    active.select(current, null)
    hover.select(null, current)
  })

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
      data-sliding={sliding}
    >
      <Pill variant="hover" pill={hover.pill} />
      <Pill variant={pill} pill={active.pill} />
      {children}
    </BaseTabs.List>
  )
}

export function Tab({ value, icon, dirty, onClose, children, ...props }: TabProps) {
  'use no memo'
  const { closers } = useHost(TabsContext, 'Tabs', 'Tab')
  const closes = onClose && !props.disabled

  useLayoutEffect(() => {
    if (!onClose) return
    closers.set(value, onClose)
    return () => {
      closers.delete(value)
    }
  }, [closers, value, onClose])

  return (
    <BaseTabs.Tab
      {...props}
      {...(onClose && { nativeButton: false, render: <div /> })}
      value={value}
      aria-keyshortcuts={closes ? CLOSE_KEY : undefined}
      data-tab={value}
      data-dirty={dirty ? '' : undefined}
      data-recipe="control"
      data-variant="tab"
      data-focus="inset"
    >
      {icon != null && <span data-slot="icon">{icon}</span>}
      <span data-slot="label">{children}</span>
      {(onClose ?? dirty) !== undefined && (
        <span data-slot="close" aria-hidden="true">
          {closes && <X />}
        </span>
      )}
    </BaseTabs.Tab>
  )
}

export function TabPanel(props: Unstyled<BaseTabs.Panel.Props>) {
  'use no memo'
  const { variant } = useHost(TabsContext, 'Tabs', 'TabPanel')
  return (
    <BaseTabs.Panel
      {...props}
      {...(PILLS[variant] === 'folder' && SHEET)}
      data-slot="panel"
      data-bare={variant === 'folder-bare' ? '' : undefined}
      data-focus="outer"
    />
  )
}
