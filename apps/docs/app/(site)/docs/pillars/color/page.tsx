import type { Metadata } from 'next'
import { ColorAccents } from '../../../../../site/pillars/color-accents'
import { ColorChange } from '../../../../../site/pillars/color-change'
import { ColorChecks } from '../../../../../site/pillars/color-checks'
import { ColorNames } from '../../../../../site/pillars/color-names'
import { DO_AND_DONT } from '../../../../../site/pillars/color-pairs'
import { ColorPreview } from '../../../../../site/pillars/color-preview'
import { ColorRoles } from '../../../../../site/pillars/color-roles'
import { ColorShare } from '../../../../../site/pillars/color-share'
import { ColorStairs } from '../../../../../site/pillars/color-stairs'
import { COLOR_VALUES } from '../../../../../site/pillars/color-values'
import { ColorVersions } from '../../../../../site/pillars/color-versions'
import { PillarPage } from '../../../../../site/pillars/pillar-page'

export const metadata: Metadata = { title: 'Color' }

const LESSONS = [
  { id: 'steps', title: 'Steps of lightness', text: 'From a track, sunk into the page, to a window above everything. Lightness is measured in OKLab, where equal steps look equal.', content: <ColorStairs /> },
  { id: 'accents', title: 'Twenty accents and yours', text: 'The same elements in every accent, with the contrast of the label on the button.', content: <ColorAccents /> },
  { id: 'share', title: 'How much accent', text: 'Pull the slider. The share is measured on the sample you see.', content: <ColorShare /> },
  { id: 'checks', title: 'Nine questions', text: 'Measured in your browser, in the accent you have on now.', content: <ColorChecks /> },
  { id: 'names', title: 'Every name', text: 'What a color is for, what it lies on, how clear it is there, and why it is this one. The contrast is measured in your browser, on the hardest plane.', content: <ColorRoles /> },
]

export default function ColorPage() {
  return (
    <PillarPage
      name="color"
      preview={<ColorPreview />}
      rule={{ text: 'A color is named after its job, so one change reaches every place that has this job.', content: <ColorNames /> }}
      lessons={LESSONS}
      pairs={DO_AND_DONT}
      versions={<ColorVersions />}
      values={COLOR_VALUES}
      change={{ text: 'These three change this whole site and stay in this browser.', content: <ColorChange /> }}
    />
  )
}
