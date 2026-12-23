import type { ComponentPropsWithRef, CSSProperties, ElementType } from 'react'

type Appearance = 'className' | 'style' | 'color' | 'title'

export type NativeProps<Tag extends ElementType, Own> = Own & Omit<ComponentPropsWithRef<Tag>, keyof Own | Appearance>

export type PolymorphicProps<Tag extends ElementType, Own> = { readonly as?: Tag | undefined } & NativeProps<Tag, Own>

export function flag(on: boolean | undefined): '' | undefined {
  return on ? '' : undefined
}

export function writeAxes(axes: Readonly<Record<string, number | string | undefined>>): CSSProperties {
  const written = Object.entries(axes).flatMap(([axis, value]) => (value === undefined ? [] : [[`--ts-axis-${axis}`, value] as const]))
  return Object.fromEntries(written)
}
