import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions, CardHeader } from '@mattymroz/tessera/card'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Input } from '@mattymroz/tessera/input'
import type { Choices } from '@mattymroz/tessera/theme/theme'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'
import { Versions, type Version } from '../versions'
import { IconChoice } from './icon-end'
import { NestingChoice } from './nesting'
import { CORNER_TITLES, CURVE_TITLES } from './titles'

// ── Sample ────────────────────────────────────────────────────────────────────

const RANGES = ['Day', 'Week', 'Month']

function Sample({ corners, curve }: { readonly corners?: Choices['corners']; readonly curve?: Choices['curve'] }) {
  return (
    <div data-corners={corners} data-curve={curve} className="w-72 max-w-full">
      <Card>
        <CardHeader level={4} title="Weekly report" description="Mondays, to four people" />
        <ToggleGroup aria-label="Range" defaultValue="Week">
          {RANGES.map((range) => (
            <ToggleGroupItem key={range} value={range}>
              {range}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Input aria-label="Name" defaultValue="Sales" />
        <Checkbox defaultChecked>Add the chart</Checkbox>
        <CardActions>
          <Button variant="soft">Skip</Button>
          <Button variant="soft">Send</Button>
        </CardActions>
      </Card>
    </div>
  )
}

// ── Versions ──────────────────────────────────────────────────────────────────

const CORNERS: readonly Version[] = [
  { id: 'A', title: CORNER_TITLES.none, good: 'Sharp and dense. Lines meet without a gap.', bad: 'Cold, and a button looks like any other box.', sample: <Sample corners="none" /> },
  { id: 'B', title: CORNER_TITLES.sm, good: 'Quiet, like an old desktop tool.', bad: 'On small controls the corner is hardly seen.', sample: <Sample corners="sm" /> },
  { id: 'C', title: CORNER_TITLES.md, good: 'Soft, and still saves room in a dense panel.', bad: 'Buttons, fields and tags look alike.', sample: <Sample corners="md" /> },
  { id: 'D', title: CORNER_TITLES.lg, good: 'Friendly, and long buttons stay calm.', bad: 'A small control is almost a capsule and a large one is not, so two shapes mix.', sample: <Sample corners="lg" /> },
  {
    id: 'E',
    title: CORNER_TITLES.full,
    good: 'A control is a capsule at every size, so you see at once what can be pressed. The site uses it now.',
    bad: 'The round ends take a little more width.',
    pick: true,
    sample: <Sample corners="full" />,
  },
]

const CURVES: readonly Version[] = [
  {
    id: 'A',
    title: CURVE_TITLES.squircle,
    good: 'The edge flows into the corner, so a large card has no visible start of the arc. The site uses it now.',
    bad: 'A browser that does not know it draws a circle instead.',
    pick: true,
    sample: <Sample curve="squircle" />,
  },
  {
    id: 'B',
    title: CURVE_TITLES.round,
    good: 'The same in every browser, and the circles of the rule are real circles.',
    bad: 'On a large card you can see where the line ends and the arc begins.',
    sample: <Sample curve="round" />,
  },
]

export function ShapeChoices() {
  return (
    <div className="flex flex-col gap-16">
      <Versions name="pillar-shape" question="How round?" versions={CORNERS} />
      <NestingChoice />
      <Versions name="pillar-shape-curve" question="Which curve?" versions={CURVES} />
      <IconChoice />
    </div>
  )
}
