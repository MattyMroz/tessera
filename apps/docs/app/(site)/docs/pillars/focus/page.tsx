import type { Metadata } from 'next'
import { FocusChoices } from '../../../../../site/pillars/focus/choices'
import { FOCUS_PAIRS } from '../../../../../site/pillars/focus/pairs'
import { Places } from '../../../../../site/pillars/focus/places'
import { FocusPreview } from '../../../../../site/pillars/focus/preview'
import { RingAnatomy } from '../../../../../site/pillars/focus/ring-anatomy'
import { FOCUS_VALUES } from '../../../../../site/pillars/focus/values'
import { PillarPage } from '../../../../../site/pillars/pillar-page'
import { SourceCode } from '../../../../../site/source-code'

export const metadata: Metadata = { title: 'Focus' }

const LESSONS = [{ id: 'places', title: 'Three places', text: 'One ring, drawn where there is room for it.', content: <Places /> }]

const CHANGE = `<button data-focus="outer">…</button>
<button data-focus="inset">…</button>`

export default function FocusPage() {
  return (
    <PillarPage
      name="focus"
      preview={<FocusPreview />}
      rule={{ text: 'The ring shows only while you use the keyboard. It stands off the control and shares its centre.', content: <RingAnatomy /> }}
      lessons={LESSONS}
      pairs={FOCUS_PAIRS}
      versions={<FocusChoices />}
      values={FOCUS_VALUES}
      change={{
        text: 'Every element has its ring already. When you build your own control, say where the ring goes, and never draw one yourself.',
        content: <SourceCode code={CHANGE} />,
      }}
    />
  )
}
