import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Text } from '@mattymroz/tessera/text'
import type { Pair } from '../pairs'
import { Painted, Scope, type PillarOverrides } from '../paint'
import { FROZEN } from './steps'

// ── Samples ───────────────────────────────────────────────────────────────────

const BARELY = { '--_wash': 'var(--_ink)', '--_step': 'calc(var(--_quiet) * 1.2)' }
const HOVERED = 'color-mix(in oklab, var(--ts-state-ink) calc(var(--ts-state-indicator-beside) * 100%), transparent)'
const CHOSEN = 'color-mix(in oklab, var(--ts-state-selected-fill-color) calc(var(--ts-state-selected-fill) * 100%), transparent)'

const PLACES = [
  { name: 'Library', chosen: true },
  { name: 'Notes', hovered: true },
  { name: 'Voices' },
]

function Answer({ hover }: { readonly hover: PillarOverrides }) {
  return (
    <div className="flex items-start gap-card">
      {[
        { title: 'Rest', values: {} },
        { title: 'Hover', values: hover },
      ].map(({ title, values }) => (
        <span key={title} className="flex flex-col items-center gap-group">
          <Painted data-recipe="control" data-variant="soft" data-size="xl" values={values}>
            <span data-slot="label">Export</span>
          </Painted>
          <Text variant="description">{title}</Text>
        </span>
      ))}
    </div>
  )
}

function Places({ hovered }: { readonly hovered: string }) {
  return (
    <div className="w-56 max-w-full">
      <Card>
        <ul className="flex flex-col gap-inset">
          {PLACES.map((place) => (
            <li key={place.name}>
              <Scope
                className="px-group py-inset"
                values={{ '--_wash': place.chosen ? CHOSEN : place.hovered ? hovered : 'transparent' }}
                paint={{ background: '--_wash', borderRadius: '--ts-shape-control' }}
              >
                <Text variant="label">{place.name}</Text>
              </Scope>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

function Off({ values }: { readonly values?: PillarOverrides }) {
  return (
    <Scope values={values} className="flex gap-group">
      <Button variant="soft">Preview</Button>
      <Button variant="solid" disabled>
        Export
      </Button>
    </Scope>
  )
}

// ── Pairs ─────────────────────────────────────────────────────────────────────

export const STATE_PAIRS: readonly Pair[] = [
  {
    why: 'The answer to the pointer has to be seen at once. If you must compare two buttons to find it, it is no answer.',
    good: <Answer hover={FROZEN.hover} />,
    bad: <Answer hover={BARELY} />,
  },
  {
    why: 'What you chose is stronger than what you point at. If both look the same, you lose your place.',
    good: <Places hovered={HOVERED} />,
    bad: <Places hovered={CHOSEN} />,
  },
  {
    why: 'Off means clearly pale. A button that is only a little paler gets pressed again and again.',
    good: <Off />,
    bad: <Off values={{ '--ts-state-disabled': '0.85' }} />,
  },
]
