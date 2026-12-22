import type { Metadata } from 'next'
import { AxisChoice } from '../../../../../site/pillars/axis-choice'
import { PillarPage } from '../../../../../site/pillars/pillar-page'
import { ButtonAnatomy } from '../../../../../site/pillars/size/anatomy'
import { SizeChoices } from '../../../../../site/pillars/size/choices'
import { SIZE_PAIRS } from '../../../../../site/pillars/size/pairs'
import { SizePreview } from '../../../../../site/pillars/size/preview'
import { SIZE_TITLES } from '../../../../../site/pillars/size/sizes'
import { StepsTable } from '../../../../../site/pillars/size/steps-table'
import { SIZE_VALUES } from '../../../../../site/pillars/size/values'
import { SourceCode } from '../../../../../site/source-code'

export const metadata: Metadata = { title: 'Size' }

const LESSONS = [{ id: 'steps', title: 'Five steps', text: 'Measured on the buttons in the table, in px. Around is the gap in a track or a menu.', content: <StepsTable /> }]

const CHANGE = `<html data-size="md">

<section data-size="sm">…</section>

<Button size="xl">Start</Button>`

export default function SizePage() {
  return (
    <PillarPage
      name="size"
      preview={<SizePreview />}
      rule={{ text: 'You choose the height. Text, icon, gap and line follow from it.', content: <ButtonAnatomy /> }}
      lessons={LESSONS}
      pairs={SIZE_PAIRS}
      versions={<SizeChoices />}
      values={SIZE_VALUES}
      change={{
        text: 'For the whole app, for a part of a page or for one element. The slider here changes this whole site.',
        content: (
          <>
            <AxisChoice axis="size" label="Size of controls" titles={SIZE_TITLES} />
            <SourceCode code={CHANGE} />
          </>
        ),
      }}
    />
  )
}
