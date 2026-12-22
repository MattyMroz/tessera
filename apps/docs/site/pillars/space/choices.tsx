import { Alert } from '@mattymroz/tessera/alert'
import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Switch } from '@mattymroz/tessera/switch'
import { Versions, type Version } from '../versions'
import { DENSITY_TITLES, type Density } from './densities'

// ── Sample ────────────────────────────────────────────────────────────────────

function Sample({ density }: { readonly density: Density }) {
  return (
    <div data-density={density} className="w-72 max-w-full">
      <Card>
        <CardHeader level={4} title="Reading" description="How a chapter opens on this computer" />
        <div className="flex flex-col gap-group">
          <Switch defaultChecked>Turn pages by itself</Switch>
          <Switch>Send it to the phone</Switch>
        </div>
        <Alert role="note">Two pages need a check.</Alert>
        <CardActions>
          <Button variant="soft">Reset</Button>
          <Button variant="solid">Save</Button>
        </CardActions>
      </Card>
    </div>
  )
}

// ── Versions ──────────────────────────────────────────────────────────────────

const VERSIONS: readonly Version[] = [
  {
    id: 'A',
    title: DENSITY_TITLES.compact,
    good: 'The whole tool fits on one screen, without scrolling. The site uses it now.',
    bad: 'A long text in a card feels a little packed.',
    pick: true,
    sample: <Sample density="compact" />,
  },
  { id: 'B', title: DENSITY_TITLES.snug, good: 'A breath more air, and hardly any row is lost.', bad: 'So close to compact that few will see it.', sample: <Sample density="snug" /> },
  { id: 'C', title: DENSITY_TITLES.default, good: 'Calm. Good for a website and for settings you open now and then.', bad: 'A panel beside your work gets long.', sample: <Sample density="default" /> },
  { id: 'D', title: DENSITY_TITLES.relaxed, good: 'Every part has a place of its own.', bad: 'The eye has to jump between the parts.', sample: <Sample density="relaxed" /> },
  { id: 'E', title: DENSITY_TITLES.spacious, good: 'Good for one question on an empty page.', bad: 'Too loose for work: half of the card is air.', sample: <Sample density="spacious" /> },
]

export function SpaceChoices() {
  return <Versions name="pillar-space" question="How much air is there in a card?" text="Only the air changes. Buttons, fields and rows keep their size." versions={VERSIONS} />
}
