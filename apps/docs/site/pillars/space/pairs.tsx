import { Card, CardHeader } from '@mattymroz/tessera/card'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import { Heading } from '@mattymroz/tessera/heading'
import { Separator } from '@mattymroz/tessera/separator'
import { Text } from '@mattymroz/tessera/text'
import { Fragment } from 'react'
import type { Pair } from '../pairs'

// ── Samples ───────────────────────────────────────────────────────────────────

const CHAPTERS = [
  { title: 'Arrival', text: 'The harbour froze before the last boat was in.' },
  { title: 'The lamp', text: 'It burned all night on the end of the pier.' },
]

const TASKS = [
  ['Pages', 'Cover', 'Notes'],
  ['Mail', 'Phone', 'Printer'],
]

function Story({ even }: { readonly even?: true }) {
  return (
    <div className="w-64 max-w-full">
      <Card>
        <div className={`flex flex-col ${even ? 'gap-card-small' : 'gap-card'}`}>
          {CHAPTERS.map(({ title, text }) => (
            <div key={title} className={`flex flex-col ${even ? 'gap-card-small' : 'gap-inset'}`}>
              <Heading level={4}>{title}</Heading>
              <Text as="p" variant="description">
                {text}
              </Text>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function Tasks({ lined }: { readonly lined?: true }) {
  return (
    <div className="w-56 max-w-full">
      <Card>
        <div className={`flex flex-col ${lined ? 'gap-group' : 'gap-card'}`}>
          {TASKS.map((group) => (
            <div key={group.join('')} className="flex flex-col gap-group">
              {group.map((task, index) => (
                <Fragment key={task}>
                  {lined && (index > 0 || group !== TASKS[0]) && <Separator />}
                  <Checkbox defaultChecked={index === 0}>{task}</Checkbox>
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function Tiles({ apart }: { readonly apart: 'near' | 'far' }) {
  return (
    <div className={`grid w-72 max-w-full grid-cols-2 ${apart === 'near' ? 'gap-group' : 'gap-10'}`}>
      {['Library', 'Notes'].map((title) => (
        <Card key={title}>
          <CardHeader level={4} title={title} description="12 open" />
        </Card>
      ))}
    </div>
  )
}

// ── Pairs ─────────────────────────────────────────────────────────────────────

export const SPACE_PAIRS: readonly Pair[] = [
  {
    why: 'A title stands closer to its own text than to the text above. With equal distances you cannot tell whose title it is.',
    good: <Story />,
    bad: <Story even />,
  },
  {
    why: 'Empty space already divides two groups. A line under every row only adds things to look at.',
    good: <Tasks />,
    bad: <Tasks lined />,
  },
  {
    why: 'The air in a card is wider than the gap beside it. Further apart, two cards of one set fall into two sets.',
    good: <Tiles apart="near" />,
    bad: <Tiles apart="far" />,
  },
]
