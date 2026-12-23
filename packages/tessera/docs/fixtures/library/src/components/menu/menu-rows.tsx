'use client'

import { Menu as Base } from '@base-ui/react/menu'
import type { ReactNode } from 'react'
import { Row } from '../../blocks/row/row'

type Does = { readonly onSelect: () => void } | { readonly href: string }

export type MenuItemProps = Does & {
  readonly children: string
  readonly icon?: ReactNode
  readonly shortcut?: string
}

export function MenuItem(props: MenuItemProps) {
  const { children, icon, shortcut } = props
  const content = (
    <Row icon={icon}>
      {children}
      {shortcut}
    </Row>
  )
  return 'href' in props ? <Base.LinkItem href={props.href}>{content}</Base.LinkItem> : <Base.Item onClick={props.onSelect}>{content}</Base.Item>
}

export function MenuLine() {
  return <Base.Separator />
}
