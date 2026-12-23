import type { ReactNode } from 'react'
import { Text } from './text'

export function wrapWords(content: ReactNode): ReactNode {
  return typeof content === 'string' ? <Text as="p">{content}</Text> : content
}
