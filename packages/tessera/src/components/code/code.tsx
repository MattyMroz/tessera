'use client'

import type { ComponentProps, ReactNode } from 'react'
import type { Unstyled } from '../../parts/unstyled'

export type CodeProps = Unstyled<ComponentProps<'code'>>

export type CodeBlockProps = Unstyled<ComponentProps<'pre'>, 'children' | 'title'> & {
  readonly title?: ReactNode
  readonly action?: ReactNode
  readonly children: ReactNode
}

export function Code(props: CodeProps) {
  return <code {...props} data-recipe="code" data-variant="inline" />
}

export function CodeBlock({ title, action, children, ...props }: CodeBlockProps) {
  return (
    <div data-component="code" data-recipe="code" data-variant="block" data-surface="" data-inset="card-small">
      {(title != null || action != null) && (
        <div data-slot="header">
          <span data-slot="title">{title}</span>
          {action}
        </div>
      )}
      <pre {...props} tabIndex={0} data-slot="content" data-focus="inset">
        {children}
      </pre>
    </div>
  )
}
