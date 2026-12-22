'use client'

import { Button } from '@mattymroz/tessera/button'
import { Checkbox } from '@mattymroz/tessera/checkbox'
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

const SOFT = {
  '--ts-focus-width': '3px',
  '--ts-focus-offset': '0px',
  '--ts-focus-offset-inset': '-3px',
  '--ts-focus-color': 'color-mix(in oklab, var(--ts-color-label) 46%, transparent)',
}

const BLUE = { '--ts-focus-color': 'var(--ts-color-info)' }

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
          title: 'Thin ring',
          good: 'Sharp and exact, with a gap that keeps it off the button. The site uses it now.',
          bad: 'It is a dark outline, the kind you did not like around a field.',
          sample: <Sample />,
        },
        {
          id: 'B',
          title: 'Soft band',
          good: 'No outline and no gap: a grey band grows out of the control, like the halo of a field.',
          bad: 'On a grey surface it is a little weaker than the thin ring.',
          pick: true,
          sample: <Sample look={SOFT} />,
        },
        {
          id: 'C',
          title: 'Blue ring',
          good: 'Everyone knows it from the system, and nothing else on the page looks like it.',
          bad: 'A color of its own in a black and white app.',
          sample: <Sample look={BLUE} />,
        },
      ]}
    />
  )
}
