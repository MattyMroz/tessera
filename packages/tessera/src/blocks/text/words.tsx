import { Children, type ReactNode } from 'react'
import { isFilled } from '../cell/native'
import { Text } from './text'

export function isWords(content: ReactNode): boolean {
  const parts = Children.toArray(content).filter(isFilled)
  return parts.length > 0 && parts.every((part) => typeof part !== 'object')
}

export function wrapWords(content: ReactNode): ReactNode {
  return isWords(content) ? <Text as="p">{content}</Text> : content
}
