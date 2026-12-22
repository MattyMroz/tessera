import type { Metadata } from 'next'
import { Bullets, DocPage, DocSection } from '../../../../site/page-parts'
import { SlidingSamples } from '../../../../site/sliding-samples'
import { SourceCode } from '../../../../site/source-code'

export const metadata: Metadata = { title: 'Sliding' }

const SECTIONS = [
  { id: 'styles', title: 'Four styles' },
  { id: 'how', title: 'How it moves' },
  { id: 'set', title: 'Choose a style' },
]

const SET = `<ToggleGroup aria-label="Range" sliding="glide">…</ToggleGroup>

<html data-sliding="bounce">`

export default function SlidingPage() {
  return (
    <DocPage title="Sliding" summary="One pill shows the choice and one shows the hover. Both travel, in every list, group, menu and tab." sections={SECTIONS}>
      <DocSection id="styles" title="Four styles" text="Click from one end to the other to see the difference.">
        <SlidingSamples />
      </DocSection>
      <DocSection id="how" title="How it moves">
        <Bullets
          items={[
            'In a row each edge of the pill has its own spring. The one in front settles in 200 ms, the one behind in 420 ms.',
            'In a column the pill keeps its height and travels as one piece, a little slower, so the eye can follow it from row to row: 320 ms for the choice and 280 ms for the hover.',
            'A new target in the middle of a flight keeps the place and the speed, so nothing jumps.',
            'In a row the hover is quicker than the choice: 120 and 260 ms.',
            'Over a gap or a separator the pill waits on the last item. It fades only when the pointer leaves the group.',
            'The pill is a window with a longer fill behind it. Both only move, so the corners never bend, no seam opens and the main thread rests.',
          ]}
        />
      </DocSection>
      <DocSection id="set" title="Choose a style" text="For one element, a part of a page or the whole app.">
        <SourceCode code={SET} />
      </DocSection>
    </DocPage>
  )
}
