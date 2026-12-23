'use client'

import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import X from 'lucide-react/icons/x'
import type { ReactElement, ReactNode } from 'react'
import { isFilled } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { Layer, LAYER_CONTENT } from '../../blocks/layer/layer'
import { Message } from '../../blocks/message/message'
import { Surface, type SurfaceProps } from '../../blocks/surface/surface'
import { Text } from '../../blocks/text/text'
import { wrapWords } from '../../blocks/text/words'
import { View } from '../../blocks/view/view'
import { Button, type ButtonProps } from '../button/button'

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

export function Dialog({ trigger, open, defaultOpen, onOpenChange, ...content }: DialogProps) {
  return (
    <BaseDialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={(next) => onOpenChange?.(next)}>
      {trigger && <BaseDialog.Trigger render={trigger} />}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop render={<Layer place="center" scrim />} />
        <BaseDialog.Viewport render={<Layer place="center" />}>
          <BaseDialog.Popup {...LAYER_CONTENT}>
            <DialogWindow {...content} />
          </BaseDialog.Popup>
        </BaseDialog.Viewport>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  )
}

export function DialogClose(props: DialogCloseProps) {
  return <BaseDialog.Close render={<Button {...props} />} />
}

type DialogWindowProps = Pick<DialogProps, 'title' | 'description' | 'actions' | 'closeLabel' | 'width' | 'children'>

function DialogWindow({ title, description, actions, closeLabel, width, children }: DialogWindowProps) {
  return (
    <Surface level="window" width={width ?? 'medium'}>
      <Message
        title={<BaseDialog.Title render={<Text as="h2" kind="title" />}>{title}</BaseDialog.Title>}
        description={isFilled(description) && <BaseDialog.Description render={<Text as="p" quiet />}>{description}</BaseDialog.Description>}
        close={<BaseDialog.Close render={<Button variant="ghost" icon={<X />} label={closeLabel} />} />}
      />
      {isFilled(children) && (
        <View>
          <Group axis="column" gap="pad">
            {wrapWords(children)}
          </Group>
        </View>
      )}
      {isFilled(actions) && (
        <Group align="end" below="side">
          {actions}
        </Group>
      )}
    </Surface>
  )
}
