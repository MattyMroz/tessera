'use client'

import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import type { ReactElement, ReactNode } from 'react'
import { useWindow } from '../../behavior/use-window'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Layer, LAYER_CONTENT } from '../../blocks/layer/layer'
import type { SurfaceProps } from '../../blocks/surface/surface'
import { Button } from '../button/button'
import { DialogWindow, type WindowCloseProps, type WindowOwn } from './dialog-window'

type DialogOwn = WindowOwn & {
  readonly trigger?: ReactElement | undefined
  readonly title: ReactNode
  readonly closeLabel: string
  readonly width?: Extract<SurfaceProps['width'], 'narrow' | 'medium' | 'wide'> | undefined
}

export type DialogProps = NativeProps<'button', DialogOwn>

export type DialogCloseProps = WindowCloseProps

export function Dialog(props: DialogProps) {
  const { trigger, open, defaultOpen, onOpenChange, title, description, actions, closeLabel, width, onSubmit, children, ...rest } = props
  const words = { title, description, actions, closeLabel, onSubmit, children }
  const part = useWindow()
  return (
    <BaseDialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={(next) => onOpenChange?.(next)}>
      {trigger && <BaseDialog.Trigger {...rest} {...BARE} render={trigger} />}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop render={<Layer place="center" scrim />} />
        <BaseDialog.Viewport render={<Layer place="center" />}>
          <BaseDialog.Popup {...LAYER_CONTENT} {...part}>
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
