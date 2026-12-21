'use client'

import { Radio as BaseRadio } from '@base-ui/react/radio'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import type { InstanceValues } from '../../parts/instance'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'

// ── Types ─────────────────────────────────────────────────────────────────────

export const SWATCH_SHAPES = ['round', 'square'] as const

export type SwatchShape = (typeof SWATCH_SHAPES)[number]

export type SwatchGroupProps = {
  readonly 'aria-label': string
  readonly value?: string
  readonly defaultValue?: string
  readonly onValueChange?: (value: string) => void
  readonly shape?: SwatchShape
  readonly size?: Choices['size']
  readonly sliding?: Choices['sliding']
  readonly children: ReactNode
}

export type SwatchProps = {
  readonly value: string
  readonly color: string
  readonly 'aria-label': string
  readonly disabled?: boolean
}

const ITEM = "[role='radio']"

// ── Swatches ──────────────────────────────────────────────────────────────────

export function SwatchGroup({ 'aria-label': label, value, defaultValue, onValueChange, shape, size, sliding, children }: SwatchGroupProps) {
  const [own, setOwn] = useState(defaultValue)
  const chosen = value ?? own
  const root = useRef<HTMLDivElement>(null)
  const active = usePill({ axis: 'x', items: ITEM })
  const hover = usePill({ axis: 'x', items: ITEM, hover: true })

  useLayoutEffect(() => {
    const swatch = root.current?.querySelector<HTMLElement>(`${ITEM}[aria-checked='true']`) ?? null
    active.select(swatch, null)
    hover.select(null, swatch)
  }, [active, hover, chosen])

  return (
    <BaseRadioGroup<string | undefined>
      ref={composeRefs(root, active.container, hover.container)}
      aria-label={label}
      value={chosen}
      onValueChange={(next) => {
        if (next === undefined) return
        setOwn(next)
        onValueChange?.(next)
      }}
      data-component="swatch"
      data-shape={shape ?? 'round'}
      data-size={size}
      data-sliding={sliding}
    >
      <Pill variant="hover" pill={hover.pill} />
      <Pill variant="active" pill={active.pill} />
      {children}
    </BaseRadioGroup>
  )
}

export function Swatch({ value, color, 'aria-label': label, disabled }: SwatchProps) {
  return (
    <BaseRadio.Root value={value} aria-label={label} disabled={disabled ?? false} data-recipe="control" data-variant="ghost" data-focus="inset">
      <span data-slot="icon">
        <span data-recipe="swatch" style={{ '--ts-i-color': color } satisfies InstanceValues as CSSProperties} />
      </span>
    </BaseRadio.Root>
  )
}
