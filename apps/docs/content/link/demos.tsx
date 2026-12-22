'use client'

import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Heading } from '@mattymroz/tessera/heading'
import { Link } from '@mattymroz/tessera/link'
import { Text } from '@mattymroz/tessera/text'
import Router from 'next/link'

const PAGES = ['Pricing page', 'Booking guide', 'Privacy policy', 'Terms of the service']

export function Preview() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-card">
      <Heading level={2} variant="display">
        Before you book
      </Heading>
      <Text as="p" variant="lead">
        Read the <Link href="#variants">booking guide</Link>, compare the prices on the{' '}
        <Link href="#variants" variant="draw">
          pricing page
        </Link>{' '}
        and check what the{' '}
        <Link href="https://en.wikipedia.org/wiki/Travel_insurance" external="opens in a new tab">
          travel insurance
        </Link>{' '}
        covers before you pay.
      </Text>
      <Text as="p">
        You can change a booking until the day before you leave, and{' '}
        <Link href="#variants" variant="draw">
          the whole price comes back to you when we cancel the trip for bad weather
        </Link>
        . Everything else is in the{' '}
        <Link href="#variants" variant="quiet">
          terms
        </Link>
        .
      </Text>
    </div>
  )
}

export function Line() {
  return (
    <div className="w-64">
      <Text as="p">
        Read the <Link href="#usage">booking guide</Link> before you pay, and the <Link href="#usage">privacy policy</Link> before you share the trip.
      </Text>
    </div>
  )
}

export function Draw() {
  return (
    <div className="w-64">
      <Text as="p">
        Read the{' '}
        <Link href="#usage" variant="draw">
          booking guide
        </Link>{' '}
        before you pay. The price comes back when{' '}
        <Link href="#usage" variant="draw">
          we cancel the trip for bad weather
        </Link>
        .
      </Text>
    </div>
  )
}

export function Quiet() {
  return (
    <div className="flex flex-wrap justify-center gap-card">
      {['Pricing', 'Guide', 'Privacy', 'Terms'].map((page) => (
        <Text key={page} variant="description">
          <Link href="#usage" variant="quiet">
            {page}
          </Link>
        </Text>
      ))}
    </div>
  )
}

export function External() {
  return (
    <div className="w-64">
      <Text as="p">
        The cover is described by the{' '}
        <Link href="https://en.wikipedia.org/wiki/Travel_insurance" external="opens in a new tab">
          insurance company
        </Link>
        , not by us.
      </Text>
    </div>
  )
}

export function List() {
  return (
    <div className="w-64">
      <Card>
        <CardHeader level={4} title="Before you book" />
        <ul className="flex flex-col gap-group">
          {PAGES.map((page) => (
            <li key={page}>
              <Link href="#examples" variant="draw">
                {page}
              </Link>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

export function Sizes() {
  return (
    <div className="flex flex-col items-start gap-card">
      <Heading level={4} variant="display">
        <Link href="#examples">Seven days in Lisbon</Link>
      </Heading>
      <Heading level={4}>
        <Link href="#examples" external="opens in a new tab">
          Seven days in Lisbon
        </Link>
      </Heading>
      <Text>
        <Link href="#examples" external="opens in a new tab">
          Seven days in Lisbon
        </Link>
      </Text>
      <Text variant="description">
        <Link href="#examples" external="opens in a new tab">
          Seven days in Lisbon
        </Link>
      </Text>
    </div>
  )
}

export function OwnRouter() {
  return (
    <Text as="p">
      A question to answer first belongs in a{' '}
      <Link href="/components/dialog" link={Router}>
        dialog
      </Link>
      , a result in a{' '}
      <Link href="/components/toast" link={Router}>
        toast
      </Link>
      .
    </Text>
  )
}
