'use client'

import type { ReactNode } from 'react'
import { AXES } from '../cell/axes'
import { isFilled, type NativeProps } from '../cell/native'

export const MESSAGE_FLOWS = AXES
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
  const isRow = flow === 'row'
  const commands = isFilled(actions) && <div data-slot="actions">{actions}</div>
  return (
    <div
      {...rest}
      data-block="message"
      data-flow={flow ?? 'column'}
      data-align={align ?? 'start'}
      data-start={isFilled(icon) ? 'icon' : undefined}
    >
      {isFilled(icon) && <span data-slot="icon">{icon}</span>}
      <div data-part="body">
        <div data-part="titles">
          {isFilled(title) && <div data-slot="title">{title}</div>}
          {isFilled(description) && <div data-slot="description">{description}</div>}
          {!isRow && commands}
        </div>
        {isRow && commands}
        {isFilled(close) && <div data-slot="close">{close}</div>}
      </div>
    </div>
  )
}
