'use client'

import { Popover as BasePopover } from '@base-ui/react/popover'
import type { ReactElement, ReactNode } from 'react'
import { useAnchor } from '../../behavior/anchor'
import { useWindow } from '../../behavior/use-window'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Layer, LAYER_CONTENT } from '../../blocks/layer/layer'
import type { SurfaceProps } from '../../blocks/surface/surface'
import { Button } from '../button/button'
import { DialogWindow, type WindowCloseProps, type WindowOwn } from '../dialog/dialog-window'

type PopoverName = { readonly title: ReactNode; readonly label?: undefined } | { readonly title?: undefined; readonly label: string }

type PopoverOwn = WindowOwn &
  PopoverName & {
    readonly trigger: ReactElement
    readonly closeLabel?: string | undefined
    readonly width?: Extract<SurfaceProps['width'], 'side' | 'narrow' | 'medium'> | undefined
  }

type PopoverPopupProps = Pick<PopoverOwn, 'title' | 'label' | 'description' | 'actions' | 'closeLabel' | 'width' | 'onSubmit' | 'children'>

export type PopoverProps = NativeProps<'button', PopoverOwn>

export type PopoverCloseProps = WindowCloseProps

export function Popover(props: PopoverProps) {
  const { trigger, open, defaultOpen, onOpenChange, title, label, description, actions, closeLabel, width, onSubmit, children, ...rest } = props
  return (
    <BasePopover.Root open={open} defaultOpen={defaultOpen} onOpenChange={(next) => onOpenChange?.(next)}>
      <BasePopover.Trigger {...rest} {...BARE} render={trigger} />
      <BasePopover.Portal>
        <PopoverPopup {...{ title, label, description, actions, closeLabel, width, onSubmit, children }} />
      </BasePopover.Portal>
    </BasePopover.Root>
  )
}

export function PopoverClose(props: PopoverCloseProps) {
  return <BasePopover.Close render={<Button {...props} />} />
}

function PopoverPopup({ label, width, ...words }: PopoverPopupProps) {
  const place = useAnchor('below')
  const part = useWindow()
  return (
    <BasePopover.Positioner {...place} render={<Layer place="anchor" />}>
      <BasePopover.Popup {...LAYER_CONTENT} {...part} aria-label={label}>
        <DialogWindow {...words} parts={BasePopover} level="popup" width={width ?? 'narrow'} />
      </BasePopover.Popup>
    </BasePopover.Positioner>
  )
}
