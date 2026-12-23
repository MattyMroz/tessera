'use client'

import type { ElementType, ReactNode } from 'react'
import { BARE, isFilled, type PolymorphicProps } from '../../blocks/cell/native'
import { Group } from '../../blocks/group/group'
import { Message } from '../../blocks/message/message'
import { Surface, type SurfaceProps } from '../../blocks/surface/surface'
import { Text } from '../../blocks/text/text'
import { wrapWords } from '../../blocks/text/words'
import { Heading, type HeadingProps } from '../heading/heading'

type CardOwn = Pick<SurfaceProps, 'mode' | 'accent' | 'size' | 'media'> & {
  readonly title?: ReactNode
  readonly level?: HeadingProps['level'] | undefined
  readonly description?: ReactNode
  readonly action?: ReactNode
  readonly actions?: ReactNode
  readonly children?: ReactNode
}

export type CardProps<Tag extends ElementType = 'div'> = PolymorphicProps<Tag, CardOwn>

export function Card<Tag extends ElementType = 'div'>(props: CardProps<Tag>) {
  const { as, title, level, description, action, actions, children, ...rest } = props
  const tag: ElementType = as ?? 'div'
  return (
    <Surface {...rest} {...BARE} as={tag} level="card">
      {[title, description, action].some(isFilled) && (
        <Message
          title={isFilled(title) && <Heading level={level ?? 3}>{title}</Heading>}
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
