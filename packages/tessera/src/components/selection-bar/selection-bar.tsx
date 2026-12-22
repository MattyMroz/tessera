'use client'

import X from 'lucide-react/icons/x'
import { useEffect, useLayoutEffect, useRef, useState, type FocusEvent, type ReactNode } from 'react'
import { INPUT_CONFIG } from '../../behavior/input-modality'
import { widestValues } from '../../parts/range'
import type { Choices } from '../../theme/theme'
import { Counter } from '../counter/counter'
import { Toolbar, ToolbarButton, ToolbarSeparator } from '../toolbar/toolbar'
import { giveFocusBack, moveBar, originOf, type Origin } from './selection-bar-drive'

// ── Types ─────────────────────────────────────────────────────────────────────

export const SELECTION_BAR_VARIANTS = ['bare', 'raised'] as const

export type SelectionBarVariant = (typeof SELECTION_BAR_VARIANTS)[number]

export type SelectionBarProps = {
  readonly 'aria-label': string
  readonly count: number
  readonly total: number
  readonly label: (count: number) => string
  readonly clearLabel: string
  readonly onClear: () => void
  readonly variant?: SelectionBarVariant
  readonly rest?: ReactNode
  readonly size?: Choices['size']
  readonly sliding?: Choices['sliding']
  readonly children: ReactNode
}

const ISLAND = { 'data-recipe': 'surface', 'data-level': 'raised', 'data-surface': '', 'data-inset': 'inset', 'data-content': 'controls' } as const

// ── Count ─────────────────────────────────────────────────────────────────────

function Count({ count, total, label }: Pick<SelectionBarProps, 'count' | 'total' | 'label'>) {
  const texts = new Set(widestValues({ min: 1, max: Math.max(1, total), step: 1 }).map(label))
  return (
    <span data-slot="count">
      {[...texts].map((text) => (
        <span key={text} data-slot="sizer" aria-hidden="true">
          {text}
        </span>
      ))}
      <span data-slot="now">
        <Counter value={count} format={label} />
      </span>
    </span>
  )
}

// ── Bar ───────────────────────────────────────────────────────────────────────

export function SelectionBar({ count, total, label, clearLabel, onClear, variant, rest, size, sliding, children, 'aria-label': name }: SelectionBarProps) {
  const root = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const origin = useRef<Origin | null>(null)
  const clear = useRef(onClear)
  const open = count > 0
  const settled = useRef(open)
  const [present, setPresent] = useState(open)
  const [last, setLast] = useState(count)
  if (open && !present) setPresent(true)
  if (open && last !== count) setLast(count)

  useEffect(() => {
    clear.current = onClear
  })

  useLayoutEffect(() => {
    if (!panel.current || settled.current === open) return
    settled.current = open
    if (!open) giveFocusBack(panel.current, origin.current)
    moveBar(panel.current, open, () => setPresent(false))
  }, [open, present])

  useEffect(() => {
    const around = root.current?.parentElement
    if (!open || !around) return
    const press = (event: KeyboardEvent): void => {
      const typing = event.isComposing || (event.target instanceof Element && event.target.matches(INPUT_CONFIG.textField))
      if (event.key !== 'Escape' || event.defaultPrevented || typing) return
      event.preventDefault()
      event.stopPropagation()
      clear.current()
    }
    around.addEventListener('keydown', press)
    return () => around.removeEventListener('keydown', press)
  }, [open])

  const focus = ({ currentTarget, relatedTarget }: FocusEvent<HTMLDivElement>): void => {
    if (relatedTarget instanceof HTMLElement && !currentTarget.contains(relatedTarget)) origin.current = originOf(relatedTarget)
  }

  return (
    <div ref={root} data-component="selection-bar" data-recipe="selection-bar" data-variant={variant ?? 'bare'} data-present={present ? '' : undefined} data-size={size}>
      {rest != null && (
        <div inert={open} data-slot="rest">
          {rest}
        </div>
      )}
      {present && (
        <div ref={panel} inert={!open} onFocus={focus} {...(variant === 'raised' ? ISLAND : {})} data-slot="panel">
          <Count count={last} total={total} label={label} />
          <div data-slot="tools">
            <Toolbar variant="bare" aria-label={name} {...(sliding ? { sliding } : {})}>
              {children}
              <ToolbarSeparator />
              <ToolbarButton label={clearLabel} icon={<X />} onClick={onClear} />
            </Toolbar>
          </div>
        </div>
      )}
      <span role="status" data-slot="news">
        {open ? label(count) : null}
      </span>
    </div>
  )
}
