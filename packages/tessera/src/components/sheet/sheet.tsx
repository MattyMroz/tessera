'use client'

import { Drawer as BaseDrawer } from '@base-ui/react/drawer'
import { useState } from 'react'
import { Layer, LAYER_CONTENT } from '../../blocks/layer/layer'
import type { SurfaceProps } from '../../blocks/surface/surface'
import { Button, type ButtonProps } from '../button/button'
import type { DialogProps } from '../dialog/dialog'
import { DialogWindow } from '../dialog/dialog-window'
import { followSwipe, type SwipeWay } from './sheet-drive'

export const SHEET_SIDES = ['right', 'left', 'bottom'] as const

export type SheetProps = Omit<DialogProps, 'width'> & {
  readonly side?: (typeof SHEET_SIDES)[number] | undefined
  readonly width?: Extract<SurfaceProps['width'], 'side' | 'narrow' | 'medium' | 'wide'> | undefined
}

export type SheetCloseProps = ButtonProps

export function Sheet({ trigger, side, open, defaultOpen, onOpenChange, width, ...words }: SheetProps) {
  const [way, setWay] = useState<SwipeWay>('down')
  const follow = (panel: HTMLElement | null): (() => void) | undefined => (panel ? followSwipe(panel, setWay) : undefined)
  return (
    <BaseDrawer.Root open={open} defaultOpen={defaultOpen} onOpenChange={(next) => onOpenChange?.(next)} swipeDirection={way}>
      {trigger && <BaseDrawer.Trigger render={trigger} />}
      <BaseDrawer.Portal>
        <BaseDrawer.Backdrop render={<Layer place="side" scrim />} />
        <BaseDrawer.Viewport render={<Layer place="side" side={side ?? 'right'} />}>
          <BaseDrawer.Popup {...LAYER_CONTENT} ref={follow}>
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
