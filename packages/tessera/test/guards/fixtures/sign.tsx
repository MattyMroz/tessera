import type { ReactNode } from 'react'

export type SignProps = {
  readonly look: 'solid' | 'soft' | 'ghost'
  readonly tone?: 'danger' | 'success' | undefined
  readonly loud?: boolean | undefined
  readonly wrap?: boolean | undefined
  readonly lines?: number | 'all' | undefined
  readonly paint?: 'red' | `#${string}` | undefined
  readonly place?: 'center' | 'side' | undefined
  readonly size?: 'sm' | 'md' | 'lg' | 'xl' | undefined
  readonly shade?: 'dark' | undefined
  readonly icon?: ReactNode
  readonly corner?: ReactNode
  readonly title?: undefined
  readonly children?: ReactNode
}
