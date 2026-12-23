'use client'

import { createContext, useContext, type ComponentType, type ElementType, type ReactNode } from 'react'

export type LinkComponent = ComponentType<{ readonly href: string; readonly children?: ReactNode }>

type LinkScopeProps = { readonly link: LinkComponent | undefined; readonly children: ReactNode }

const LinkContext = createContext<ElementType>('a')

export function useLinkTag(): ElementType {
  return useContext(LinkContext)
}

export function LinkScope({ link, children }: LinkScopeProps) {
  const around = useLinkTag()
  return <LinkContext value={link ?? around}>{children}</LinkContext>
}
