'use client'

import { Text } from '@mattymroz/tessera/text'
import { useRef } from 'react'
import { pixelsOf, shown } from '../shape/corners'
import { Stage } from '../stage'
import { useReading } from '../use-reading'
import { ROLES } from './roles'

function readRoles(host: HTMLElement): readonly string[] {
  return Array.from(host.querySelectorAll('[data-role]'), (sample) => `${shown(pixelsOf(sample, 'font-size'))} / ${shown(pixelsOf(sample, 'line-height'))}`)
}

export function TypePreview() {
  const host = useRef<HTMLUListElement>(null)
  const sizes = useReading(host, readRoles)
  return (
    <Stage height="large">
      <div className="@container w-full max-w-176 py-group">
        <ul ref={host} className="flex flex-col gap-6">
          {ROLES.map(({ variant, title, sample }, index) => (
            <li key={title} className="grid grid-cols-1 items-baseline gap-x-8 gap-y-inset @lg:grid-cols-[7rem_minmax(0,1fr)]">
              <span className="flex items-baseline justify-between gap-group @lg:flex-col @lg:justify-start @lg:gap-0">
                <Text variant="label">{title}</Text>
                <Text variant="description" numeric>
                  {sizes?.[index] ?? ''}
                </Text>
              </span>
              <span data-role={title} data-recipe="text" data-variant={variant}>
                {sample}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Stage>
  )
}
