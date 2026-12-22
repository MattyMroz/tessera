import type { Metadata } from 'next'
import { AxisChoice } from '../../../../../site/pillars/axis-choice'
import { PillarPage } from '../../../../../site/pillars/pillar-page'
import { Capsule } from '../../../../../site/pillars/shape/capsule'
import { ShapeChoices } from '../../../../../site/pillars/shape/choices'
import { CircleOrSquircle } from '../../../../../site/pillars/shape/curves'
import { CutCorner } from '../../../../../site/pillars/shape/cut-corner'
import { FolderTab } from '../../../../../site/pillars/shape/folder-tab'
import { IconEnd } from '../../../../../site/pillars/shape/icon-end'
import { Joining } from '../../../../../site/pillars/shape/joining'
import { RealNests } from '../../../../../site/pillars/shape/nests'
import { OneCentre } from '../../../../../site/pillars/shape/one-centre'
import { SHAPE_PAIRS } from '../../../../../site/pillars/shape/pairs'
import { ShapePreview } from '../../../../../site/pillars/shape/preview'
import { RoomForCurve } from '../../../../../site/pillars/shape/room'
import { CORNER_TITLES, CURVE_TITLES } from '../../../../../site/pillars/shape/titles'
import { SHAPE_VALUES } from '../../../../../site/pillars/shape/values'
import { SourceCode } from '../../../../../site/source-code'

export const metadata: Metadata = { title: 'Shape' }

const LESSONS = [
  { id: 'room', title: 'Room for the curve', text: 'The distance to the content grows by a quarter of the corner.', content: <RoomForCurve /> },
  { id: 'capsule', title: 'Capsule and track', text: 'A capsule is half of its height. What wraps it adds the gap.', content: <Capsule /> },
  { id: 'icon', title: 'Icon in a round end', text: 'An icon stands closer to the edge than a text.', content: <IconEnd /> },
  { id: 'joining', title: 'Joining', text: 'Neighbours find out by themselves which corners are free.', content: <Joining /> },
  { id: 'cut', title: 'Cut corner', text: 'Three circles carve room for a sign.', content: <CutCorner /> },
  { id: 'folder', title: 'Folder tab', text: 'A foot is a square with a circle taken out.', content: <FolderTab /> },
  { id: 'curve', title: 'Circle or squircle', text: 'Two curves with one corner.', content: <CircleOrSquircle /> },
  { id: 'nests', title: 'Real nests', text: 'The same rules in real elements, measured in this browser.', content: <RealNests /> },
]

const CHANGE = `<html data-corners="lg" data-curve="round">

<section data-corners="md">
  <Card>…</Card>
</section>

<ButtonGroup aria-label="Edit">…</ButtonGroup>

<div data-recipe="join" data-join="x">…</div>`

export default function ShapePage() {
  return (
    <PillarPage
      name="shape"
      preview={<ShapePreview />}
      rule={{ text: 'An inner corner is the outer corner minus the distance between them.', content: <OneCentre /> }}
      lessons={LESSONS}
      pairs={SHAPE_PAIRS}
      versions={<ShapeChoices />}
      values={SHAPE_VALUES}
      change={{
        text: 'Two choices of the theme, for the whole app or for a part of a page. The switches here change this whole site.',
        content: (
          <>
            <div className="flex flex-wrap gap-x-8 gap-y-card">
              <AxisChoice axis="corners" label="Corners" titles={CORNER_TITLES} />
              <AxisChoice axis="curve" label="Curve" titles={CURVE_TITLES} />
            </div>
            <SourceCode code={CHANGE} />
          </>
        ),
      }}
    />
  )
}
