import type { Metadata } from 'next'
import { PillarPage } from '../../../../../site/pillars/pillar-page'
import { CutCorner } from '../../../../../site/pillars/shape/cut-corner'
import { FolderTab } from '../../../../../site/pillars/shape/folder-tab'
import { OneCentre } from '../../../../../site/pillars/shape/one-centre'
import { SHAPE_VALUES } from '../../../../../site/pillars/shape/values'

export const metadata: Metadata = { title: 'Shape' }

const LESSONS = [
  { id: 'cut', title: 'Cut corner', text: 'Three circles carve room for a sign.', content: <CutCorner /> },
  { id: 'folder', title: 'Folder tab', text: 'A foot is a square with a circle taken out.', content: <FolderTab /> },
]

export default function ShapePage() {
  return (
    <PillarPage
      name="shape"
      preview={null}
      rule={{ text: 'An inner corner is the outer corner minus the distance between them.', content: <OneCentre /> }}
      lessons={LESSONS}
      pairs={[]}
      versions={null}
      values={SHAPE_VALUES}
      change={{ text: '', content: null }}
    />
  )
}
