'use client'

import { Avatar } from '@mattymroz/tessera/avatar'
import { Stepper, Timeline, TimelineItem } from '@mattymroz/tessera/stepper'
import Upload from 'lucide-react/icons/upload'
import { Edge, LONG } from '../edge'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const STATES = { done: 'Done', current: 'You are here', error: 'Needs a fix', upcoming: 'Not started' } as const
const ADDRESS = 'https://mangashift.com/projects/7f3a9c2e/chapters/0012/pages/0003/bubbles?highlight=translation-review'
const SHORT = [{ label: 'A' }, { label: 'B', description: 'b' }, { label: 'C', failed: true }, { label: 'D' }]
const LONG_STEPS = [{ label: LONG, description: LONG }, { label: ADDRESS, description: ADDRESS }, { label: LONG }]
const TWELVE = Array.from({ length: 12 }, (_, index) => ({ label: `Step ${index + 1}` }))

const count = (at: number, all: number): string => `${at} of ${all}`

function ignore() {
  return undefined
}

export function StepperEdge() {
  return (
    <Edge data-edge-component="stepper" title="Stepper">
      {SIZES.map((size) => (
        <div key={size} className="flex w-full flex-col gap-group">
          <Stepper size={size} aria-label={`Steps ${size}`} steps={SHORT} value={1} onValueChange={ignore} stateLabels={STATES} countLabel={count} />
          <Stepper size={size} variant="bars" aria-label={`Bars ${size}`} steps={SHORT} value={1} stateLabels={STATES} countLabel={count} />
        </div>
      ))}
      <Stepper aria-label="Failed step is open" steps={SHORT} value={2} stateLabels={STATES} countLabel={count} />
      <Stepper aria-label="Everything done" steps={TWELVE.slice(0, 3)} value={3} stateLabels={STATES} countLabel={count} />
      <Stepper aria-label="Long steps" steps={LONG_STEPS} value={1} onValueChange={ignore} stateLabels={STATES} countLabel={count} />
      <Stepper variant="bars" aria-label="Long bars" steps={LONG_STEPS} value={1} stateLabels={STATES} countLabel={count} />
      <Stepper aria-label="Twelve steps" steps={TWELVE} value={6} stateLabels={STATES} countLabel={count} />
      <Stepper aria-label="One step" steps={TWELVE.slice(0, 1)} value={0} stateLabels={STATES} countLabel={count} />
      <Stepper orientation="vertical" aria-label="Long column" steps={LONG_STEPS} value={1} onValueChange={ignore} stateLabels={STATES} countLabel={count} />
      <Timeline aria-label="Long history">
        <TimelineItem title="A" />
        <TimelineItem icon={<Upload />} tone="danger" title={LONG} description={ADDRESS} time={LONG} />
        <TimelineItem media={<Avatar alt="Ada">A</Avatar>} title={ADDRESS} description={LONG} time="Now" />
        <TimelineItem tone="success" title="Last" time="Then" />
      </Timeline>
    </Edge>
  )
}
