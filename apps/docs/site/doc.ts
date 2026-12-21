import type { ComponentType } from 'react'

// ── Types ─────────────────────────────────────────────────────────────────────

export const GROUPS = ['Actions', 'Inputs', 'Navigation', 'Overlays', 'Display', 'Feedback', 'Layout'] as const

export type Group = (typeof GROUPS)[number]

export type Prop = {
  readonly name: string
  readonly type: string
  readonly default?: string
  readonly required?: boolean
  readonly text: string
}

export type Part = { readonly name: string; readonly text: string; readonly props: readonly Prop[] }

export type Example = { readonly demo: string; readonly title: string; readonly text: string }

export type Variant = {
  readonly id: string
  readonly demo: string
  readonly title: string
  readonly good: readonly string[]
  readonly bad: readonly string[]
  readonly pick?: true
}

export type ComponentDoc = {
  readonly name: string
  readonly title: string
  readonly group: Group
  readonly summary: string
  readonly use: readonly string[]
  readonly avoid: readonly string[]
  readonly examples: readonly Example[]
  readonly variants: readonly Variant[]
  readonly parts: readonly Part[]
  readonly keys: readonly (readonly [keys: string, action: string])[]
  readonly pillars: readonly string[]
}

export type Demos = Readonly<Record<string, ComponentType>> & { readonly Preview: ComponentType }

export type Page = { readonly doc: ComponentDoc; readonly demos: Demos }
