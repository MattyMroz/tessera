'use client'

import { Button } from '@mattymroz/tessera/button'
import { Input } from '@mattymroz/tessera/input'
import { Popover, PopoverDescription, PopoverPopup, PopoverTitle, PopoverTrigger } from '@mattymroz/tessera/popover'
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

export type ReviewControlsProps = { readonly name: string; readonly title: string }

const VERDICTS: Readonly<Record<Verdict, string>> = { open: 'Not reviewed', accepted: 'Good', fix: 'Needs work' }

export function ReviewControls({ name, title }: ReviewControlsProps) {
  const review = useReviews()[name] ?? OPEN
  return (
    <div className="flex flex-wrap items-center gap-group">
      <ToggleGroup aria-label={`Verdict on ${title}`} value={review.verdict} onValueChange={(verdict) => save(name, { ...review, verdict: verdict as Verdict })}>
        {Object.entries(VERDICTS).map(([verdict, label]) => (
          <ToggleGroupItem key={verdict} value={verdict}>
            {label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="grid min-w-48 flex-1">
        <Input aria-label={`Note on ${title}`} placeholder="What is wrong or right" value={review.note ?? ''} onChange={(event) => save(name, { ...review, note: event.currentTarget.value })} />
      </div>
    </div>
  )
}

export function ReviewButton({ name, title }: ReviewControlsProps) {
  const review = useReviews()[name] ?? OPEN
  return (
    <Popover>
      <PopoverTrigger variant={review.verdict === 'open' ? 'outline' : 'soft'}>{review.verdict === 'open' ? 'Rate it' : VERDICTS[review.verdict]}</PopoverTrigger>
      <PopoverPopup>
        <PopoverTitle>{`Is ${title} good?`}</PopoverTitle>
        <PopoverDescription>The answer stays in this browser. The Review page collects all of them.</PopoverDescription>
        <ReviewControls name={name} title={title} />
      </PopoverPopup>
    </Popover>
  )
}

export function FavouriteButton({ name, variant }: { readonly name: string; readonly variant: string }) {
  const review = useReviews()[name] ?? OPEN
  const chosen = review.variant === variant
  return (
    <Button size="sm" hug variant={chosen ? 'solid' : 'outline'} aria-pressed={chosen} onClick={() => save(name, chosen ? { ...review, variant: '' } : { ...review, variant })}>
      {chosen ? 'My choice' : 'Choose this one'}
    </Button>
  )
}
