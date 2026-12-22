'use client'

import { useState, type ComponentProps, type CSSProperties, type KeyboardEvent } from 'react'
import type { InstanceValues } from '../../parts/instance'
import type { Unstyled } from '../../parts/unstyled'
import { followEdge, isBackwards, shareAfterKey, WHOLE } from './image-compare-drag'

// ── Types ─────────────────────────────────────────────────────────────────────

export type ComparedImage = { readonly src: string; readonly alt: string; readonly label?: string }

export type ImageCompareProps = Unstyled<ComponentProps<'div'>, 'children' | 'aria-label'> & {
  readonly 'aria-label': string
  readonly before: ComparedImage
  readonly after: ComparedImage
  readonly variant?: 'slide' | 'hold'
  readonly defaultShare?: number
}

const SHOWING_KEYS = [' ', 'Enter']

// ── Compare ───────────────────────────────────────────────────────────────────

export function ImageCompare({ before, after, variant, defaultShare, 'aria-label': label, ...props }: ImageCompareProps) {
  const holds = variant === 'hold'
  const [share, setShare] = useState(defaultShare ?? WHOLE / (1 + 1))
  const [held, setHeld] = useState(false)
  const shown = holds ? (held ? WHOLE : 0) : share
  const place = shown / WHOLE

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    const next = shareAfterKey(event.key, share, isBackwards(event.currentTarget))
    if (next === undefined) return
    event.preventDefault()
    setShare(next)
  }
  const showBefore = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (!SHOWING_KEYS.includes(event.key)) return
    event.preventDefault()
    setHeld(event.type === 'keydown')
  }
  const slider = { ref: (node: HTMLDivElement | null) => followEdge(node, setShare), role: 'slider', 'aria-valuemin': 0, 'aria-valuemax': WHOLE, 'aria-valuenow': share, onKeyDown } as const
  const button = { role: 'button', 'aria-pressed': held, onPointerDown: () => setHeld(true), onPointerUp: () => setHeld(false), onPointerLeave: () => setHeld(false), onPointerCancel: () => setHeld(false), onKeyDown: showBefore, onKeyUp: showBefore, onBlur: () => setHeld(false) } as const

  return (
    <div
      {...props}
      {...(holds ? button : slider)}
      tabIndex={0}
      aria-label={label}
      data-component="image-compare"
      data-recipe="image-compare"
      data-variant={variant ?? 'slide'}
      data-surface=""
      data-focus="outer"
    >
      <img data-slot="after" src={after.src} alt={after.alt} draggable={false} />
      <span data-slot="window" style={{ '--ts-i-value': place } satisfies InstanceValues as CSSProperties}>
        <img data-slot="before" style={{ '--ts-i-value': place } satisfies InstanceValues as CSSProperties} src={before.src} alt={before.alt} draggable={false} />
      </span>
      {!holds && (
        <span data-slot="lane" aria-hidden="true" style={{ '--ts-i-value': place } satisfies InstanceValues as CSSProperties}>
          <span data-slot="edge" />
        </span>
      )}
      {before.label != null && <span data-slot="tag" data-side="before" data-shown={shown > 0 || undefined}>{before.label}</span>}
      {after.label != null && <span data-slot="tag" data-side="after" data-shown={shown < WHOLE || undefined}>{after.label}</span>}
    </div>
  )
}
