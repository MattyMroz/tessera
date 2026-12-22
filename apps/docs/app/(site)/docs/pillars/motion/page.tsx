import type { Metadata } from 'next'
import { AxisChoice } from '../../../../../site/pillars/axis-choice'
import { MotionChoices } from '../../../../../site/pillars/motion/choices'
import { Curves } from '../../../../../site/pillars/motion/curves'
import { MOTION_PAIRS } from '../../../../../site/pillars/motion/pairs'
import { PillFlight } from '../../../../../site/pillars/motion/pill-flight'
import { MotionPreview } from '../../../../../site/pillars/motion/preview'
import { Timeline } from '../../../../../site/pillars/motion/timeline'
import { MOTION_VALUES } from '../../../../../site/pillars/motion/values'
import { PillarPage } from '../../../../../site/pillars/pillar-page'
import { SourceCode } from '../../../../../site/source-code'

export const metadata: Metadata = { title: 'Motion' }

const MOTIONS = { on: 'On', off: 'Off' }
const KINDS = { stretch: 'Stretch', glide: 'Glide', bounce: 'Bounce', off: 'Off' }

const LESSONS = [
  { id: 'pill', title: 'The pill', text: 'One pill shows the choice and one shows the hover. In flight only the translation changes, so the corners never bend.', content: <PillFlight /> },
  { id: 'curves', title: 'Curves', text: 'The same time, six ways to spend it.', content: <Curves /> },
]

const CHANGE = `<html data-motion="off">
<html data-sliding="glide">

<ToggleGroup aria-label="Range" sliding="bounce">…</ToggleGroup>`

export default function MotionPage() {
  return (
    <PillarPage
      name="motion"
      preview={<MotionPreview />}
      rule={{ text: 'The smaller the thing, the shorter the motion. Nothing waits for it: a click works from the first moment.', content: <Timeline /> }}
      lessons={LESSONS}
      pairs={MOTION_PAIRS}
      versions={<MotionChoices />}
      values={MOTION_VALUES}
      change={{
        text: 'For the whole app, a part of a page or one element. When the system asks for less motion, things stay in place and only colors fade. The switches here change this whole site.',
        content: (
          <>
            <div className="flex flex-wrap gap-x-8 gap-y-card">
              <AxisChoice axis="motion" label="Motion" titles={MOTIONS} />
              <AxisChoice axis="sliding" label="Sliding" titles={KINDS} />
            </div>
            <SourceCode code={CHANGE} />
          </>
        ),
      }}
    />
  )
}
