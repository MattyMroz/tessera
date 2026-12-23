'use client'

import { useRender } from '@base-ui/react/use-render'
import type { ReactElement } from 'react'
import { writeAriaHotkey } from '../../behavior/hotkey/caps'
import { useSystem } from '../../behavior/hotkey/hotkey'
import type { Side } from '../../behavior/sides'
import type { TipMarks } from '../../behavior/tip/find-tip'

export type TooltipProps = {
  readonly label: string
  readonly shortcut?: string | undefined
  readonly side?: Side | undefined
  readonly children: ReactElement
}

export function Tooltip({ label, shortcut, side, children }: TooltipProps) {
  const system = useSystem()
  const marks: TipMarks = { 'data-tip': label, 'data-tip-side': side, 'data-tip-shortcut': shortcut }
  return useRender({
    render: children,
    props: { ...marks, 'aria-description': label, 'aria-keyshortcuts': shortcut && writeAriaHotkey(shortcut, system) },
  })
}
