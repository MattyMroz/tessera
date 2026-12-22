'use client'

import { useId, useState, type ComponentProps, type CSSProperties, type ReactNode } from 'react'
import type { InstanceValues } from '../../parts/instance'
import type { Unstyled } from '../../parts/unstyled'
import { Button } from '../button/button'
import { watchCut } from './expandable-text-cut'

export type ExpandableTextProps = Unstyled<ComponentProps<'div'>, 'children'> & {
  readonly lines: number
  readonly moreLabel: string
  readonly lessLabel: string
  readonly defaultOpen?: boolean
  readonly children: ReactNode
}

export function ExpandableText({ lines, moreLabel, lessLabel, defaultOpen, children, ...props }: ExpandableTextProps) {
  const id = useId()
  const [open, setOpen] = useState(defaultOpen ?? false)
  const [cut, setCut] = useState(false)
  return (
    <div {...props} data-component="expandable-text" data-recipe="expandable-text">
      <div
        id={id}
        ref={(node) => watchCut(node, setCut)}
        data-slot="text"
        data-open={open ? '' : undefined}
        data-cut={cut && !open ? 'end' : undefined}
        style={{ '--ts-i-value': lines } satisfies InstanceValues as CSSProperties}
      >
        {children}
      </div>
      {(cut || open) && (
        <div data-slot="action">
          <Button size="sm" variant="soft" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
            {open ? lessLabel : moreLabel}
          </Button>
        </div>
      )}
    </div>
  )
}
