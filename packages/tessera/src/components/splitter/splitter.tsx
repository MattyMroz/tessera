'use client'

import { createContext, useId, useLayoutEffect, useRef, useState, type ComponentProps, type CSSProperties, type ReactNode } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import type { InstanceValues } from '../../parts/instance'
import { useHost } from '../../parts/slot'
import type { Unstyled } from '../../parts/unstyled'
import { createSplitter, LEAST_PANEL, weightOf, type SplitterControl } from './splitter-drive'
import { HALF } from './splitter-split'

// ── Types ─────────────────────────────────────────────────────────────────────

export const SPLITTER_VARIANTS = ['follow', 'center', 'line'] as const

export type SplitterVariant = (typeof SPLITTER_VARIANTS)[number]

export type SplitterOrientation = 'horizontal' | 'vertical'

export type SplitterProps = Unstyled<ComponentProps<'div'>, 'children'> & {
  readonly orientation?: SplitterOrientation
  readonly variant?: SplitterVariant
  readonly snap?: readonly number[]
  readonly onSharesChange?: (shares: readonly number[]) => void
  readonly children: ReactNode
}

export type SplitterPanelProps = Unstyled<ComponentProps<'div'>, 'children'> & {
  readonly share?: number
  readonly min?: number
  readonly collapsible?: boolean
  readonly collapsed?: boolean
  readonly defaultCollapsed?: boolean
  readonly onCollapsedChange?: (collapsed: boolean) => void
  readonly children: ReactNode
}

export type SplitterHandleProps = Unstyled<ComponentProps<'div'>, 'children' | 'role' | 'tabIndex' | 'aria-label'> & { readonly 'aria-label': string }

type Host = { readonly control: SplitterControl; readonly orientation: SplitterOrientation }

const NO_LENGTH = '0px'
const SplitterContext = createContext<Host | null>(null)

// ── Parts ─────────────────────────────────────────────────────────────────────

export function Splitter({ orientation: wanted, variant, snap, onSharesChange, children, ref, ...props }: SplitterProps) {
  const orientation = wanted ?? 'horizontal'
  const root = useRef<HTMLDivElement>(null)
  const latest = useRef({ snap, onSharesChange })
  const [control] = useState(createSplitter)

  useLayoutEffect(() => {
    latest.current = { snap, onSharesChange }
  })

  useLayoutEffect(() => {
    if (!root.current) return
    return control.connect(root.current, {
      snap: () => latest.current.snap ?? HALF,
      onShares: (shares) => latest.current.onSharesChange?.(shares),
    })
  }, [control, orientation])

  return (
    <SplitterContext value={{ control, orientation }}>
      <div
        {...props}
        ref={composeRefs(ref, root)}
        data-component="splitter"
        data-recipe="splitter"
        data-variant={variant ?? 'follow'}
        data-orientation={orientation}
      >
        {children}
      </div>
    </SplitterContext>
  )
}

export function SplitterPanel({ share, min, collapsible, collapsed, defaultCollapsed, onCollapsedChange, id, children, ref, ...props }: SplitterPanelProps) {
  const { control, orientation } = useHost(SplitterContext, 'Splitter', 'SplitterPanel')
  const element = useRef<HTMLDivElement>(null)
  const report = useRef(onCollapsedChange)
  const ownId = useId()
  const [own, setOwn] = useState({ collapsed: defaultCollapsed ?? false })
  const shut = collapsed ?? own.collapsed
  const size = share ?? 1
  const least = min ?? LEAST_PANEL
  const folds = collapsible ?? false
  const [wide, tall] = orientation === 'vertical' ? [NO_LENGTH, `${least}px`] : [`${least}px`, NO_LENGTH]

  useLayoutEffect(() => {
    report.current = onCollapsedChange
  })

  useLayoutEffect(() => {
    if (!element.current) return
    return control.put(element.current, {
      share: size,
      min: least,
      collapsible: folds,
      collapsed: shut,
      onCollapse: (next) => {
        setOwn({ collapsed: next })
        report.current?.(next)
      },
    })
  }, [control, size, least, folds, shut, own])

  return (
    <div
      {...props}
      ref={composeRefs(ref, element)}
      id={id ?? ownId}
      data-slot="panel"
      data-collapsed={shut ? '' : undefined}
      style={{ '--ts-i-value': weightOf(size), '--ts-i-inline-size': wide, '--ts-i-block-size': tall } satisfies InstanceValues as CSSProperties}
    >
      {children}
    </div>
  )
}

export function SplitterHandle(props: SplitterHandleProps) {
  const { orientation } = useHost(SplitterContext, 'Splitter', 'SplitterHandle')
  return (
    <div {...props} role="separator" tabIndex={0} aria-orientation={orientation === 'vertical' ? 'horizontal' : 'vertical'} data-slot="handle" data-focus="outer">
      <span data-slot="bar" aria-hidden="true" />
    </div>
  )
}
