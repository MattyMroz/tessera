'use client'

import { Button } from '@mattymroz/tessera/button'
import { Text } from '@mattymroz/tessera/text'
import Plus from 'lucide-react/icons/plus'
import { Painted } from '../paint'
import { Stage } from '../stage'
import { FROZEN, STEPS } from './steps'

const LOOKS = [
  { title: 'Solid', variant: 'solid', tone: undefined },
  { title: 'Soft', variant: 'soft', tone: undefined },
  { title: 'Outline', variant: 'outline', tone: undefined },
  { title: 'Quiet', variant: 'ghost', tone: undefined },
  { title: 'Danger', variant: 'soft', tone: 'danger' },
] as const

const COLUMNS = [...STEPS.map(({ title }) => title), 'Off']

function Row({ title, variant, tone }: (typeof LOOKS)[number]) {
  return (
    <li className="col-span-full grid grid-cols-subgrid items-center">
      <span className="hidden @md:block">
        <Text variant="description">{title}</Text>
      </span>
      <Button variant={variant} {...(tone && { tone })} hug icon={<Plus />}>
        Add
      </Button>
      {(['hover', 'press'] as const).map((step) => (
        <Painted key={step} aria-hidden="true" data-recipe="control" data-variant={variant} data-tone={tone} values={FROZEN[step]}>
          <span data-slot="icon">
            <Plus />
          </span>
          <span data-slot="label">Add</span>
        </Painted>
      ))}
      <Button variant={variant} {...(tone && { tone })} hug icon={<Plus />} disabled>
        Add
      </Button>
    </li>
  )
}

export function StatePreview() {
  return (
    <Stage height="large">
      <div className="@container w-full max-w-176">
        <ul className="grid grid-cols-[repeat(4,max-content)] justify-center gap-x-inset gap-y-6 @md:grid-cols-[4rem_repeat(4,max-content)] @md:gap-x-8">
          <li className="col-span-full grid grid-cols-subgrid justify-items-center">
            <span className="hidden @md:block" />
            {COLUMNS.map((title) => (
              <Text key={title} variant="label">
                {title}
              </Text>
            ))}
          </li>
          {LOOKS.map((look) => (
            <Row key={look.title} {...look} />
          ))}
        </ul>
      </div>
    </Stage>
  )
}
