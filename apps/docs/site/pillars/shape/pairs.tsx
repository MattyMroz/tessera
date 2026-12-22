import { Button } from '@mattymroz/tessera/button'
import { ButtonGroup } from '@mattymroz/tessera/button-group'
import { Text } from '@mattymroz/tessera/text'
import { Scope, type PillarOverrides } from '../paint'
import type { Pair } from '../pairs'

// ── Samples ───────────────────────────────────────────────────────────────────

const ROUND = { '--ts-shape-surface': '28px' }

function Plate({ inner }: { readonly inner?: PillarOverrides }) {
  return (
    <Scope data-curve="round" data-recipe="surface" data-level="raised" data-surface="" data-inset="inset" values={ROUND} className="h-28 w-56 max-w-full">
      <Scope data-recipe="surface" data-level="sunken" data-surface="" data-inset="inset" values={inner} className="h-full" />
    </Scope>
  )
}

function Note({ values }: { readonly values?: PillarOverrides }) {
  return (
    <Scope data-curve="round" data-recipe="surface" data-level="raised" data-surface="" data-inset="inset" values={{ ...ROUND, ...values }} className="w-56 max-w-full">
      <Text as="p">Saved to the library. You can find it under Drafts.</Text>
    </Scope>
  )
}

const FULL_ENDS = { '--ts-shape-joint': 'var(--ts-shape-control)' }

function Edit({ values }: { readonly values?: PillarOverrides }) {
  return (
    <Scope data-corners="full" values={values}>
      <ButtonGroup aria-label="Edit">
        <Button variant="soft">Copy</Button>
        <Button variant="soft">Cut</Button>
        <Button variant="soft">Paste</Button>
      </ButtonGroup>
    </Scope>
  )
}

// ── Pairs ─────────────────────────────────────────────────────────────────────

export const SHAPE_PAIRS: readonly Pair[] = [
  {
    why: 'With one centre the gap is even all the way round. The same corner inside and outside makes it swell in the corners.',
    good: <Plate />,
    bad: <Plate inner={ROUND} />,
  },
  {
    why: 'Text needs more room in a rounder surface. Without it the first and the last letter run into the curve.',
    good: <Note />,
    bad: <Note values={{ '--ts-shape-inset': 'calc(var(--ts-space-inset) + var(--ts-shape-stroke))' }} />,
  },
  {
    why: 'Neighbours that touch share a small joint. Full ends leave a bow tie between them and the group falls apart.',
    good: <Edit />,
    bad: <Edit values={FULL_ENDS} />,
  },
]
