'use client'

import { Badge } from '@mattymroz/tessera/badge'
import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'

export function Preview() {
  return (
    <div className="flex flex-col gap-card">
      <Heading level={2} variant="display">
        Annual report
      </Heading>
      <Heading level={3} variant="screen-title">
        Income by region
      </Heading>
      <Heading level={4}>Northern Europe</Heading>
    </div>
  )
}

export function Title() {
  return <Heading level={3}>Income by region</Heading>
}

export function ScreenTitle() {
  return (
    <Heading level={3} variant="screen-title">
      Income by region
    </Heading>
  )
}

export function Hero() {
  return (
    <Heading level={3} variant="hero">
      Build it once
    </Heading>
  )
}

export function Display() {
  return (
    <Heading level={3} variant="display">
      Income by region
    </Heading>
  )
}

export function PageHeader() {
  return (
    <div className="flex flex-col gap-group">
      <div className="flex items-center gap-group">
        <Heading level={4} variant="display">
          Release 4.2
        </Heading>
        <Badge size="sm">Draft</Badge>
      </div>
      <Text as="p">What changed, and what to check before you update.</Text>
    </div>
  )
}

export function TwoLines() {
  return (
    <div className="max-w-72 text-center">
      <Heading level={4} variant="screen-title">
        Moving four million files in one weekend
      </Heading>
    </div>
  )
}
