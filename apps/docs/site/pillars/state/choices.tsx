'use client'

import { Button } from '@mattymroz/tessera/button'
import { Text } from '@mattymroz/tessera/text'
import Copy from 'lucide-react/icons/copy'
import Pencil from 'lucide-react/icons/pencil'
import Share from 'lucide-react/icons/share'
import { useRef } from 'react'
import { useColorReading } from '../color-measure'
import { ListSample } from '../list-sample'
import { Painted, Scope } from '../paint'
import { shown } from '../shape/corners'
import { useReading } from '../use-reading'
import { Versions } from '../versions'
import { FROZEN, overridesOf, readShares, readSteps, STEPS, stretched } from './steps'

// ── Sample ────────────────────────────────────────────────────────────────────

const ACTIONS = [
  { name: 'Rename', icon: <Pencil /> },
  { name: 'Duplicate', icon: <Copy /> },
  { name: 'Share', icon: <Share /> },
]

function Sample({ times }: { readonly times: number }) {
  const host = useRef<HTMLDivElement>(null)
  const pillar = useReading(host, readShares)
  const steps = useColorReading(host, readSteps)
  const values = pillar && times !== 1 ? overridesOf(stretched(pillar, times)) : {}
  return (
    <Scope
      ref={host}
      values={{ ...values, '--_surface': 'var(--ts-depth-raised-bg)', '--ts-state-indicator': 'var(--ts-state-press)' }}
      className="flex w-full flex-col items-center gap-card py-group"
    >
      <div className="flex gap-group">
        {STEPS.map(({ name, title }) => (
          <Painted key={name} aria-hidden="true" data-recipe="control" data-variant="soft" values={FROZEN[name]}>
            <span data-slot="label">{title}</span>
          </Painted>
        ))}
      </div>
      <div className="flex items-start gap-card">
        <Button variant="soft">Try me</Button>
        <div className="w-40">
          <ListSample label="Actions" rows={ACTIONS} />
        </div>
      </div>
      <Text variant="description">{`Hover on a card: ${shown(steps?.[1]?.step ?? 0)} points of lightness`}</Text>
    </Scope>
  )
}

// ── Choice ────────────────────────────────────────────────────────────────────

export function StateChoices() {
  return (
    <Versions
      name="pillar-state"
      question="How strong is one step?"
      text="The first row stands still so you can compare. The second one is live."
      versions={[
        {
          id: 'A',
          title: 'Quiet',
          good: 'A page full of buttons stays calm under a moving pointer.',
          bad: 'On a pale screen the hover is hard to see.',
          sample: <Sample times={0.6} />,
        },
        {
          id: 'B',
          title: 'Clear',
          good: 'You see it at once, on every surface, in light and in dark. The site uses it now.',
          bad: 'In a long list the moving plate is a thing of its own.',
          pick: true,
          sample: <Sample times={1} />,
        },
        {
          id: 'C',
          title: 'Strong',
          good: 'Every press is like a real key.',
          bad: 'A hovered button looks like a chosen one.',
          sample: <Sample times={1.75} />,
        },
      ]}
    />
  )
}
