import { Button } from '@mattymroz/tessera/button'
import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Input } from '@mattymroz/tessera/input'
import { Switch } from '@mattymroz/tessera/switch'
import Plus from 'lucide-react/icons/plus'
import Search from 'lucide-react/icons/search'
import type { Pair } from '../pairs'
import { Scope } from '../paint'
import type { Size } from './sizes'

// ── Samples ───────────────────────────────────────────────────────────────────

const LOUD_ICON = { '--ts-size-icon': '24px' }

function Find({ button }: { readonly button: Size }) {
  return (
    <div className="flex w-64 max-w-full items-center gap-group">
      <div className="min-w-0 flex-1">
        <Input aria-label="Find a chapter" size="lg" start={<Search />} placeholder="Find a chapter" />
      </div>
      <Button size={button} variant="solid">
        Find
      </Button>
    </div>
  )
}

function Settings({ density, size }: { readonly density: 'compact' | 'relaxed'; readonly size: Size }) {
  return (
    <div data-density={density} data-size={size} className="w-64 max-w-full">
      <Card>
        <CardHeader level={4} title="Reading" />
        <Switch defaultChecked>Turn pages by itself</Switch>
        <Switch>Send it to the phone</Switch>
      </Card>
    </div>
  )
}

function Adding({ loud }: { readonly loud?: true }) {
  return (
    <Scope values={loud && LOUD_ICON}>
      <Button variant="soft" icon={<Plus />}>
        Add a chapter
      </Button>
    </Scope>
  )
}

// ── Pairs ─────────────────────────────────────────────────────────────────────

export const SIZE_PAIRS: readonly Pair[] = [
  {
    why: 'Things in one row share one size. A smaller neighbour looks like a mistake.',
    good: <Find button="lg" />,
    bad: <Find button="sm" />,
  },
  {
    why: 'A card feels tight? Give it more space, not bigger controls.',
    good: <Settings density="relaxed" size="lg" />,
    bad: <Settings density="compact" size="xl" />,
  },
  {
    why: 'The icon comes with the text. A bigger one shouts over the word.',
    good: <Adding />,
    bad: <Adding loud />,
  },
]
