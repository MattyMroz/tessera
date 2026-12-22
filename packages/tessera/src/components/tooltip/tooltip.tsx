'use client'

import { useRender } from '@base-ui/react/use-render'
import { createContext, use, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactElement, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { createTipGroup, type TipGroup, type TipLook, type TipShown, type TipSide } from './tip-group'

const DEFAULT_SIDE: TooltipSide = 'top'
const BAR_SIDE: Readonly<Record<TooltipBarOrientation, TooltipSide>> = { horizontal: 'top', vertical: 'right' }

const BarContext = createContext<TipGroup | null>(null)

export type TooltipSide = TipSide

export type TooltipBarOrientation = 'horizontal' | 'vertical'

export type TooltipVariant = TipLook

export const TOOLTIP_APPEARS = ['grow', 'slide', 'fade', 'none'] as const

export type TooltipAppear = (typeof TOOLTIP_APPEARS)[number]

export type TooltipProps = {
  readonly content: ReactNode
  readonly variant?: TooltipVariant
  readonly side?: TooltipSide
  readonly arrow?: boolean
  readonly appear?: TooltipAppear
  readonly children: ReactElement
}

export type TooltipBarProps = {
  readonly orientation?: TooltipBarOrientation
  readonly variant?: TooltipVariant
  readonly side?: TooltipSide
  readonly arrow?: boolean
  readonly appear?: TooltipAppear
  readonly children: ReactNode
}

type BubbleProps = {
  readonly group: TipGroup
  readonly look: TooltipVariant
  readonly arrow: boolean | undefined
  readonly appear: TooltipAppear | undefined
}

const DEFAULT_LOOK: TooltipVariant = 'capsule'
const APPEARS: Readonly<Record<TooltipVariant, TooltipAppear>> = { capsule: 'slide', bubble: 'grow' }
const NOTHING: TipShown = { content: null, previous: null, turn: 0 }

function nothing(): TipShown {
  return NOTHING
}

function Bubble({ group, look, arrow, appear }: BubbleProps) {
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

function useTrigger(group: TipGroup, content: ReactNode, children: ReactElement): ReactElement {
  const trigger = useRef<HTMLElement | null>(null)
  const { describe } = group

  useLayoutEffect(() => {
    if (trigger.current) describe(trigger.current, content)
  })

  return useRender({ render: children, ref: trigger, props: group.trigger })
}

export function Tooltip({ content, variant, side, arrow, appear, children }: TooltipProps) {
  const bar = use(BarContext)
  const wanted = side ?? DEFAULT_SIDE
  const look = variant ?? DEFAULT_LOOK
  const [own] = useState(() => createTipGroup({ look, side: () => wanted, heldByGroup: false }))
  const element = useTrigger(bar ?? own, content, children)
  if (bar) return element
  return (
    <>
      {element}
      <Bubble group={own} look={look} arrow={arrow} appear={appear} />
    </>
  )
}

export function TooltipBar({ orientation, variant, side, arrow, appear, children }: TooltipBarProps) {
  const axis = orientation ?? 'horizontal'
  const wanted = side ?? BAR_SIDE[axis]
  const look = variant ?? DEFAULT_LOOK
  const [group] = useState(() => createTipGroup({ look, side: () => wanted, heldByGroup: true }))
  const { enterGroup, leaveGroup } = group

  return (
    <BarContext value={group}>
      <div data-component="tooltip-bar" data-orientation={axis} onPointerEnter={enterGroup} onPointerLeave={leaveGroup}>
        {children}
      </div>
      <Bubble group={group} look={look} arrow={arrow} appear={appear} />
    </BarContext>
  )
}
