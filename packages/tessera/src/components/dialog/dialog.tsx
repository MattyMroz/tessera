'use client'

import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import type { ReactElement, ReactNode } from 'react'
import { Layer, LAYER_CONTENT } from '../../blocks/layer/layer'
import type { SurfaceProps } from '../../blocks/surface/surface'
import { Button, type ButtonProps } from '../button/button'
import { DialogWindow } from './dialog-window'

export type DialogProps = {
  readonly trigger?: ReactElement | undefined
  readonly title: ReactNode
  readonly description?: ReactNode
  readonly actions?: ReactNode
  readonly closeLabel: string
  readonly width?: Extract<SurfaceProps['width'], 'narrow' | 'medium' | 'wide'> | undefined
  readonly open?: boolean | undefined
  readonly defaultOpen?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
  readonly children?: ReactNode
}

export type DialogCloseProps = ButtonProps

export function Dialog({ trigger, open, defaultOpen, onOpenChange, width, ...words }: DialogProps) {
  return (
    <BaseDialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={(next) => onOpenChange?.(next)}>
      {trigger && <BaseDialog.Trigger render={trigger} />}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop render={<Layer place="center" scrim />} />
        <BaseDialog.Viewport render={<Layer place="center" />}>
          <BaseDialog.Popup {...LAYER_CONTENT}>
            <DialogWindow {...words} parts={BaseDialog} level="window" width={width ?? 'medium'} />
          </BaseDialog.Popup>
        </BaseDialog.Viewport>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  )
}

export function DialogClose(props: DialogCloseProps) {
  return <BaseDialog.Close render={<Button {...props} />} />
}
