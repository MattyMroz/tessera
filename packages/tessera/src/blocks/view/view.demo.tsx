'use client'

import { Group } from '@mattymroz/tessera/blocks/group'
import { Text } from '@mattymroz/tessera/blocks/text'
import { View, VIEW_AXES } from '@mattymroz/tessera/blocks/view'

const LINES = Array.from({ length: 12 }, (_, index) => `Line ${index + 1}`)

export function Preview() {
  return VIEW_AXES.map((axis) => (
    <div key={axis} style={{ display: 'grid', inlineSize: 'var(--ts-layout-side)', blockSize: 'var(--ts-size-header)' }}>
      <View axis={axis} aria-label={axis}>
        <Group axis={axis === 'x' ? 'row' : 'column'} columns={axis === 'x' ? LINES.map(() => 'hug') : undefined}>
          {LINES.map((line) => (
            <Text key={line}>{line}</Text>
          ))}
        </Group>
      </View>
    </div>
  ))
}
