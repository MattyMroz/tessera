'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions } from '@mattymroz/tessera/card'
import { Counter } from '@mattymroz/tessera/counter'
import { NumberField } from '@mattymroz/tessera/number-field'
import { Text } from '@mattymroz/tessera/text'
import Heart from 'lucide-react/icons/heart'
import { useState } from 'react'

const price = new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR' })
const PRICE_OF_PAGE = 1.25

export function Preview() {
  const [pages, setPages] = useState(1279)
  return (
    <div className="w-72">
      <Card>
        <Text variant="description">Pages translated</Text>
        <span data-recipe="text" data-variant="display">
          <Counter value={pages} format={(value) => value.toLocaleString('en')} />
        </span>
        <CardActions>
          <Button onClick={() => setPages(pages - 24)}>Take back 24</Button>
          <Button variant="solid" onClick={() => setPages(pages + 24)}>
            Add 24
          </Button>
        </CardActions>
      </Card>
    </div>
  )
}

export function Rolling() {
  const [likes, setLikes] = useState(98)
  return (
    <Button variant="soft" icon={<Heart />} onClick={() => setLikes(likes + 1)}>
      <Counter value={likes} />
    </Button>
  )
}

export function AtOnce() {
  const [likes, setLikes] = useState(98)
  return (
    <div data-motion="off">
      <Button variant="soft" icon={<Heart />} onClick={() => setLikes(likes + 1)}>
        <Counter value={likes} />
      </Button>
    </div>
  )
}

export function Bill() {
  const [pages, setPages] = useState(18)
  return (
    <div className="flex w-full max-w-72 items-center justify-between gap-card">
      <NumberField aria-label="Pages" variant="stepper" stepLabels={['One page less', 'One page more']} value={pages} onValueChange={(value) => setPages(value ?? 0)} min={1} max={400} />
      <Text variant="label">
        <Counter value={pages * PRICE_OF_PAGE} format={price.format} />
      </Text>
    </div>
  )
}
