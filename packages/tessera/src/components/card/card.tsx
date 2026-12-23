'use client'

import type { ElementType, ReactNode } from 'react'
import { useLinkTag } from '../../behavior/link-scope'
import { useOff } from '../../behavior/off-scope'
import { PRESSED } from '../../blocks/cell/cell'
import { BARE, isFilled, type NativeProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { Message } from '../../blocks/message/message'
import { ring } from '../../blocks/ring/ring'
import { Surface, type SurfaceProps } from '../../blocks/surface/surface'
import { Text } from '../../blocks/text/text'
import { wrapWords } from '../../blocks/text/words'
import { Heading, type HeadingProps } from '../heading/heading'

export const CARD_TAGS = ['div', 'section', 'article', 'aside', 'li', 'figure', 'form'] as const

type CardTag = (typeof CARD_TAGS)[number]

type CardOwn = Pick<SurfaceProps, 'mode' | 'accent' | 'size' | 'media'> & {
  readonly title?: ReactNode
  readonly description?: ReactNode
  readonly children?: ReactNode
}

type Leading = { readonly level?: HeadingProps['level'] | undefined }

type Holding = Leading & { readonly action?: ReactNode; readonly actions?: ReactNode; readonly disabled?: undefined }

type Pressed = { readonly action?: undefined; readonly actions?: undefined }

type LinkOwn = CardOwn & Pressed & Leading & { readonly as: 'a'; readonly href: string; readonly disabled?: undefined }

type ButtonOwn = CardOwn & Pressed & { readonly as: 'button'; readonly level?: undefined; readonly disabled?: boolean | undefined }

type TagProps = { [Tag in CardTag]: NativeProps<Tag, CardOwn & Holding & { readonly as: Tag }> }[CardTag]

export type CardProps = NativeProps<'div', CardOwn & Holding & { readonly as?: undefined }> | TagProps | NativeProps<'a', LinkOwn> | NativeProps<'button', ButtonOwn>

export function Card({ as, title, level, description, action, actions, disabled, children, ...rest }: CardProps) {
  const link = useLinkTag()
  const isOff = useOff(disabled)
  const isButton = as === 'button'
  const isPressed = isButton || as === 'a'
  const tag: ElementType = as === 'a' ? link : (as ?? 'div')
  return (
    <Surface
      {...(isButton && { type: 'button', disabled: isOff, 'aria-disabled': isOff ? true : undefined })}
      {...rest}
      {...BARE}
      {...(isPressed && { ...ring('around'), ...PRESSED })}
      as={tag}
      level={isPressed ? 'flat' : 'card'}
    >
      {[title, description, action].some(isFilled) && (
        <Message
          title={isFilled(title) && (isButton ? <Text as="p" kind="title">{title}</Text> : <Heading level={level ?? 3}>{title}</Heading>)}
          description={
            isFilled(description) && (
              <Text as="p" quiet>
                {description}
              </Text>
            )
          }
          close={action}
        />
      )}
      {wrapWords(children)}
      {isFilled(actions) && (
        <Group align="end" below="side">
          {actions}
        </Group>
      )}
    </Surface>
  )
}
