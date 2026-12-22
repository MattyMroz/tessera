'use client'

import GripVertical from 'lucide-react/icons/grip-vertical'
import { useId, useLayoutEffect, useRef, type ReactNode } from 'react'
import type { Choices } from '../../theme/theme'
import { Button } from '../button/button'
import { connectSortable, type SortableDrive } from './sortable-list-drive'
import { moved } from './sortable-list-places'

// ── Types ─────────────────────────────────────────────────────────────────────

export const SORTABLE_LIST_VARIANTS = ['tiles', 'plain'] as const

export type SortableListVariant = (typeof SORTABLE_LIST_VARIANTS)[number]

export type SortableItem = { readonly id: string; readonly name: string }

type Say = (name: string, place: number, count: number) => string

export type SortableLabels = {
  readonly handle: (name: string) => string
  readonly hint: string
  readonly lifted: Say
  readonly moved: Say
  readonly dropped: Say
  readonly cancelled: Say
}

export type SortableListProps<T extends SortableItem> = {
  readonly 'aria-label': string
  readonly items: readonly T[]
  readonly onItemsChange: (items: T[]) => void
  readonly labels: SortableLabels
  readonly children?: (item: T) => ReactNode
  readonly variant?: SortableListVariant
  readonly numbers?: boolean
  readonly disabled?: boolean
  readonly size?: Choices['size']
}

// ── List ──────────────────────────────────────────────────────────────────────

export function SortableList<T extends SortableItem>({
  items,
  onItemsChange,
  labels,
  children,
  variant,
  numbers,
  disabled,
  size,
  'aria-label': name,
}: SortableListProps<T>) {
  const list = useRef<HTMLUListElement>(null)
  const news = useRef<HTMLSpanElement>(null)
  const drive = useRef<SortableDrive | null>(null)
  const latest = useRef({ items, onItemsChange, labels })
  const hint = useId()

  useLayoutEffect(() => {
    latest.current = { items, onItemsChange, labels }
  })

  useLayoutEffect(() => {
    if (!list.current) return
    const connected = connectSortable(list.current, {
      drop: (from, to) => latest.current.onItemsChange(moved(latest.current.items, from, to)),
      say: (what, index, place) => {
        const now = latest.current
        const item = now.items[index]
        if (item && news.current) news.current.textContent = now.labels[what](item.name, place + 1, now.items.length)
      },
    })
    drive.current = connected
    return () => {
      connected.disconnect()
      drive.current = null
    }
  }, [])

  useLayoutEffect(() => {
    drive.current?.settle()
  }, [items])

  return (
    <div data-component="sortable-list" data-recipe="sortable-list" data-variant={variant ?? 'tiles'} data-size={size}>
      <ul ref={list} aria-label={name} data-slot="rows" data-join={variant === 'plain' ? undefined : 'y'}>
        {items.map((item, index) => (
          <li key={item.id} data-slot="row" data-id={item.id}>
            {numbers === true && (
              <span data-slot="number" aria-hidden="true">
                <span data-slot="sizer">{items.length}</span>
                <span data-slot="now">{index + 1}</span>
              </span>
            )}
            <div data-slot="tile">
              <span data-slot="grip">
                <Button
                  icon={<GripVertical />}
                  disabled={disabled}
                  aria-label={labels.handle(item.name)}
                  aria-pressed={false}
                  aria-describedby={hint}
                  data-slot="handle"
                />
              </span>
              <div data-slot="content">{children ? children(item) : item.name}</div>
            </div>
          </li>
        ))}
      </ul>
      <span id={hint} data-slot="hint">
        {labels.hint}
      </span>
      <span ref={news} aria-live="assertive" data-slot="news" />
    </div>
  )
}
