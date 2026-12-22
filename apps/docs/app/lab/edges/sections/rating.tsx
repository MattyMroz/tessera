'use client'

import { Button } from '@mattymroz/tessera/button'
import { Input } from '@mattymroz/tessera/input'
import { Rating } from '@mattymroz/tessera/rating'
import Heart from 'lucide-react/icons/heart'
import { Edge, LONG } from '../edge'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const WORDS = ['None', 'Poor', 'Fair', 'Good', 'Great', LONG]

const stars = (value: number, count: number): string => `${value} of ${count} stars`

export function RatingEdge() {
  return (
    <Edge data-edge-component="rating" title="Rating">
      {SIZES.map((size) => (
        <div key={size} className="flex w-full flex-wrap items-center gap-inset">
          <Rating size={size} aria-label={`Rating ${size}`} valueLabel={stars} defaultValue={3} />
          <Button size={size}>{size}</Button>
          <span className="flex min-w-16 flex-1">
            <Input size={size} aria-label={`Field ${size}`} defaultValue={size} />
          </span>
        </div>
      ))}
      {SIZES.map((size) => (
        <Rating key={size} variant="tiles" size={size} aria-label={`Tiles ${size}`} halves valueLabel={stars} defaultValue={2.5} />
      ))}
      <Rating variant="tiles" aria-label="Tiles invalid" aria-invalid valueLabel={stars} />
      <Rating variant="tiles" aria-label="Tiles disabled" disabled valueLabel={stars} defaultValue={2} />
      <Rating aria-label="Long word" words={WORDS} valueLabel={stars} defaultValue={5} />
      <Rating aria-label="Empty" valueLabel={stars} />
      <Rating aria-label="One" count={1} icon={<Heart />} valueLabel={stars} defaultValue={1} />
      <Rating aria-label="Ten" count={10} halves valueLabel={stars} defaultValue={6.5} />
      <Rating aria-label="Ten large" size="xl" count={10} valueLabel={stars} defaultValue={6} />
      <Rating aria-label="Disabled" disabled valueLabel={stars} defaultValue={3} />
      <Rating aria-label="Invalid" aria-invalid valueLabel={stars} />
      {[0, 0.1, 2.5, 4.3, 4.9, 5].map((value) => (
        <Rating key={value} readOnly size="sm" value={value} valueLabel={stars} />
      ))}
    </Edge>
  )
}
