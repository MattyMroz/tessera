import type { Metadata } from 'next'
import { ColorNames } from '../../../../../site/pillars/color-names'
import { ColorPreview } from '../../../../../site/pillars/color-preview'
import { ColorRoles } from '../../../../../site/pillars/color-roles'
import { PillarPage } from '../../../../../site/pillars/pillar-page'

export const metadata: Metadata = { title: 'Color' }

const LESSONS = [
  { id: 'names', title: 'Every name', text: 'What a color is for, what it lies on, how clear it is there, and why it is this one. The contrast is measured in your browser, on the hardest plane.', content: <ColorRoles /> },
]

export default function ColorPage() {
  return (
    <PillarPage
      name="color"
      preview={<ColorPreview />}
      rule={{ text: 'A color is named after its job, so one change reaches every place that has this job.', content: <ColorNames /> }}
      lessons={LESSONS}
      pairs={[]}
      versions={null}
      values={{ groups: [] }}
      change={{ text: '', content: null }}
    />
  )
}
