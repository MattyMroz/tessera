'use client'

import type { ComponentProps, ReactNode } from 'react'
import type { Unstyled } from '../../parts/unstyled'

export type TableProps = Unstyled<ComponentProps<'table'>, 'children' | 'aria-label'> & {
  readonly 'aria-label': string
  readonly children: ReactNode
}

export function Table({ children, ...props }: TableProps) {
  return (
    <div data-recipe="table" data-surface="" data-inset="card-small" tabIndex={0} role="region" aria-label={props['aria-label']} data-focus="outer">
      <table {...props} data-slot="grid">
        {children}
      </table>
    </div>
  )
}

export function TableHead(props: Unstyled<ComponentProps<'thead'>>) {
  return <thead {...props} data-slot="head" />
}

export function TableBody(props: Unstyled<ComponentProps<'tbody'>>) {
  return <tbody {...props} data-slot="body" />
}

export function TableRow(props: Unstyled<ComponentProps<'tr'>>) {
  return <tr {...props} data-slot="row" />
}

export function TableHeader({ scope, numeric, ...props }: Unstyled<ComponentProps<'th'>> & { readonly numeric?: boolean }) {
  return <th {...props} scope={scope ?? 'col'} data-slot="column" data-numeric={numeric ? '' : undefined} />
}

export function TableCell({ numeric, ...props }: Unstyled<ComponentProps<'td'>> & { readonly numeric?: boolean }) {
  return <td {...props} data-slot="cell" data-numeric={numeric ? '' : undefined} />
}
