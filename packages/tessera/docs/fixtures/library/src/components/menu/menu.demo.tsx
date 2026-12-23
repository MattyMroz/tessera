'use client'

import { useState, type ReactNode } from 'react'
import { Button } from '../button/button'
import { Menu, MenuItem, MenuLine, type MenuProps } from './menu'

const NAMES = ['Rename', 'Duplicate'] as const
const LAST = 'Delete'
const trigger = <Button>Page</Button>

type Name = (typeof NAMES)[number]

const labelOf = (name: Name): string => `${name} the page`

export function Preview() {
  const [done, setDone] = useState<Name>('Rename')
  return (
    <Menu trigger={<Button>{done}</Button>}>
      {NAMES.map((name) => (
        <MenuItem key={name} onSelect={() => setDone(name)}>
          {labelOf(name)}
        </MenuItem>
      ))}
      <MenuLine />
    </Menu>
  )
}

export function Short({ children }: Pick<MenuProps, 'children'>): ReactNode {
  return <Menu trigger={trigger}>{children ?? LAST}</Menu>
}
