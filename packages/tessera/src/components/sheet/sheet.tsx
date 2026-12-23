'use client'

import { Drawer as BaseDrawer } from '@base-ui/react/drawer'
import { useState, type ReactElement, type ReactNode } from 'react'
import { useWindow } from '../../behavior/use-window'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Layer, LAYER_CONTENT } from '../../blocks/layer/layer'
import type { SurfaceProps } from '../../blocks/surface/surface'
import { Button } from '../button/button'
import { DialogWindow, type WindowCloseProps, type WindowOwn } from '../dialog/dialog-window'
import { followSwipe, type SwipeWay } from './sheet-drive'

export const SHEET_SIDES = ['right', 'left', 'bottom'] as const

type SheetOwn = WindowOwn & {
  readonly trigger?: ReactElement | undefined
  readonly side?: (typeof SHEET_SIDES)[number] | undefined
  readonly title: ReactNode
  readonly closeLabel: string
  readonly width?: Extract<SurfaceProps['width'], 'side' | 'narrow' | 'medium' | 'wide'> | undefined
}

export type SheetProps = NativeProps<'button', SheetOwn>

export type SheetCloseProps = WindowCloseProps

export function Sheet(props: SheetProps) {
  const { trigger, side, open, defaultOpen, onOpenChange, title, description, actions, closeLabel, width, onSubmit, children, ...rest } = props
  const words = { title, description, actions, closeLabel, onSubmit, children }
  const part = useWindow()
  const [way, setWay] = useState<SwipeWay>('down')
  const follow = (panel: HTMLElement | null): (() => void) | undefined => (panel ? followSwipe(panel, setWay) : undefined)
  return (
    <BaseDrawer.Root open={open} defaultOpen={defaultOpen} onOpenChange={(next) => onOpenChange?.(next)} swipeDirection={way}>
      {trigger && <BaseDrawer.Trigger {...rest} {...BARE} render={trigger} />}
      <BaseDrawer.Portal>
        <BaseDrawer.Backdrop render={<Layer place="side" scrim />} />
        <BaseDrawer.Viewport render={<Layer place="side" side={side ?? 'right'} />}>
          <BaseDrawer.Popup {...LAYER_CONTENT} {...part} render={<div ref={follow} />}>
            <BaseDrawer.Content render={<DialogWindow {...words} parts={BaseDrawer} level="window" width={width ?? 'medium'} />} />
          </BaseDrawer.Popup>
        </BaseDrawer.Viewport>
      </BaseDrawer.Portal>
    </BaseDrawer.Root>
  )
}

export function SheetClose(props: SheetCloseProps) {
  return <BaseDrawer.Close render={<Button {...props} />} />
}
