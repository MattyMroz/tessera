'use client'

import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'
import { useRef, type ReactNode } from 'react'
import { Painted, Scope, type PillarOverrides } from '../paint'
import { pixelsOf, shown } from '../shape/corners'
import type { Size } from '../size/sizes'
import { useReading } from '../use-reading'
import { Versions } from '../versions'
import { BY_SIZE } from './spacing'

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

// ── Letters ───────────────────────────────────────────────────────────────────

function Line({ variant, children }: { readonly variant: 'display' | 'screen-title' | 'lead'; readonly children: ReactNode }) {
  return (
    <Painted data-recipe="text" data-variant={variant} className="block" paint={{ letterSpacing: '--ts-type-tracking' }}>
      {children}
    </Painted>
  )
}

function Small({ size, children }: { readonly size: Size; readonly children: ReactNode }) {
  return (
    <Painted data-size={size} className="flex" paint={{ fontSize: '--ts-size-text', letterSpacing: '--ts-type-tracking' }}>
      {children}
    </Painted>
  )
}

function Letters({ values }: { readonly values?: PillarOverrides }) {
  return (
    <Scope data-typeset="inter" values={values} className="flex w-80 max-w-full flex-col gap-6">
      <div className="flex flex-col gap-card-small">
        <Line variant="display">A library that waits</Line>
        <Line variant="lead">Open a book where you left it.</Line>
      </div>
      <Line variant="screen-title">New this week in translation</Line>
      <div className="flex flex-wrap items-center gap-group">
        <Small size="sm">
          <Button size="sm" variant="soft">
            Duplicate the chapter
          </Button>
        </Small>
        <Small size="xs">
          <Button size="xs" variant="soft">
            Illustrations
          </Button>
        </Small>
        <Small size="xs">
          <Badge size="xs">24 pages</Badge>
        </Small>
      </div>
    </Scope>
  )
}

function LettersChoice() {
  return (
    <Versions
      name="pillar-type-letters"
      question="How close do the letters stand?"
      text="Look at the two titles and at the smallest labels."
      versions={[
        {
          id: 'A',
          title: 'As it is now',
          good: 'One space for every size, so there is nothing to learn. Only the hero stands closer.',
          bad: 'The larger a title is, the looser it looks.',
          sample: <Letters />,
        },
        {
          id: 'B',
          title: 'By size',
          good: 'A title holds together and the smallest labels get a little air. A line of text keeps its space.',
          bad: 'A title gets a little shorter, so it may break at another word.',
          pick: true,
          sample: <Letters values={BY_SIZE} />,
        },
      ]}
    />
  )
}

// ── Choices ───────────────────────────────────────────────────────────────────

function ScaleChoice() {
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

export function TypeChoices() {
  return (
    <div className="flex flex-col gap-16">
      <ScaleChoice />
      <LettersChoice />
    </div>
  )
}
