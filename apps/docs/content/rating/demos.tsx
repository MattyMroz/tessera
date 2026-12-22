'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Field, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { Item, ItemList } from '@mattymroz/tessera/item'
import { Rating } from '@mattymroz/tessera/rating'
import Flame from 'lucide-react/icons/flame'
import Heart from 'lucide-react/icons/heart'
import { useState } from 'react'

const WORDS = ['Not rated', 'Poor', 'Fair', 'Good', 'Great', 'Excellent']
const stars = (value: number, count: number) => `${value} of ${count} stars`

export function Preview() {
  return (
    <div className="w-88 max-w-full">
      <Card>
        <CardHeader level={2} title="How was the translation?" description="Chapter 12, The harbour at night" />
        <Rating aria-label="Translation" size="xl" words={WORDS} valueLabel={stars} defaultValue={4} clearable />
        <CardActions>
          <Button variant="ghost">Not now</Button>
          <Button variant="solid">Send</Button>
        </CardActions>
      </Card>
    </div>
  )
}

export function Alone() {
  return <Rating aria-label="Translation" valueLabel={stars} defaultValue={3} />
}

export function WithWord() {
  return <Rating aria-label="Translation" words={WORDS} valueLabel={stars} defaultValue={3} />
}

export function Tiles() {
  return <Rating aria-label="Translation" variant="tiles" valueLabel={stars} defaultValue={3} />
}

const SERIES = [
  { name: 'The harbour at night', average: 4.8, ratings: '2,140 ratings' },
  { name: 'A letter without a sender', average: 4.3, ratings: '981 ratings' },
  { name: 'Low tide', average: 2.6, ratings: '57 ratings' },
] as const

export function Averages() {
  return (
    <div className="w-104 max-w-full">
      <ItemList variant="tiles" aria-label="Series">
        {SERIES.map(({ name, average, ratings }) => (
          <Item key={name} title={name} description={ratings} trail={<Rating readOnly size="sm" value={average} valueLabel={stars} />} />
        ))}
      </ItemList>
    </div>
  )
}

export function Halves() {
  const [rating, setRating] = useState<number | null>(3.5)
  return (
    <div className="flex items-center gap-group">
      <Rating aria-label="Drawings" halves clearable valueLabel={stars} value={rating} onValueChange={setRating} />
      <Button variant="soft" disabled={rating === null} onClick={() => setRating(null)}>
        Clear
      </Button>
    </div>
  )
}

export function OwnIcon() {
  return (
    <div className="flex flex-col gap-group">
      <Rating aria-label="Story" icon={<Heart />} words={['Not rated', 'Cold', 'Warm', 'Close', 'Dear', 'Loved']} valueLabel={(value, count) => `${value} of ${count} hearts`} defaultValue={5} />
      <Rating aria-label="Difficulty" count={3} icon={<Flame />} words={['Not rated', 'Easy', 'Medium', 'Hard']} valueLabel={(value, count) => `${value} of ${count} flames`} defaultValue={2} />
    </div>
  )
}

export function Required() {
  const [rating, setRating] = useState<number | null>(null)
  const [sent, setSent] = useState(false)
  const missing = sent && rating === null
  return (
    <div className="w-80 max-w-full">
      <Card container>
        <Field invalid={missing}>
          <FieldLabel>Your rating</FieldLabel>
          <Rating words={WORDS} valueLabel={stars} value={rating} onValueChange={setRating} />
          <FieldError match={missing}>Choose a number of stars.</FieldError>
        </Field>
        <CardActions>
          <Button variant="solid" onClick={() => setSent(true)}>
            Send
          </Button>
        </CardActions>
      </Card>
    </div>
  )
}
