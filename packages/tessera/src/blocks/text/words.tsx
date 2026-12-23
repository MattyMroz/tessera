import { Children, type ReactNode } from 'react'
import { isFilled } from '../cell/native'
import { Text } from './text'

export function wrapWords(content: ReactNode): ReactNode {
  const parts = Children.toArray(content).filter(isFilled)
  return parts.length > 0 && parts.every((part) => typeof part !== 'object') ? <Text as="p">{content}</Text> : content
}
