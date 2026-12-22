import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'
import ChevronDown from 'lucide-react/icons/chevron-down'
import Copy from 'lucide-react/icons/copy'
import Pencil from 'lucide-react/icons/pencil'
import { ListSample } from '../list-sample'
import type { Pair } from '../pairs'
import { Scope, type PillarOverrides } from '../paint'

// ── Samples ───────────────────────────────────────────────────────────────────

const ACTIONS = [
  { name: 'Rename', icon: <Pencil /> },
  { name: 'Duplicate', icon: <Copy /> },
]

const FLAT = { '--ts-depth-overlay-shadow': 'none', '--_ts-depth-overlay-fill': 'var(--ts-depth-raised-bg)' }

function Report() {
  return (
    <>
      <Heading level={4}>Weekly report</Heading>
      <Text as="p" variant="description">
        Sent on Monday to four people.
      </Text>
    </>
  )
}

function OutlinedReport() {
  return (
    <Scope
      className="flex w-64 max-w-full flex-col gap-group"
      data-surface=""
      data-inset="card"
      paint={{
        borderWidth: '--ts-shape-stroke',
        borderStyle: 'solid',
        borderColor: '--ts-color-tertiary-label',
        borderRadius: '--ts-shape-surface',
        cornerShape: '--ts-shape-corner',
        padding: '--ts-shape-inset',
      }}
    >
      <Report />
    </Scope>
  )
}

function MenuOnCard({ values }: { readonly values?: PillarOverrides }) {
  return (
    <div className="w-64 max-w-full">
      <Card>
        <CardHeader level={4} title="Chapter 12" description="24 pages, translated" />
        <CardActions>
          <Button variant="soft" iconEnd={<ChevronDown />}>
            Actions
          </Button>
        </CardActions>
      </Card>
      <Scope values={values} className="relative -mt-4 mr-5 ml-auto w-40">
        <ListSample label="Actions" rows={ACTIONS} />
      </Scope>
    </div>
  )
}

function CardWith({ level }: { readonly level: 'sunken' | 'raised' }) {
  return (
    <div className="w-64 max-w-full">
      <Card>
        <CardHeader level={4} title="Export" />
        <div data-recipe="surface" data-level={level} data-surface="" data-inset="card-small" className="flex flex-col gap-inset">
          <Heading level={4}>PDF</Heading>
          <Text as="p" variant="description">
            24 pages, about 80 MB
          </Text>
        </div>
      </Card>
    </div>
  )
}

// ── Pairs ─────────────────────────────────────────────────────────────────────

export const DEPTH_PAIRS: readonly Pair[] = [
  {
    why: 'Fill and shadow already say where a card ends. Outlines around everything turn a page into a grid.',
    good: (
      <div className="w-64 max-w-full">
        <Card>
          <div className="flex flex-col gap-group">
            <Report />
          </div>
        </Card>
      </div>
    ),
    bad: <OutlinedReport />,
  },
  {
    why: 'A menu stands above the card, so it has a level of its own. On the level of the card it melts into it.',
    good: <MenuOnCard />,
    bad: <MenuOnCard values={FLAT} />,
  },
  {
    why: 'Inside a card, step down instead of up. A second shadow in the first one makes a pile.',
    good: <CardWith level="sunken" />,
    bad: <CardWith level="raised" />,
  },
]
