'use client'

import type { ComponentProps, ReactNode } from 'react'
import type { Unstyled } from '../../parts/unstyled'

export const DESCRIPTION_LIST_LAYOUTS = ['columns', 'ends', 'stacked'] as const

export type DescriptionListLayout = (typeof DESCRIPTION_LIST_LAYOUTS)[number]

export type DescriptionListProps = Unstyled<ComponentProps<'dl'>, 'children'> & {
  readonly layout?: DescriptionListLayout
  readonly children: ReactNode
}

export type DescriptionItemProps = Unstyled<ComponentProps<'div'>, 'children'> & {
  readonly label: ReactNode
  readonly children: ReactNode
}

export function DescriptionList({ layout, children, ...props }: DescriptionListProps) {
  return (
    <dl {...props} data-component="description-list" data-recipe="description-list" data-variant={layout ?? 'columns'}>
      {children}
    </dl>
  )
}

export function DescriptionItem({ label, children, ...props }: DescriptionItemProps) {
  return (
    <div {...props} data-slot="pair">
      <dt data-slot="label">{label}</dt>
      <dd data-slot="value">{children}</dd>
    </div>
  )
}
