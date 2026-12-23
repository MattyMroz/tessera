import type { ComponentPropsWithRef, CSSProperties, ElementType, ReactNode } from 'react'

type Appearance = 'className' | 'style' | 'color' | 'size' | 'title'

type OfFields = 'defaultChecked' | 'defaultValue'

type OneName<Own> = 'label' extends keyof Own ? { readonly 'aria-label'?: undefined } : unknown

type Axes = Readonly<Record<string, number | string | undefined>>

export type NativeProps<Tag extends ElementType, Own> = Own & OneName<Own> & Omit<ComponentPropsWithRef<Tag>, keyof Own | Appearance | OfFields>

export type PolymorphicProps<Tag extends ElementType, Own> = { readonly as?: Tag | undefined } & NativeProps<Tag, Own>

export const BARE = { className: undefined, style: undefined } as const

export function flag(on: boolean | undefined): '' | undefined {
  return on ? '' : undefined
}

export function isFilled(content: ReactNode): boolean {
  return content !== undefined && content !== null && content !== '' && typeof content !== 'boolean'
}

export function writeAxes(native: object, axes: Axes): { readonly style?: CSSProperties } {
  const given: unknown = Reflect.get(native, 'style')
  const written = Object.entries(axes).flatMap(([axis, value]) => (value === undefined ? [] : [[`--ts-axis-${axis}`, value] as const]))
  if (written.length === 0) return {}
  return { style: { ...(typeof given === 'object' ? given : {}), ...Object.fromEntries(written) } }
}
