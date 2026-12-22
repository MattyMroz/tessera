'use client'

import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Carousel } from '@mattymroz/tessera/carousel'
import { Text } from '@mattymroz/tessera/text'
import FileText from 'lucide-react/icons/file-text'
import { useId, type ComponentProps } from 'react'
import { Edge, LONG } from '../edge'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const FEW = ['First', 'A', LONG] as const
const MANY = Array.from({ length: 30 }, (_, index) => `Slide ${index + 1}`)

const placed = (at: number, count: number): string => `${at} of ${count}`

function Slides({ name, ...props }: { readonly name: string } & Omit<ComponentProps<typeof Carousel>, 'aria-label' | 'previousLabel' | 'nextLabel' | 'placeLabel'>) {
  const id = useId()
  return <Carousel {...props} aria-label={`${name} ${id}`} previousLabel="Previous" nextLabel="Next" placeLabel={placed} />
}

function tile(text: string) {
  return (
    <Card key={text}>
      <CardHeader level={3} title={text} description={text} />
    </Card>
  )
}

export function CarouselEdge() {
  return (
    <Edge data-edge-component="carousel" title="Carousel">
      {SIZES.map((size) => (
        <Slides key={size} name={`Dots ${size}`} size={size} variant="single">
          {FEW.map(tile)}
        </Slides>
      ))}
      <Slides name="Neighbours" variant="focus">
        {FEW.map(tile)}
      </Slides>
      <Slides name="Many" variant="focus">
        {MANY.map(tile)}
      </Slides>
      <Slides name="Row" title={<Text variant="label">{LONG}</Text>} indicator="count">
        {MANY.map((text) => (
          <div key={text} className="w-40">
            {tile(text)}
          </div>
        ))}
      </Slides>
      <Slides name="Thumbs" variant="single" thumbs={MANY.map((text) => <FileText key={text} aria-hidden="true" />)}>
        {MANY.map(tile)}
      </Slides>
      <Slides name="One slide" title={<Text variant="label">One slide</Text>}>
        {tile('Only one')}
      </Slides>
    </Edge>
  )
}
