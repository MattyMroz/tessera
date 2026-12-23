'use client'

import type { ElementType } from 'react'
import { BARE } from '../../blocks/cell/native'
import { Group as GroupBlock, type GroupProps as GroupBlockProps } from '../../blocks/group/group'

export type GroupProps<Tag extends ElementType = 'div'> = GroupBlockProps<Tag>

export function Group<Tag extends ElementType = 'div'>(props: GroupProps<Tag>) {
  return <GroupBlock {...props} {...BARE} />
}
