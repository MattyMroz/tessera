import type { Metadata } from 'next'
import { AxisChoice } from '../../../../../site/pillars/axis-choice'
import { LayoutChoices } from '../../../../../site/pillars/layout/choices'
import { codeNumbers } from '../../../../../site/pillars/layout/code-numbers'
import { Columns } from '../../../../../site/pillars/layout/columns'
import { Narrow } from '../../../../../site/pillars/layout/narrow'
import { NumbersTable } from '../../../../../site/pillars/layout/numbers-table'
import { LAYOUT_PAIRS } from '../../../../../site/pillars/layout/pairs'
import { Panels } from '../../../../../site/pillars/layout/panels'
import { LayoutPreview } from '../../../../../site/pillars/layout/preview'
import { LAYOUT_VALUES } from '../../../../../site/pillars/layout/values'
import { PillarPage } from '../../../../../site/pillars/pillar-page'
import { DENSITY_TITLES } from '../../../../../site/pillars/space/densities'
import { SourceCode } from '../../../../../site/source-code'

export const metadata: Metadata = { title: 'Layout' }

const CHANGE = `<Bento columns={3}>
  <BentoItem wide>…</BentoItem>
</Bento>

<Splitter snap={[1 / 3, 2 / 3]}>
  <SplitterPanel min={200}>…</SplitterPanel>
</Splitter>

<Picture ratio="wide" alt="A lake" src="…" />`

export default function LayoutPage() {
  const { narrow, leastPanel, magnetReach, magnets, list } = codeNumbers()
  const lessons = [
    { id: 'panels', title: 'Panels and magnets', text: 'A panel never goes under its least width, and its edge catches on a quarter and a half.', content: <Panels least={leastPanel} reach={magnetReach} magnets={magnets} /> },
    { id: 'narrow', title: 'One narrow point', text: `A card looks at its own room, not at the screen. From ${narrow} px inside it puts things side by side.`, content: <Narrow width={narrow} /> },
    { id: 'code', title: 'Numbers in the code', text: 'CSS cannot hold these. The page reads them from the files of the library.', content: <NumbersTable numbers={list} /> },
  ]
  return (
    <PillarPage
      name="layout"
      preview={<LayoutPreview />}
      rule={{ text: 'Count the room, not the screen: as many columns as fit, and what is left is shared.', content: <Columns /> }}
      lessons={lessons}
      pairs={LAYOUT_PAIRS}
      versions={<LayoutChoices />}
      values={LAYOUT_VALUES}
      change={{
        text: 'The gaps grow with the density. The rest is a prop of the element. The slider here changes this whole site.',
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
