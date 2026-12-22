'use client'

import { Button } from '@mattymroz/tessera/button'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Input } from '@mattymroz/tessera/input'
import { Switch } from '@mattymroz/tessera/switch'
import { Text } from '@mattymroz/tessera/text'
import { contrast } from '@mattymroz/tessera/theme/color-math'
import Plus from 'lucide-react/icons/plus'
import { useRef } from 'react'
import { paintsIn, shownRatio, useColorReading } from '../color-measure'
import { Scope, type PillarOverrides } from '../paint'
import { Versions } from '../versions'
import { Ringed } from './ringed'

// ── Looks ─────────────────────────────────────────────────────────────────────

const IN_A_FIELD = {
  '--ts-focus-field-color': 'color-mix(in oklab, var(--ts-focus-color) 75%, transparent)',
  '--ts-focus-halo-color': 'color-mix(in oklab, var(--ts-focus-color) 16%, transparent)',
}

const PALE = { ...IN_A_FIELD, '--ts-focus-color': 'color-mix(in oklab, var(--ts-color-label) 46%, transparent)' }

const BLUE = { ...IN_A_FIELD, '--ts-focus-color': 'var(--ts-color-info)' }

// ── Sample ────────────────────────────────────────────────────────────────────

function readContrast(host: HTMLElement): number {
  const [ring, page] = paintsIn(host, [['var(--ts-focus-color)', 'var(--ts-color-background)'], ['var(--ts-color-background)']])
  return ring && page ? contrast(ring, page) : 0
}

function Sample({ look }: { readonly look?: PillarOverrides }) {
  const host = useRef<HTMLDivElement>(null)
  const ratio = useColorReading(host, readContrast) ?? 0
  return (
    <Scope ref={host} values={look} className="flex w-full flex-col items-center gap-6 py-group">
      <div inert className="flex flex-wrap items-center justify-center gap-6">
        <div className="w-32">
          <Ringed place="field">
            <Input aria-label="Name" defaultValue="Winter light" />
          </Ringed>
        </div>
        <Ringed>
          <Button variant="solid">Save</Button>
        </Ringed>
        <Ringed>
          <Button variant="soft">Cancel</Button>
        </Ringed>
        <Ringed>
          <Button variant="soft" aria-label="Add" icon={<Plus />} />
        </Ringed>
        <Ringed corner="--ts-shape-track">
          <Switch defaultChecked aria-label="Live" />
        </Ringed>
        <Ringed corner="--ts-shape-box">
          <Checkbox defaultChecked aria-label="Done" />
        </Ringed>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-card">
        <Button variant="soft">Tab here</Button>
        <Button variant="solid">And here</Button>
      </div>
      <Text variant="description">{`${shownRatio(ratio)} against the page`}</Text>
    </Scope>
  )
}

// ── Choice ────────────────────────────────────────────────────────────────────

export function FocusChoices() {
  return (
    <Versions
      name="pillar-focus"
      question="What does the ring look like?"
      text="The first row stands still so you can compare. Press Tab to see it live in the second one."
      versions={[
        {
          id: 'A',
          title: 'Dark ring',
          good: 'Sharp, and the strongest of the three. The site uses it now.',
          bad: 'It is a dark outline, the kind you did not like around a field.',
          sample: <Sample />,
        },
        {
          id: 'B',
          title: 'Pale ring',
          good: 'The same ring in light grey, so nothing black appears on the page.',
          bad: 'It has just enough contrast on the page and a little less on a grey tray.',
          sample: <Sample look={PALE} />,
        },
        {
          id: 'C',
          title: 'Blue ring',
          good: 'Nothing black, and nothing else on the page is blue, so you find it at once. Everyone knows it from the system.',
          bad: 'A color of its own in a black and white app. A field shows it after a click too.',
          pick: true,
          sample: <Sample look={BLUE} />,
        },
      ]}
    />
  )
}
