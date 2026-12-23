'use client'

import { Group } from '@mattymroz/tessera/blocks/group'
import { Pill } from '@mattymroz/tessera/blocks/pill'
import { Row, RowGroup, Rows, RowTitle } from '@mattymroz/tessera/blocks/row'
import { Surface } from '@mattymroz/tessera/blocks/surface'
import { Text } from '@mattymroz/tessera/blocks/text'
import { View, ViewRows, VIEW_AXES } from '@mattymroz/tessera/blocks/view'

const LINES = Array.from({ length: 12 }, (_, index) => `Line ${index + 1}`)
const VOLUME = 25
const CHAPTERS = Array.from({ length: 10_000 }, (_, index) => {
  if (index % VOLUME === 0) return 'title'
  return index % VOLUME === 1 ? 'lines' : 'line'
})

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

export function Snap() {
  return (
    <Group axis="column">
      <View axis="x" snap aria-label="Things that stop in the middle">
        <Group align="stretch">
          {LINES.map((line) => (
            <Surface key={line} level="card">
              {line}
            </Surface>
          ))}
        </Group>
      </View>
      <div style={{ display: 'flex', inlineSize: 'var(--ts-layout-side)', blockSize: 'var(--ts-layout-tile)' }}>
        <Surface level="card">
          <View snap aria-label="Rows that stop in the middle">
            <Rows>
              {LINES.map((line) => (
                <Row key={line}>{line}</Row>
              ))}
            </Rows>
          </View>
        </Surface>
      </div>
    </Group>
  )
}

export function Long() {
  return (
    <div style={{ display: 'flex', inlineSize: 'var(--ts-layout-narrow)', blockSize: 'var(--ts-layout-narrow)' }}>
      <Surface level="card">
        <View count={CHAPTERS} aria-label="Ten thousand rows">
          <Rows role="list">
            <Pill look="hover" />
            <ViewRows>
              {(index) => {
                const volume = Math.floor(index / VOLUME) + 1
                const place = { role: 'listitem', 'aria-setsize': CHAPTERS.length, 'aria-posinset': index + 1 }
                if (CHAPTERS[index] === 'title') {
                  return (
                    <RowGroup {...place}>
                      <RowTitle>Volume {volume}</RowTitle>
                    </RowGroup>
                  )
                }
                return (
                  <Row {...place} tabIndex={0} data-press="" description={CHAPTERS[index] === 'lines' && 'The first one of the volume'} end={`${index % 60} pages`}>
                    Chapter {index}
                  </Row>
                )
              }}
            </ViewRows>
          </Rows>
        </View>
      </Surface>
    </div>
  )
}
