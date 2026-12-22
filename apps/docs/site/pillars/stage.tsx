import type { ReactNode, Ref } from 'react'
import { Scope } from './paint'

const HEIGHTS = { small: 'min-h-32', medium: 'min-h-48', large: 'min-h-96' } as const

export type StageHeight = keyof typeof HEIGHTS

const STAGE = { 'data-recipe': 'surface', 'data-level': 'sunken', 'data-variant': 'stage' } as const

export function Stage({ height, children }: { readonly height?: StageHeight; readonly children: ReactNode }) {
  return (
    <div {...STAGE} className={`overflow-hidden ${HEIGHTS[height ?? 'medium']}`}>
      {children}
    </div>
  )
}

export function DrawingBoard({ ref, children }: { readonly ref?: Ref<HTMLDivElement>; readonly children: ReactNode }) {
  return (
    <div {...STAGE} className={`relative h-full p-0 ${HEIGHTS.large}`}>
      <Scope ref={ref} className="absolute -inset-px overflow-hidden" paint={{ borderRadius: '--ts-space-card', cornerShape: '--ts-shape-corner' }}>
        {children}
      </Scope>
    </div>
  )
}
