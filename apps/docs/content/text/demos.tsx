'use client'

import { Card } from '@mattymroz/tessera/card'
import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'

const BILL = [
  { name: 'Subtotal', value: '$1,111.10' },
  { name: 'Tax', value: '$255.55' },
  { name: 'Total', value: '$1,366.65' },
] as const

export function Preview() {
  return (
    <div className="flex flex-col gap-group">
      <Text variant="label">Automatic updates</Text>
      <Text as="p">New versions are installed at night.</Text>
      <Text as="p" variant="description">
        The last one came on 12 December.
      </Text>
      <Text as="p" variant="error">
        The next one needs 2 GB of free space.
      </Text>
    </div>
  )
}

export function Body() {
  return <Text as="p">New versions are installed at night.</Text>
}

export function Label() {
  return <Text variant="label">New versions are installed at night.</Text>
}

export function Description() {
  return (
    <Text as="p" variant="description">
      New versions are installed at night.
    </Text>
  )
}

export function Problem() {
  return (
    <Text as="p" variant="error">
      The new version was not installed.
    </Text>
  )
}

export function Opening() {
  return (
    <div className="flex max-w-96 flex-col gap-card-small">
      <Heading level={3} variant="display">
        Income by region
      </Heading>
      <Text as="p" variant="lead">
        Where the money came from in the last twelve months, and what changed since the last report.
      </Text>
    </div>
  )
}

export function Numbers() {
  return (
    <div className="w-full max-w-60">
      <Card>
        <dl className="flex flex-col gap-group">
          {BILL.map(({ name, value }) => (
            <div key={name} className="flex items-baseline justify-between gap-group">
              <dt>
                <Text variant="description">{name}</Text>
              </dt>
              <dd>
                <Text numeric>{value}</Text>
              </dd>
            </div>
          ))}
        </dl>
      </Card>
    </div>
  )
}

export function LongPath() {
  return (
    <div className="w-full max-w-60">
      <Card>
        <Text variant="label">Saved to</Text>
        <Text as="p" variant="description">
          C:\Users\anna\Documents\reports\2026\december\weekly-report.pdf
        </Text>
      </Card>
    </div>
  )
}

export function Shortcut() {
  return (
    <Text as="p">
      Press <Text variant="kbd">Ctrl+Shift+E</Text> to export.
    </Text>
  )
}
