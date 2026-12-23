'use client'

import type { ReactNode } from 'react'
import { isFilled, type NativeProps } from '../cell/native'

export const MESSAGE_FLOWS = ['row', 'column'] as const
export const MESSAGE_ALIGNS = ['start', 'center'] as const

type MessageOwn = {
  readonly flow?: (typeof MESSAGE_FLOWS)[number] | undefined
  readonly align?: (typeof MESSAGE_ALIGNS)[number] | undefined
  readonly icon?: ReactNode
  readonly title?: ReactNode
  readonly description?: ReactNode
  readonly actions?: ReactNode
  readonly close?: ReactNode
  readonly children?: undefined
}

export type MessageProps = NativeProps<'div', MessageOwn>

export function Message({ flow, align, icon, title, description, actions, close, ...rest }: MessageProps) {
  return (
    <div
      {...rest}
      data-block="message"
      data-flow={flow ?? 'column'}
      data-align={align ?? 'start'}
      data-start={isFilled(icon) ? 'icon' : undefined}
    >
      {isFilled(icon) && <span data-slot="icon">{icon}</span>}
      <div data-part="titles">
        {isFilled(title) && <div data-slot="title">{title}</div>}
        {isFilled(description) && <div data-slot="description">{description}</div>}
        {isFilled(actions) && flow !== 'row' && <div data-slot="actions">{actions}</div>}
      </div>
      {isFilled(actions) && flow === 'row' && <div data-slot="actions">{actions}</div>}
      {isFilled(close) && <div data-slot="close">{close}</div>}
    </div>
  )
}
