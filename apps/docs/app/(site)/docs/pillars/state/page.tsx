import type { Metadata } from 'next'
import { AxisChoice } from '../../../../../site/pillars/axis-choice'
import { PillarPage } from '../../../../../site/pillars/pillar-page'
import { StateChoices } from '../../../../../site/pillars/state/choices'
import { Ladder } from '../../../../../site/pillars/state/ladder'
import { STATE_PAIRS } from '../../../../../site/pillars/state/pairs'
import { StatePreview } from '../../../../../site/pillars/state/preview'
import { STATE_VALUES } from '../../../../../site/pillars/state/values'
import { SourceCode } from '../../../../../site/source-code'

export const metadata: Metadata = { title: 'State' }

const POINTERS = { desktop: 'Arrow', web: 'Hand' }

const CHANGE = `<html data-platform="web">

<Button disabled>Export</Button>
<Button busy>Export</Button>`

export default function StatePage() {
  return (
    <PillarPage
      name="state"
      preview={<StatePreview />}
      rule={{ text: 'Hover and press lay a little more ink over whatever is below, the same amount each time.', content: <Ladder /> }}
      pairs={STATE_PAIRS}
      versions={<StateChoices />}
      values={STATE_VALUES}
      change={{
        text: 'Every control gets its states by itself. The theme chooses the pointer: an arrow for an app, a hand for a website. The switch here changes this whole site.',
        content: (
          <>
            <AxisChoice axis="platform" label="Pointer over a button" titles={POINTERS} />
            <SourceCode code={CHANGE} />
          </>
        ),
      }}
    />
  )
}
