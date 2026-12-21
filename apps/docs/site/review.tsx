'use client'

import { Button } from '@mattymroz/tessera/button'
import { Input } from '@mattymroz/tessera/input'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { useSyncExternalStore } from 'react'

// ── Types ─────────────────────────────────────────────────────────────────────

export type Verdict = 'open' | 'accepted' | 'fix'

export type Review = { readonly verdict: Verdict; readonly variant?: string; readonly note?: string }

type Reviews = Readonly<Record<string, Review>>

const KEY = 'tessera-review'
const NONE: Reviews = {}
const OPEN: Review = { verdict: 'open' }

// ── Store ─────────────────────────────────────────────────────────────────────

const listeners = new Set<() => void>()
let reviews: Reviews | undefined

function read(): Reviews {
  if (reviews) return reviews
  try {
    reviews = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Reviews
  } catch {
    reviews = NONE
  }
  return reviews
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function save(name: string, review: Review): void {
  reviews = { ...read(), [name]: review }
  localStorage.setItem(KEY, JSON.stringify(reviews))
  listeners.forEach((listener) => listener())
}

export function useReviews(): Reviews {
  return useSyncExternalStore(subscribe, read, () => NONE)
}

// ── Controls ──────────────────────────────────────────────────────────────────

export type ReviewControlsProps = {
  readonly name: string
  readonly title: string
  readonly variants: readonly { readonly id: string; readonly title: string }[]
}

export function ReviewControls({ name, title, variants }: ReviewControlsProps) {
  const review = useReviews()[name] ?? OPEN
  return (
    <div className="flex flex-wrap items-center gap-group">
      <ToggleGroup aria-label={`Verdict on ${title}`} value={review.verdict} onValueChange={(verdict) => save(name, { ...review, verdict: verdict as Verdict })}>
        <ToggleGroupItem value="open">To review</ToggleGroupItem>
        <ToggleGroupItem value="accepted">Accepted</ToggleGroupItem>
        <ToggleGroupItem value="fix">Needs work</ToggleGroupItem>
      </ToggleGroup>
      {variants.map(({ id, title: label }) => (
        <Button key={id} hug variant={review.variant === id ? 'solid' : 'outline'} aria-pressed={review.variant === id} onClick={() => save(name, { ...review, variant: id })}>
          {`${id}. ${label}`}
        </Button>
      ))}
      <div className="min-w-48 flex-1">
        <Input aria-label={`Note on ${title}`} placeholder="What is wrong or right" value={review.note ?? ''} onChange={(event) => save(name, { ...review, note: event.currentTarget.value })} />
      </div>
    </div>
  )
}
