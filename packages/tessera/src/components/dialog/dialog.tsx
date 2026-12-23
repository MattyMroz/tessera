'use client'

import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import X from 'lucide-react/icons/x'
import { useRef, type ComponentPropsWithRef, type ReactElement, type ReactNode } from 'react'
import { WindowScope } from '../../behavior/field-scope'
import { findFirstField, OWN_FORM } from '../../behavior/window-form'
import { BARE, isFilled, type NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { Layer, LAYER_CONTENT } from '../../blocks/layer/layer'
import { Message } from '../../blocks/message/message'
import { Surface, type SurfaceProps } from '../../blocks/surface/surface'
import { Text } from '../../blocks/text/text'
import { wrapWords } from '../../blocks/text/words'
import { View } from '../../blocks/view/view'
import { Button, type ButtonProps } from '../button/button'

type DialogOwn = {
  readonly trigger?: ReactElement | undefined
  readonly title: ReactNode
  readonly description?: ReactNode
  readonly actions?: ReactNode
  readonly closeLabel: string
  readonly width?: Extract<SurfaceProps['width'], 'narrow' | 'medium' | 'wide'> | undefined
  readonly open?: boolean | undefined
  readonly defaultOpen?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
  readonly onSubmit?: ComponentPropsWithRef<'form'>['onSubmit']
  readonly type?: undefined
  readonly children?: ReactNode
}

export type DialogProps = NativeProps<'button', DialogOwn>

type Closing<Props> = Props extends { readonly href: string | undefined } ? never : Omit<Props, 'href' | 'type'>

export type DialogCloseProps = Closing<ButtonProps>

export function Dialog(props: DialogProps) {
  const { trigger, open, defaultOpen, onOpenChange, title, description, actions, closeLabel, width, onSubmit, children, ...rest } = props
  const popup = useRef<HTMLDivElement>(null)
  return (
    <BaseDialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={(next) => onOpenChange?.(next)}>
      {trigger && <BaseDialog.Trigger {...rest} {...BARE} render={trigger} />}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop render={<Layer place="center" scrim />} />
        <BaseDialog.Viewport render={<Layer place="center" />}>
          <BaseDialog.Popup ref={popup} {...LAYER_CONTENT} {...OWN_FORM} initialFocus={(way) => findFirstField(way, popup.current)}>
            <WindowScope>
              <DialogWindow {...{ title, description, actions, closeLabel, width, onSubmit, children }} />
            </WindowScope>
          </BaseDialog.Popup>
        </BaseDialog.Viewport>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  )
}

export function DialogClose(props: DialogCloseProps) {
  return <BaseDialog.Close render={<Button {...props} />} />
}

type DialogWindowProps = Pick<DialogOwn, 'title' | 'description' | 'actions' | 'closeLabel' | 'width' | 'onSubmit' | 'children'>

function DialogWindow({ title, description, actions, closeLabel, width, onSubmit, children }: DialogWindowProps) {
  return (
    <Surface as={onSubmit ? 'form' : 'div'} level="window" width={width ?? 'medium'} onSubmit={onSubmit}>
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
