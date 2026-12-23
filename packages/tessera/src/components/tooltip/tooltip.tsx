'use client'

import { useRender } from '@base-ui/react/use-render'
import { isValidElement, type ReactElement } from 'react'
import { writeAriaHotkey } from '../../behavior/hotkey/caps'
import { useSystem } from '../../behavior/hotkey/hotkey'
import type { TipMarks, TipSide } from '../../behavior/tip/find-tip'
import type { NativeProps } from '../../blocks/cell/native'

type TooltipOwn = {
  readonly label: string
  readonly shortcut?: string | undefined
  readonly side?: TipSide | undefined
  readonly children: ReactElement
}

export type TooltipProps = NativeProps<'button', TooltipOwn>

type Named = { readonly label?: unknown; readonly 'aria-label'?: unknown; readonly children?: unknown; readonly trigger?: unknown }

export function Tooltip({ label, shortcut, side, children, ...rest }: TooltipProps) {
  const system = useSystem()
  const marks: TipMarks = { 'data-tip': label, 'data-tip-side': side, 'data-tip-shortcut': shortcut }
  return useRender({
    render: children,
    props: {
      ...rest,
      ...marks,
      'aria-description': label === findName(children) ? undefined : label,
      'aria-keyshortcuts': shortcut && writeAriaHotkey(shortcut, system),
    },
  })
}

function findName(thing: unknown): string | undefined {
  if (!isValidElement<Named>(thing)) return undefined
  const { label, 'aria-label': spoken, children, trigger } = thing.props
  return [label, spoken, children].find((words) => typeof words === 'string') ?? findName(trigger)
}
