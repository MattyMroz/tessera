import type { Metadata } from 'next'
import { AxisChoice } from '../../../../../site/pillars/axis-choice'
import { PillarPage } from '../../../../../site/pillars/pillar-page'
import { SpaceChoices } from '../../../../../site/pillars/space/choices'
import { DENSITY_TITLES } from '../../../../../site/pillars/space/densities'
import { Doubling } from '../../../../../site/pillars/space/doubling'
import { NeverTouching } from '../../../../../site/pillars/space/neighbours'
import { SPACE_PAIRS } from '../../../../../site/pillars/space/pairs'
import { SpacePreview } from '../../../../../site/pillars/space/preview'
import { SPACE_VALUES } from '../../../../../site/pillars/space/values'
import { SourceCode } from '../../../../../site/source-code'

export const metadata: Metadata = { title: 'Space' }

const LESSONS = [
  {
    id: 'neighbours',
    title: 'Never touching',
    text: 'In your own repository the ESLint plugin of Tessera finds two buttons that touch and asks for a gap.',
    content: <NeverTouching />,
  },
]

const CHANGE = `<html data-density="default">

<section data-density="spacious">…</section>

<div className="flex flex-col gap-group">…</div>
<div className="grid gap-card">…</div>`

export default function SpacePage() {
  return (
    <PillarPage
      name="space"
      preview={<SpacePreview />}
      rule={{ text: 'Every step outwards doubles the distance.', content: <Doubling /> }}
      lessons={LESSONS}
      pairs={SPACE_PAIRS}
      versions={<SpaceChoices />}
      values={SPACE_VALUES}
      change={{
        text: 'One choice for the whole app or for a part of a page. In your own layout use the names, not numbers: gap-inset, gap-group, gap-card-small, gap-card. The slider here changes this whole site.',
        content: (
          <>
            <AxisChoice axis="density" label="Density" titles={DENSITY_TITLES} />
            <SourceCode code={CHANGE} />
          </>
        ),
      }}
    />
  )
}
