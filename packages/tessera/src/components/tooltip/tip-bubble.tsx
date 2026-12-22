'use client'

import { useId, useLayoutEffect, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import type { TipGroup, TipLook, TipShown } from './tip-group'

export const TOOLTIP_APPEARS = ['grow', 'slide', 'fade', 'none'] as const

export type TooltipAppear = (typeof TOOLTIP_APPEARS)[number]

type TipBubbleProps = {
  readonly group: TipGroup
  readonly look: TipLook
  readonly arrow?: boolean | undefined
  readonly appear?: TooltipAppear | undefined
}

const APPEARS: Readonly<Record<TipLook, TooltipAppear>> = { capsule: 'slide', bubble: 'grow' }
const NOTHING: TipShown = { content: null, previous: null, turn: 0 }

function nothing(): TipShown {
  return NOTHING
}

export function TipBubble({ group, look, arrow, appear }: TipBubbleProps) {
  const shown = useSyncExternalStore(group.subscribe, group.shown, nothing)
  const id = useId()
  const { placed, attach } = group

  useLayoutEffect(placed, [shown, placed])

  if (shown.turn === 0) return null
  return createPortal(
    <div
      ref={attach}
      id={id}
      popover="manual"
      role="tooltip"
      data-recipe="surface"
      data-surface=""
      data-inset="inset"
      data-level="overlay"
      data-variant="tooltip"
      data-look={look}
      data-appear={appear ?? APPEARS[look]}
      data-material="solid"
    >
      {arrow ?? look === 'bubble' ? (
        <span data-slot="arrow">
          <svg fill="currentColor" aria-hidden="true" focusable="false">
            <path />
          </svg>
        </span>
      ) : null}
      <span data-slot="clip">
        {shown.previous === null ? null : (
          <span key={shown.turn - 1} data-slot="label" data-leaving="">
            {shown.previous}
          </span>
        )}
        <span key={shown.turn} data-slot="label" data-entering={shown.previous === null ? undefined : ''}>
          {shown.content}
        </span>
      </span>
    </div>,
    document.body,
  )
}
