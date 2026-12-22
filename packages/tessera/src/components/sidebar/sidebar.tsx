'use client'

import PanelLeft from 'lucide-react/icons/panel-left'
import { createContext, useId, useLayoutEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import { useHost } from '../../parts/slot'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'
import { Button, type ButtonProps } from '../button/button'
import { ScrollArea } from '../scroll-area/scroll-area'
import { useShortcut } from '../shortcut-field/shortcut-field-listen'
import { TipBubble } from '../tooltip/tip-bubble'
import { createTipGroup } from '../tooltip/tip-group'
import { fadeNamesIn, tellNames } from './sidebar-names'

// ── Types ─────────────────────────────────────────────────────────────────────

export const SIDEBAR_VARIANTS = ['island', 'flush', 'sunken'] as const

export type SidebarVariant = (typeof SIDEBAR_VARIANTS)[number]

export type SidebarProps = Unstyled<ComponentProps<'aside'>, 'children' | 'aria-label'> & {
  readonly 'aria-label': string
  readonly variant?: SidebarVariant
  readonly folded?: boolean
  readonly defaultFolded?: boolean
  readonly onFoldedChange?: (folded: boolean) => void
  readonly shortcut?: string
  readonly fill?: boolean
  readonly size?: Choices['size']
  readonly children: ReactNode
}

export type SidebarPartProps = Unstyled<ComponentProps<'div'>, 'children'> & { readonly children: ReactNode }

export type SidebarFoldProps = Omit<ButtonProps, 'children' | 'aria-label' | 'aria-controls' | 'onClick' | 'href' | 'link'> & {
  readonly foldLabel: string
  readonly unfoldLabel: string
}

type Host = { readonly id: string; readonly name: string; readonly folded: boolean; readonly turn: () => void }

const LEVELS = { island: 'base', flush: 'base', sunken: 'sunken' } as const satisfies Record<SidebarVariant, string>
const LOOK = 'capsule'
const HOST = 'Sidebar'
const SidebarContext = createContext<Host | null>(null)

// ── Column ────────────────────────────────────────────────────────────────────

export function Sidebar({ variant, folded, defaultFolded, onFoldedChange, shortcut, fill, size, id, children, ref, ...props }: SidebarProps) {
  const ownId = useId()
  const element = useRef<HTMLElement>(null)
  const [own, setOwn] = useState(defaultFolded ?? false)
  const [tips] = useState(() => createTipGroup({ look: LOOK, side: () => 'right', heldByGroup: false }))
  const shut = folded ?? own
  const was = useRef(shut)
  const place = variant ?? 'island'
  const host = id ?? ownId

  const turn = (): void => {
    setOwn(!shut)
    onFoldedChange?.(!shut)
  }

  useShortcut(shortcut, turn)

  useLayoutEffect(() => {
    if (!element.current) return
    const opened = was.current && !shut
    was.current = shut
    if (opened) fadeNamesIn(element.current)
    if (shut) return tellNames(element.current, tips)
  }, [shut, tips])

  return (
    <SidebarContext value={{ id: host, name: props['aria-label'], folded: shut, turn }}>
      <aside
        {...props}
        ref={composeRefs(ref, element)}
        id={host}
        data-component="sidebar"
        data-recipe="surface"
        data-sidebar=""
        data-variant={place}
        data-level={LEVELS[place]}
        data-surface=""
        data-inset="inset"
        data-folded={shut ? '' : undefined}
        data-fill={fill ? '' : undefined}
        data-size={size}
      >
        {children}
      </aside>
      <TipBubble group={tips} look={LOOK} />
    </SidebarContext>
  )
}

// ── Parts ─────────────────────────────────────────────────────────────────────

export function SidebarHeader(props: SidebarPartProps) {
  useHost(SidebarContext, HOST, 'SidebarHeader')
  return <div {...props} data-slot="header" />
}

export function SidebarBody({ children }: { readonly children: ReactNode }) {
  const { name } = useHost(SidebarContext, HOST, 'SidebarBody')
  return <ScrollArea aria-label={name}>{children}</ScrollArea>
}

export function SidebarFooter(props: SidebarPartProps) {
  useHost(SidebarContext, HOST, 'SidebarFooter')
  return <div {...props} data-slot="footer" />
}

export function SidebarWide(props: SidebarPartProps) {
  useHost(SidebarContext, HOST, 'SidebarWide')
  return <div {...props} data-slot="wide" />
}

export function SidebarFold({ foldLabel, unfoldLabel, icon, ...props }: SidebarFoldProps) {
  const { id, folded, turn } = useHost(SidebarContext, HOST, 'SidebarFold')
  return (
    <Button {...props} aria-controls={id} icon={icon ?? <PanelLeft />} onClick={turn}>
      {folded ? unfoldLabel : foldLabel}
    </Button>
  )
}
