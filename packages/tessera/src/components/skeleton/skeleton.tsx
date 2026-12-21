'use client'

import { createContext, type ComponentProps, type CSSProperties, type ReactNode } from 'react'
import type { InstanceValues } from '../../parts/instance'
import { useHost } from '../../parts/slot'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'

// ── Types ─────────────────────────────────────────────────────────────────────

export const SKELETON_VARIANTS = ['sweep', 'pulse'] as const

export type SkeletonVariant = (typeof SKELETON_VARIANTS)[number]

export type SkeletonProps = Unstyled<ComponentProps<'div'>, 'inert'> & {
  readonly loading: boolean
  readonly variant?: SkeletonVariant
}

export type SkeletonTextProps = { readonly lines?: number; readonly children?: ReactNode }

export type SkeletonCircleProps = { readonly size?: Choices['size']; readonly children?: ReactNode }

export type SkeletonBlockProps = { readonly children?: ReactNode }

type Region = { readonly loading: boolean }

const HOST = 'Skeleton'
const RegionContext = createContext<Region | null>(null)

// ── Region ────────────────────────────────────────────────────────────────────

export function Skeleton({ loading, variant, children, ...props }: SkeletonProps) {
  const sweeping = loading && variant !== 'pulse'
  return (
    <div {...props} inert={loading} data-component="skeleton" data-recipe="skeleton" data-variant={variant ?? 'sweep'} data-loading={loading ? '' : undefined}>
      <RegionContext value={{ loading }}>{children}</RegionContext>
      {sweeping && (
        <span data-slot="light" aria-hidden="true">
          <span data-slot="beam" />
        </span>
      )}
    </div>
  )
}

// ── Shapes ────────────────────────────────────────────────────────────────────

const ZERO_WIDTH_SPACE = '\u200b'

function Content({ children }: { readonly children: ReactNode }) {
  return <span data-slot="content">{children}</span>
}

function Lines({ count }: { readonly count: number }) {
  return Array.from({ length: count }, (_, index) => (
    <span key={index} data-slot="line">
      <span data-slot="bar" style={{ '--ts-i-value': count > 1 && index === count - 1 ? index / count : 1 } satisfies InstanceValues as CSSProperties}>
        {ZERO_WIDTH_SPACE}
      </span>
    </span>
  ))
}

export function SkeletonText({ lines, children }: SkeletonTextProps) {
  const { loading } = useHost(RegionContext, HOST, 'SkeletonText')
  if (children == null) return loading && <Lines count={lines ?? 1} />
  return (
    <span data-slot="text">
      <Content>{children}</Content>
    </span>
  )
}

export function SkeletonCircle({ size, children }: SkeletonCircleProps) {
  useHost(RegionContext, HOST, 'SkeletonCircle')
  return (
    <span data-slot="circle" data-size={size} data-empty={children == null ? '' : undefined}>
      <Content>{children}</Content>
    </span>
  )
}

export function SkeletonBlock({ children }: SkeletonBlockProps) {
  useHost(RegionContext, HOST, 'SkeletonBlock')
  return (
    <span data-slot="block" data-empty={children == null ? '' : undefined}>
      <Content>{children}</Content>
    </span>
  )
}
