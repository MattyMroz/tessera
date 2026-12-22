'use client'

import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'
import { useRef } from 'react'
import { Scope, type PillarOverrides } from '../paint'
import { pixelsOf, shown } from '../shape/corners'
import { useReading } from '../use-reading'
import { Versions } from '../versions'

// ── Scales ────────────────────────────────────────────────────────────────────

const HEADINGS = ['display', 'screen-title', 'title'] as const

type Scale = Readonly<Record<(typeof HEADINGS)[number], readonly [size: number, line: number]>>

const SMALL: Scale = { display: [22, 28], 'screen-title': [17, 24], title: [14, 20] }
const LARGE: Scale = { display: [38, 42], 'screen-title': [25, 32], title: [16, 22] }

function valuesOf(scale: Scale): PillarOverrides {
  return Object.fromEntries(
    HEADINGS.flatMap((role) => [
      [`--ts-type-${role}-size`, `${scale[role][0]}px`],
      [`--ts-type-${role}-leading`, `${scale[role][1]}px`],
    ]),
  )
}

// ── Sample ────────────────────────────────────────────────────────────────────

function readSizes(host: HTMLElement): string {
  const sizes = HEADINGS.map((role) => {
    const heading = host.querySelector(`[data-variant="${role}"]`)
    return heading ? shown(pixelsOf(heading, 'font-size')) : ''
  })
  return `${sizes.join(', ')} px`
}

function Sample({ scale }: { readonly scale?: Scale }) {
  const host = useRef<HTMLDivElement>(null)
  const sizes = useReading(host, readSizes)
  return (
    <Scope ref={host} values={scale && valuesOf(scale)} className="flex w-80 max-w-full flex-col gap-6">
      <div className="flex flex-col gap-card-small">
        <Heading level={4} variant="display">
          A library that waits
        </Heading>
        <Text as="p" variant="lead">
          Open a book where you left it, on any screen.
        </Text>
      </div>
      <div className="flex flex-col gap-card-small">
        <Heading level={4} variant="screen-title">
          New this week
        </Heading>
        <Card>
          <CardHeader level={4} title="Winter light" description="24 pages, translated on Monday" />
        </Card>
      </div>
      <Text variant="description">{sizes ?? ''}</Text>
    </Scope>
  )
}

// ── Choice ────────────────────────────────────────────────────────────────────

export function TypeChoices() {
  return (
    <Versions
      name="pillar-type"
      question="How far apart are the headings?"
      text="Only the headings change. Text and labels stay as they are."
      versions={[
        {
          id: 'A',
          title: 'Clear steps',
          good: 'You see at once which heading is above which, and a title still fits in a narrow panel. The site uses it now.',
          bad: 'On a large landing page the headings look modest.',
          pick: true,
          sample: <Sample />,
        },
        {
          id: 'B',
          title: 'Small steps',
          good: 'Very calm, good for a dense tool.',
          bad: 'A title of a card and a title of a screen are hard to tell apart.',
          sample: <Sample scale={SMALL} />,
        },
        {
          id: 'C',
          title: 'Large steps',
          good: 'A page with a strong voice, good for a website.',
          bad: 'Headings break into two lines on a phone and in a side panel.',
          sample: <Sample scale={LARGE} />,
        },
      ]}
    />
  )
}
