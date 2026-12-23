'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { ImageCompare } from '@mattymroz/tessera/image-compare'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

const ORIGINAL =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 300' font-family='sans-serif'%3E%3Cpath fill='%23d4d4da' d='M0 0h480v270H0z'/%3E%3Cpath fill='%2386868f' d='m0 230 110-120 80 70 70-60 220 140v40H0z'/%3E%3Cellipse cx='150' cy='84' rx='112' ry='52' fill='%23fff' stroke='%23141417' stroke-width='3'/%3E%3Ctext x='150' y='80' text-anchor='middle' font-size='21' font-weight='700' fill='%23141417'%3EGdzie jest%3C/text%3E%3Ctext x='150' y='105' text-anchor='middle' font-size='21' font-weight='700' fill='%23141417'%3Elist%3F%3C/text%3E%3C/svg%3E"
const TRANSLATED =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 300' font-family='sans-serif'%3E%3Cpath fill='%23d4d4da' d='M0 0h480v270H0z'/%3E%3Cpath fill='%2386868f' d='m0 230 110-120 80 70 70-60 220 140v40H0z'/%3E%3Cellipse cx='150' cy='84' rx='112' ry='52' fill='%23fff' stroke='%23141417' stroke-width='3'/%3E%3Ctext x='150' y='80' text-anchor='middle' font-size='21' font-weight='700' fill='%23141417'%3EWhere is%3C/text%3E%3Ctext x='150' y='105' text-anchor='middle' font-size='21' font-weight='700' fill='%23141417'%3Ethe letter%3F%3C/text%3E%3C/svg%3E"
const BROKEN = 'data:image/png;base64,AAAA'

const PAGE = 8 / 5
const BEFORE = { src: ORIGINAL, alt: 'The page in Polish: Gdzie jest list?', title: 'Polish' }
const AFTER = { src: TRANSLATED, alt: 'The page in English: Where is the letter?', title: 'English' }
const FIRST = 0.32

export function Preview() {
  return (
    <Card title="Page 7" actions={<Button>Accept the page</Button>}>
      <ImageCompare label="How much of the Polish page is shown" ratio={PAGE} before={BEFORE} after={AFTER} defaultValue={FIRST} />
    </Card>
  )
}

export function Controlled() {
  const [share, setShare] = useState(1)
  return (
    <Card title="Page 7">
      <ImageCompare label="How much of the Polish page is shown" ratio={PAGE} before={BEFORE} after={AFTER} value={share} onValueChange={setShare} />
      <Group>
        <Button variant="soft" onClick={() => setShare(1)}>
          Polish
        </Button>
        <Button variant="soft" onClick={() => setShare(1 / 2)}>
          Both
        </Button>
        <Button variant="soft" onClick={() => setShare(0)}>
          English
        </Button>
      </Group>
    </Card>
  )
}

export function Extremes() {
  const [saved, setSaved] = useState(0)
  return (
    <Group columns={2}>
      <ImageCompare label="Only the second page" ratio={PAGE} before={BEFORE} after={AFTER} defaultValue={0} />
      <ImageCompare label="Only the first page" ratio={PAGE} before={BEFORE} after={AFTER} defaultValue={1} />
      <ImageCompare
        label="One page is on the way, one cannot be loaded"
        ratio={PAGE}
        before={{ src: BROKEN, alt: 'A page that cannot be loaded', title: 'A page that cannot be loaded and has a long name' }}
        after={{ src: undefined, alt: 'A page on the way', title: 'On the way' }}
      />
      <Group axis="column">
        <ImageCompare label="A narrow page" ratio={1} before={BEFORE} after={AFTER} onValueCommit={setSaved} />
        <Text quiet numeric>{`Let go at ${Math.round(saved * 100)}%`}</Text>
      </Group>
    </Group>
  )
}
