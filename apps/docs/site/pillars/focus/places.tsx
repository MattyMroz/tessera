import { Button } from '@mattymroz/tessera/button'
import { Heading } from '@mattymroz/tessera/heading'
import { Input } from '@mattymroz/tessera/input'
import { Text } from '@mattymroz/tessera/text'
import Copy from 'lucide-react/icons/copy'
import Pencil from 'lucide-react/icons/pencil'
import Share from 'lucide-react/icons/share'
import type { ReactNode } from 'react'
import { Stage } from '../stage'
import { Ringed } from './ringed'

// ── Samples ───────────────────────────────────────────────────────────────────

const LARGER = 'scale(1.25)'

const ROWS = [
  { name: 'Rename', icon: <Pencil /> },
  { name: 'Duplicate', icon: <Copy /> },
  { name: 'Share', icon: <Share /> },
]

function Row({ name, icon }: (typeof ROWS)[number]) {
  return (
    <div data-recipe="row">
      <span data-slot="icon">{icon}</span>
      <span data-slot="label">{name}</span>
    </div>
  )
}

function List() {
  return (
    <div className="w-40">
      <div data-recipe="surface" data-level="overlay" data-material="solid" data-surface="" data-inset="inset" data-content="controls">
        {ROWS.map((row, index) =>
          index === 1 ? (
            <Ringed key={row.name} place="inside">
              <Row {...row} />
            </Ringed>
          ) : (
            <Row key={row.name} {...row} />
          ),
        )}
      </div>
    </div>
  )
}

const PLACES: readonly { readonly title: string; readonly text: string; readonly sample: ReactNode }[] = [
  {
    title: 'Outside',
    text: 'Where there is room around: buttons, switches, cards.',
    sample: (
      <Ringed>
        <Button variant="soft">Export</Button>
      </Ringed>
    ),
  },
  { title: 'Inside', text: 'Where neighbours touch: rows of a list, options of a track.', sample: <List /> },
  {
    title: 'In a field',
    text: 'A thin line and a soft halo. You type in a field all day, so it stays quiet.',
    sample: (
      <div className="w-40">
        <Ringed place="field">
          <Input aria-label="Name in focus" defaultValue="Winter light" />
        </Ringed>
      </div>
    ),
  },
]

// ── Places ────────────────────────────────────────────────────────────────────

export function Places() {
  return (
    <ul className="grid grid-cols-1 gap-8 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
      {PLACES.map(({ title, text, sample }) => (
        <li key={title} className="flex min-w-0 flex-col gap-group">
          <div inert className="grid grid-cols-1">
            <Stage>
              <div className="flex justify-center" style={{ transform: LARGER }}>
                {sample}
              </div>
            </Stage>
          </div>
          <Heading level={3}>{title}</Heading>
          <Text as="p" variant="description">
            {text}
          </Text>
        </li>
      ))}
    </ul>
  )
}
