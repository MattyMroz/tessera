import type { ElementType, ReactNode } from 'react'

export const ROW_TONES = ['neutral', 'danger'] as const

export type RowProps<Tag extends ElementType> = {
  readonly as?: Tag
  readonly icon?: ReactNode
  readonly children?: ReactNode
  readonly tone?: (typeof ROW_TONES)[number] | undefined
  readonly level?: number
  readonly head?: boolean
}

export const isRow = (block: string): boolean => block === 'row'

export function Row<Tag extends ElementType = 'div'>({ as, icon, children, tone, level, head }: RowProps<Tag>) {
  const Root: ElementType = as ?? 'div'
  return (
    <Root data-tone={tone ?? 'neutral'} data-level={level ?? 0} data-head={head ?? false}>
      {icon}
      {children}
    </Root>
  )
}
