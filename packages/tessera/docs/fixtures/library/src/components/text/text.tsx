import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react'

type TextOwn<Tag extends ElementType> = {
  readonly as?: Tag
  readonly quiet?: boolean
  readonly children: ReactNode
}

export type TextProps<Tag extends ElementType = 'p'> = TextOwn<Tag> & Omit<ComponentPropsWithRef<Tag>, keyof TextOwn<Tag> | 'className' | 'style'>

export function Text<Tag extends ElementType = 'p'>({ as, quiet, children, ...rest }: TextProps<Tag>) {
  const Root: ElementType = as ?? 'p'
  return (
    <Root {...rest} data-quiet={quiet}>
      {children}
    </Root>
  )
}
