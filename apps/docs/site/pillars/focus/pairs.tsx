import { Button } from '@mattymroz/tessera/button'
import { Input } from '@mattymroz/tessera/input'
import { Text } from '@mattymroz/tessera/text'
import type { ReactNode } from 'react'
import type { Pair } from '../pairs'
import { Scope, type PillarOverrides } from '../paint'
import { Ringed } from './ringed'

// ── Samples ───────────────────────────────────────────────────────────────────

const GLUED = { '--ts-focus-offset': '0px', '--ts-focus-color': 'var(--ts-color-label)' }
const HEAVY = { '--ts-focus-offset-inset': '0px', '--ts-focus-color': 'var(--ts-color-label)' }

function Said({ text, children }: { readonly text: string; readonly children: ReactNode }) {
  return (
    <div inert className="flex w-full flex-col items-center gap-card">
      {children}
      <Text variant="description">{text}</Text>
    </div>
  )
}

function Save({ ring, values }: { readonly ring: boolean; readonly values?: PillarOverrides }) {
  const button = <Button variant="soft">Save</Button>
  return <Scope values={values}>{ring ? <Ringed>{button}</Ringed> : button}</Scope>
}

function Name({ heavy }: { readonly heavy?: true }) {
  return (
    <Scope values={heavy && HEAVY} className="w-56 max-w-full">
      <Ringed place={heavy ? 'inside' : 'field'}>
        <Input aria-label="Name" defaultValue="Winter light" />
      </Ringed>
    </Scope>
  )
}

// ── Pairs ─────────────────────────────────────────────────────────────────────

export const FOCUS_PAIRS: readonly Pair[] = [
  {
    why: 'After a click you know where you are, because you pointed there. The ring is for people who cannot point.',
    good: (
      <Said text="After a click">
        <Save ring={false} />
      </Said>
    ),
    bad: (
      <Said text="After a click">
        <Save ring />
      </Said>
    ),
  },
  {
    why: 'A field is in focus all the time you type. A heavy frame around it takes the eye away from the words.',
    good: (
      <Said text="While you type">
        <Name />
      </Said>
    ),
    bad: (
      <Said text="While you type">
        <Name heavy />
      </Said>
    ),
  },
  {
    why: 'The gap says that the ring is not a part of the button. Glued to the edge it looks like an outline.',
    good: (
      <Said text="With Tab">
        <Save ring />
      </Said>
    ),
    bad: (
      <Said text="With Tab">
        <Save ring values={GLUED} />
      </Said>
    ),
  },
]
