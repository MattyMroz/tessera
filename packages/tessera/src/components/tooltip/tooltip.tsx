'use client'

import { useRender } from '@base-ui/react/use-render'
import { createContext, use, useLayoutEffect, useRef, useState, type ReactElement, type ReactNode } from 'react'
import { TipBubble, type TooltipAppear } from './tip-bubble'
import { createTipGroup, type TipGroup, type TipLook, type TipSide } from './tip-group'

export { TOOLTIP_APPEARS, type TooltipAppear } from './tip-bubble'

const DEFAULT_SIDE: TooltipSide = 'top'
const BAR_SIDE: Readonly<Record<TooltipBarOrientation, TooltipSide>> = { horizontal: 'top', vertical: 'right' }

const BarContext = createContext<TipGroup | null>(null)

export type TooltipSide = TipSide

export type TooltipBarOrientation = 'horizontal' | 'vertical'

export type TooltipVariant = TipLook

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

const DEFAULT_LOOK: TooltipVariant = 'capsule'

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
      <TipBubble group={own} look={look} arrow={arrow} appear={appear} />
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
      <TipBubble group={group} look={look} arrow={arrow} appear={appear} />
    </BarContext>
  )
}
