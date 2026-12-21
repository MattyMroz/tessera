'use client'

import { Heading } from '@mattymroz/tessera/heading'
import { Slider } from '@mattymroz/tessera/slider'
import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'

const STYLES = [
  { sliding: 'stretch', title: 'Stretch', text: 'The front edge arrives first and the back edge catches up. The default.' },
  { sliding: 'glide', title: 'Glide', text: 'Both edges move together, so the pill keeps its shape.' },
  { sliding: 'bounce', title: 'Bounce', text: 'Goes a little past the target and gives way at the wall.' },
  { sliding: 'off', title: 'Off', text: 'Stands on the new place at once.' },
] as const

const RANGES = ['Day', 'Week', 'Month', 'Year']

export function SlidingSamples() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      {STYLES.map(({ sliding, title, text }) => (
        <div key={sliding} className="flex flex-col items-start gap-group">
          <Heading level={3}>{title}</Heading>
          <Text as="p" variant="description">
            {text}
          </Text>
          <ToggleGroup aria-label={`Range, ${title}`} defaultValue="Day" sliding={sliding}>
            {RANGES.map((range) => (
              <ToggleGroupItem key={range} value={range}>
                {range}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <div className="w-64">
            <Slider label="Volume" min={0} max={100} defaultValue={30} sliding={sliding} format={(value) => `${value}%`} />
          </div>
        </div>
      ))}
    </div>
  )
}
