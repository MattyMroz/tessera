import { Bento, BentoItem } from '@mattymroz/tessera/bento'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'
import type { ReactNode } from 'react'
import type { Pair } from '../pairs'
import { Painted } from '../paint'

// ── Samples ───────────────────────────────────────────────────────────────────

const PLACES = [
  { name: 'Library', text: '128 books' },
  { name: 'Notes', text: '42 pages' },
  { name: 'Voices', text: '6 recordings' },
  { name: 'Archive', text: 'Since 2019' },
]

function Place({ name, text }: (typeof PLACES)[number]) {
  return (
    <Card>
      <CardHeader level={4} title={name} description={text} />
    </Card>
  )
}

function Fitted() {
  return (
    <div className="w-full max-w-80">
      <Bento>
        {PLACES.map((place) => (
          <BentoItem key={place.name}>
            <Place {...place} />
          </BentoItem>
        ))}
      </Bento>
    </div>
  )
}

function Squeezed() {
  return (
    <div className="grid w-full max-w-80 grid-cols-4 gap-group">
      {PLACES.map((place) => (
        <Place key={place.name} {...place} />
      ))}
    </div>
  )
}

function Beside({ columns }: { readonly columns: 'grid-cols-[8rem_minmax(0,1fr)]' | 'grid-cols-[4rem_minmax(0,1fr)]' }) {
  return (
    <div className={`grid w-full max-w-88 gap-group ${columns}`}>
      <Card>
        <CardHeader level={4} title="Chapters" description="12 of them" />
      </Card>
      <Card>
        <CardHeader level={4} title="Winter light" description="24 pages, translated on Monday" />
      </Card>
    </div>
  )
}

function Picture({ arrived }: { readonly arrived: boolean }) {
  return (
    <Painted
      data-ratio="photo"
      className="block w-full"
      paint={{ aspectRatio: '--ts-layout-ratio', borderRadius: '--ts-shape-joint', background: arrived ? '--ts-color-secondary-label' : '--ts-color-quaternary-label' }}
    />
  )
}

function Moment({ name, children }: { readonly name: string; readonly children?: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-group">
      <Text variant="description">{name}</Text>
      {children}
      <Heading level={4}>Winter light</Heading>
    </div>
  )
}

function Arrival({ kept }: { readonly kept: boolean }) {
  return (
    <div className="grid w-full max-w-72 grid-cols-2 items-start gap-card">
      <Moment name="Before">{kept && <Picture arrived={false} />}</Moment>
      <Moment name="After">
        <Picture arrived />
      </Moment>
    </div>
  )
}

// ── Pairs ─────────────────────────────────────────────────────────────────────

export const LAYOUT_PAIRS: readonly Pair[] = [
  {
    why: 'The room decides how many columns there are. A fixed number squeezes every tile until nobody can read it.',
    good: <Fitted />,
    bad: <Squeezed />,
  },
  {
    why: 'A panel has a least width, under which it is of no use. Then the other one gives way.',
    good: <Beside columns="grid-cols-[8rem_minmax(0,1fr)]" />,
    bad: <Beside columns="grid-cols-[4rem_minmax(0,1fr)]" />,
  },
  {
    why: 'A picture keeps its place before it arrives. Without a ratio the title jumps down when it comes.',
    good: <Arrival kept />,
    bad: <Arrival kept={false} />,
  },
]
