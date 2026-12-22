'use client'

import type { RefCallback } from 'react'

export const PILL_VARIANTS = ['hover', 'raised', 'active', 'solid', 'line', 'folder', 'thumb'] as const

export type PillVariant = (typeof PILL_VARIANTS)[number]

export type PillProps = {
  readonly variant: PillVariant
  readonly fill?: true | null
  readonly on?: boolean
  readonly pill: RefCallback<HTMLElement>
}

function Foot() {
  return (
    <span data-slot="foot">
      <span data-slot="leg">
        <span data-slot="arc" />
      </span>
    </span>
  )
}

export function Pill({ variant, fill, on, pill }: PillProps) {
  return (
    <span
      ref={pill}
      data-recipe="indicator"
      data-variant={variant}
      data-fill={fill ? 'selected' : undefined}
      data-on={on ? '' : undefined}
      aria-hidden="true"
    >
      <span data-slot="body">
        <span data-slot="frame">
          <span data-slot="fill" />
        </span>
        {variant === 'folder' && <Foot />}
        {variant === 'folder' && <Foot />}
      </span>
    </span>
  )
}
