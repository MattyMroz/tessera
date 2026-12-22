import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Input } from '@mattymroz/tessera/input'
import { Nav, NavItem } from '@mattymroz/tessera/nav'
import { Text } from '@mattymroz/tessera/text'
import type { ReactNode } from 'react'
import { AccentScope } from './color-scope'
import type { Pair } from './pairs'
import { Painted, Scope } from './paint'

// ── Samples ───────────────────────────────────────────────────────────────────

function Violet({ children }: { readonly children: ReactNode }) {
  return (
    <AccentScope accent="violet" className="flex w-full justify-center">
      {children}
    </AccentScope>
  )
}

function Actions({ loud }: { readonly loud: boolean }) {
  const other = loud ? 'solid' : 'soft'
  return (
    <div className="flex flex-wrap justify-center gap-group">
      <Button variant={other}>Preview</Button>
      <Button variant={other}>Share</Button>
      <Button variant="solid">Export</Button>
    </div>
  )
}

function Row({ striped }: { readonly striped: boolean }) {
  if (!striped) {
    return (
      <div className="w-48 max-w-full">
        <Nav aria-label="Places, chosen by its fill">
          <NavItem href="#pairs">Notes</NavItem>
          <NavItem href="#pairs" current>
            Library
          </NavItem>
          <NavItem href="#pairs">Voices</NavItem>
        </Nav>
      </div>
    )
  }
  return (
    <div className="relative w-48 max-w-full">
      <Nav aria-label="Places, chosen by a stripe">
        <NavItem href="#pairs">Notes</NavItem>
        <NavItem href="#pairs">Library</NavItem>
        <NavItem href="#pairs">Voices</NavItem>
      </Nav>
      <Painted aria-hidden="true" className="absolute inset-y-0 left-0 my-auto h-5 w-0.75" paint={{ background: '--ts-color-tint' }} />
    </div>
  )
}

const FLOODED = {
  '--ts-depth-raised-bg': 'var(--ts-color-danger)',
  '--ts-color-label': 'var(--ts-color-on-danger)',
  '--ts-color-secondary-label': 'var(--ts-color-on-danger)',
}

function Failure({ flooded }: { readonly flooded: boolean }) {
  return (
    <Scope values={flooded ? FLOODED : undefined} className="w-64 max-w-full">
      <Card>
        <CardHeader level={4} title="Chapter 12" description="Two pages did not arrive." {...(flooded ? {} : { action: <Badge tone="danger" dot>Failed</Badge> })} />
      </Card>
    </Scope>
  )
}

function Hint({ faint }: { readonly faint: boolean }) {
  return (
    <Scope values={faint ? { '--ts-color-secondary-label': 'var(--ts-color-tertiary-label)' } : undefined} className="flex w-64 max-w-full flex-col">
      <Text variant="label">Keep a copy</Text>
      <Text variant="description">The file stays on this computer when you remove it from the library.</Text>
    </Scope>
  )
}

const GRAY_PLANE = { '--ts-depth-raised-bg': 'var(--ts-depth-sunken-bg)' }
const WHITE_CONTROL = { '--ts-state-rest': 0, '--ts-state-ink': 'var(--ts-color-background)' }

function Panel({ gray }: { readonly gray: boolean }) {
  return (
    <Scope values={gray ? { ...GRAY_PLANE, ...WHITE_CONTROL } : undefined} className="w-64 max-w-full">
      <Card>
        <CardHeader level={4} title="New folder" />
        <Input aria-label="Name" placeholder="Name" />
      </Card>
    </Scope>
  )
}

// ── Pairs ─────────────────────────────────────────────────────────────────────

export const DO_AND_DONT: readonly Pair[] = [
  {
    why: 'One main button in a view. Three of them are the same as none, because the eye no longer knows where to go first.',
    good: (
      <Violet>
        <Actions loud={false} />
      </Violet>
    ),
    bad: (
      <Violet>
        <Actions loud />
      </Violet>
    ),
  },
  {
    why: 'The chosen row gets a quiet fill. A stripe at the side cuts the corner and reads like a warning.',
    good: (
      <Violet>
        <Row striped={false} />
      </Violet>
    ),
    bad: (
      <Violet>
        <Row striped />
      </Violet>
    ),
  },
  {
    why: 'A status is one word with a dot. A whole card in red shouts louder than the thing that happened, and the rest of the card is hard to read.',
    good: <Failure flooded={false} />,
    bad: <Failure flooded />,
  },
  {
    why: 'A description takes the second gray. The third one is for grips and arrows, and words in it are gone in daylight.',
    good: <Hint faint={false} />,
    bad: <Hint faint />,
  },
  {
    why: 'Gray belongs on the control, not on the large plane around it. On a gray panel the page looks dirty and the field looks disabled.',
    good: <Panel gray={false} />,
    bad: <Panel gray />,
  },
]
