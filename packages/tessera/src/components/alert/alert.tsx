'use client'

import type { ReactNode } from 'react'
import { BARE, isFilled, type NativeProps } from '../../blocks/cell/native'
import { Mark, type MARK_TONES } from '../../blocks/mark/mark'
import { Message } from '../../blocks/message/message'
import { Surface } from '../../blocks/surface/surface'
import { Text } from '../../blocks/text/text'
import { SIGNS } from './signs'

type AlertOwn = {
  readonly tone?: (typeof MARK_TONES)[number] | undefined
  readonly icon?: ReactNode
  readonly title: ReactNode
  readonly description?: ReactNode
  readonly actions?: ReactNode
  readonly children?: undefined
}

export type AlertProps = NativeProps<'div', AlertOwn>

export function Alert({ tone, icon, title, description, actions, ...rest }: AlertProps) {
  const isDanger = tone === 'danger'
  const Sign = SIGNS[tone ?? 'info']
  return (
    <Surface role={isDanger ? 'alert' : 'status'} {...rest} {...BARE} level="flat" tone={isDanger ? tone : undefined}>
      <Message
        icon={
          <Mark look="icon" tone={tone} aria-hidden="true">
            {icon ?? <Sign />}
          </Mark>
        }
        title={
          <Text as="p" kind="label" tone={isDanger ? tone : undefined}>
            {title}
          </Text>
        }
        description={
          isFilled(description) && (
            <Text as="p" quiet={!isDanger}>
              {description}
            </Text>
          )
        }
        actions={actions}
      />
    </Surface>
  )
}
