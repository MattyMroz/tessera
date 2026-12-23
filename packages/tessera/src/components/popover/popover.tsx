'use client'

import { Popover as BasePopover } from '@base-ui/react/popover'
import type { ReactElement, ReactNode } from 'react'
import { useAnchor } from '../../behavior/anchor'
import { Layer, LAYER_CONTENT } from '../../blocks/layer/layer'
import type { SurfaceProps } from '../../blocks/surface/surface'
import { Button, type ButtonProps } from '../button/button'
import { DialogWindow } from '../dialog/dialog-window'

type PopoverName = { readonly title: ReactNode; readonly label?: undefined } | { readonly title?: undefined; readonly label: string }

type PopoverWords = PopoverName & {
  readonly description?: ReactNode
  readonly actions?: ReactNode
  readonly closeLabel?: string | undefined
  readonly width?: Extract<SurfaceProps['width'], 'side' | 'narrow' | 'medium'> | undefined
  readonly children?: ReactNode
}

export type PopoverProps = PopoverWords & {
  readonly trigger: ReactElement
  readonly open?: boolean | undefined
  readonly defaultOpen?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
}

export type PopoverCloseProps = ButtonProps

export function Popover({ trigger, open, defaultOpen, onOpenChange, ...words }: PopoverProps) {
  return (
    <BasePopover.Root open={open} defaultOpen={defaultOpen} onOpenChange={(next) => onOpenChange?.(next)}>
      <BasePopover.Trigger render={trigger} />
      <BasePopover.Portal>
        <PopoverPopup {...words} />
      </BasePopover.Portal>
    </BasePopover.Root>
  )
}

export function PopoverClose(props: PopoverCloseProps) {
  return <BasePopover.Close render={<Button {...props} />} />
}

function PopoverPopup({ label, width, ...words }: PopoverWords) {
  const place = useAnchor('below')
  return (
    <BasePopover.Positioner {...place} render={<Layer place="anchor" />}>
      <BasePopover.Popup {...LAYER_CONTENT} aria-label={label}>
        <DialogWindow {...words} parts={BasePopover} level="popup" width={width ?? 'narrow'} />
      </BasePopover.Popup>
    </BasePopover.Positioner>
  )
}
