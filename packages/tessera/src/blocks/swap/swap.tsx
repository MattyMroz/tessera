'use client'

import { isValidElement, useState, type ReactNode } from 'react'
import type { NativeProps } from '../cell/native'

export const SWAP_FLOWS = ['fade', 'slide'] as const
export const SWAP_ALIGNS = ['start', 'center', 'end'] as const

type SwapOwn = {
  readonly longest?: readonly string[] | undefined
  readonly flow?: (typeof SWAP_FLOWS)[number] | undefined
  readonly align?: (typeof SWAP_ALIGNS)[number] | undefined
  readonly children: ReactNode
}

export type SwapProps = NativeProps<'span', SwapOwn>

type Turn = { readonly name: string; readonly shown: ReactNode; readonly gone: ReactNode; readonly count: number }

function nameOf(content: ReactNode): string {
  return String(isValidElement(content) ? content.key : content)
}

export function Swap({ longest, flow, align, children, ...rest }: SwapProps) {
  const name = nameOf(children)
  const [last, setTurn] = useState<Turn>({ name, shown: children, gone: undefined, count: 0 })
  const turn = name === last.name ? last : { name, shown: children, gone: last.shown, count: last.count + 1 }
  if (turn !== last) setTurn(turn)
  return (
    <span
      {...rest}
      data-block="swap"
      data-flow={flow ?? 'fade'}
      data-align={align ?? 'start'}
      data-longest={longest && ''}
      onAnimationEnd={({ target }) => target instanceof Element && target.matches("[data-part='shown']") && setTurn({ ...turn, gone: undefined })}
    >
      {longest?.map((words) => (
        <span key={words} data-part="room" aria-hidden="true">
          {words}
        </span>
      ))}
      {turn.gone !== undefined && (
        <span key={`gone-${turn.count}`} data-part="gone" aria-hidden="true">
          {turn.gone}
        </span>
      )}
      <span key={turn.count} data-part="shown">
        {children}
      </span>
    </span>
  )
}
