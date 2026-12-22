import { Badge } from '@mattymroz/tessera/badge'
import { Text } from '@mattymroz/tessera/text'
import type { ReactNode } from 'react'
import { Stage } from './stage'

export type Pair = { readonly why: string; readonly good: ReactNode; readonly bad: ReactNode }

const SIDES = {
  good: { label: 'Do', tone: 'success' },
  bad: { label: 'Don’t', tone: 'danger' },
} as const

function Side({ side, children }: { readonly side: keyof typeof SIDES; readonly children: ReactNode }) {
  const { label, tone } = SIDES[side]
  return (
    <div className="relative grid grid-cols-1">
      <Stage>
        <div className="flex w-full flex-col items-center pt-8 pb-group">{children}</div>
      </Stage>
      <div className="absolute top-card-small left-card-small">
        <Badge size="sm" tone={tone} dot>
          {label}
        </Badge>
      </div>
    </div>
  )
}

export function Pairs({ pairs }: { readonly pairs: readonly Pair[] }) {
  return (
    <ul className="flex flex-col gap-8">
      {pairs.map(({ why, good, bad }) => (
        <li key={why} className="flex flex-col gap-group">
          <div className="grid grid-cols-1 gap-card sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            <Side side="good">{good}</Side>
            <Side side="bad">{bad}</Side>
          </div>
          <Text as="p">{why}</Text>
        </li>
      ))}
    </ul>
  )
}
