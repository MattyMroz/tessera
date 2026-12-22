import type { Metadata } from 'next'
import { PillarPage } from '../../../../../site/pillars/pillar-page'
import { CapTrim } from '../../../../../site/pillars/type/cap-trim'
import { TypeChoices } from '../../../../../site/pillars/type/choices'
import { Letters } from '../../../../../site/pillars/type/letters'
import { TYPE_PAIRS } from '../../../../../site/pillars/type/pairs'
import { TypePreview } from '../../../../../site/pillars/type/preview'
import { TYPE_VALUES } from '../../../../../site/pillars/type/values'
import { SourceCode } from '../../../../../site/source-code'

export const metadata: Metadata = { title: 'Type' }

const LESSONS = [
  { id: 'letters', title: 'Space between letters', text: 'Small letters need air between them, large ones look better closer. Today only the hero is closer. You choose it below.', content: <Letters /> },
]

const CHANGE = `<Heading level={1} variant="hero">Read tonight</Heading>
<Heading level={2}>Winter light</Heading>

<Text>The harbour froze.</Text>
<Text variant="description">24 pages</Text>`

export default function TypePage() {
  return (
    <PillarPage
      name="type"
      preview={<TypePreview />}
      rule={{ text: 'You pick a role, not a size. Distances count from the capitals, not from the line.', content: <CapTrim /> }}
      lessons={LESSONS}
      pairs={TYPE_PAIRS}
      versions={<TypeChoices />}
      values={TYPE_VALUES}
      change={{
        text: 'Pick the role in your code: the variant sets the look, the level sets the place in the outline of the page. The theme has one family today, Inter.',
        content: <SourceCode code={CHANGE} />,
      }}
    />
  )
}
