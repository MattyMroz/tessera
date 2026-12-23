'use client'

import X from 'lucide-react/icons/x'
import type { ComponentPropsWithRef, ComponentType, ReactElement, ReactNode } from 'react'
import { WindowScope } from '../../behavior/field-scope'
import { isFilled, type NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { Message } from '../../blocks/message/message'
import { Surface, type SurfaceProps } from '../../blocks/surface/surface'
import { Text } from '../../blocks/text/text'
import { wrapWords } from '../../blocks/text/words'
import { View } from '../../blocks/view/view'
import { Button, type ButtonProps } from '../button/button'

export type WindowOwn = {
  readonly description?: ReactNode
  readonly actions?: ReactNode
  readonly open?: boolean | undefined
  readonly defaultOpen?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
  readonly onSubmit?: ComponentPropsWithRef<'form'>['onSubmit']
  readonly type?: undefined
  readonly children?: ReactNode
}

type Closing<Props> = Props extends { readonly href: string | undefined } ? never : Omit<Props, 'href' | 'type'>

export type WindowCloseProps = Closing<ButtonProps>

type WindowPart = ComponentType<{ readonly render: ReactElement; readonly children?: ReactNode }>

type DialogWindowOwn = Pick<SurfaceProps, 'level' | 'width'> &
  Pick<WindowOwn, 'description' | 'actions' | 'onSubmit' | 'children'> & {
    readonly parts: { readonly Title: WindowPart; readonly Description: WindowPart; readonly Close: WindowPart }
    readonly title?: ReactNode
    readonly closeLabel?: string | undefined
  }

type DialogWindowProps = NativeProps<'div', DialogWindowOwn>

export function DialogWindow({ parts, title, description, actions, closeLabel, onSubmit, children, ...rest }: DialogWindowProps) {
  const { Title, Description, Close } = parts
  return (
    <WindowScope>
      <Surface {...rest} as={onSubmit ? 'form' : 'div'} onSubmit={onSubmit}>
        {[title, description, closeLabel].some(isFilled) && (
          <Message
            title={isFilled(title) && <Title render={<Text as="h2" kind="title" />}>{title}</Title>}
            description={isFilled(description) && <Description render={<Text as="p" quiet />}>{description}</Description>}
            close={closeLabel !== undefined && <Close render={<Button variant="ghost" icon={<X />} label={closeLabel} />} />}
          />
        )}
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
    </WindowScope>
  )
}
