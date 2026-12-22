import type { ComponentProps, ReactNode } from 'react'
import type { RoleFact, RoleLook } from './color-facts'
import { Painted } from './paint'

// ── Constants ─────────────────────────────────────────────────────────────────

export const HAIRLINE = { '--_hairline': '0 0 0 var(--ts-shape-stroke) var(--ts-color-separator)' } as const

export const PAINTED_WITH: Readonly<Record<RoleLook, string>> = { plane: 'background-color', fill: 'background-color', line: 'background-color', ink: 'color', code: 'color' }

// ── Looks ─────────────────────────────────────────────────────────────────────

export type LookProps = Pick<RoleFact, 'look' | 'name'> & Omit<ComponentProps<'span'>, 'style' | 'className' | 'children'>

export function Look({ look, name, ...span }: LookProps) {
  const variable = `--ts-color-${name}` as const
  if (look === 'plane') return <Painted {...span} className="block size-full" paint={{ background: variable }} />
  if (look === 'line') return <Painted {...span} className="block h-px w-6" paint={{ background: variable }} />
  if (look === 'fill') return <Painted {...span} className="block size-5" paint={{ background: variable, borderRadius: '--ts-space-card', boxShadow: '--ts-depth-raised-shadow' }} />
  return (
    <Painted {...span} data-recipe={look === 'code' ? 'code' : 'text'} data-variant={look === 'code' ? undefined : 'title'} paint={{ color: variable }}>
      Aa
    </Painted>
  )
}

export function Ground({ on = 'background', children }: { readonly on?: string | undefined; readonly children: ReactNode }) {
  return (
    <Painted className="grid size-full place-items-center" paint={{ background: `--ts-color-${on}` }}>
      {children}
    </Painted>
  )
}
