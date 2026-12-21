import type { Metadata } from 'next'
import { PAGES } from '../../../content'
import { LinkButton } from '../../../site/link-button'
import { Bullets, DocPage, DocSection } from '../../../site/page-parts'

export const metadata: Metadata = { title: 'Introduction' }

const SECTIONS = [
  { id: 'what', title: 'What it is' },
  { id: 'layers', title: 'Three layers' },
  { id: 'rules', title: 'Rules it keeps' },
]

export default function IntroductionPage() {
  return (
    <DocPage title="Introduction" summary="A tessera is one tile of a mosaic. Here every element is a tile that already fits the others." sections={SECTIONS}>
      <DocSection id="what" title="What it is">
        <p>{`Tessera is a set of ${PAGES.length} React elements for desktop apps and websites. You put them together and write no styles of your own.`}</p>
        <div className="flex flex-wrap gap-group">
          <LinkButton href="/docs/installation" variant="solid">
            Install
          </LinkButton>
          <LinkButton href="/components" variant="outline">
            See the elements
          </LinkButton>
        </div>
      </DocSection>
      <DocSection id="layers" title="Three layers">
        <Bullets
          items={[
            'Pillars hold every number and color: color, type, space, size, shape, depth, state, focus and motion.',
            'Recipes turn the pillars into a few kinds of things: a control, a surface, a row, an indicator, a text.',
            'Elements only arrange parts. A change in a pillar reaches all of them at once.',
          ]}
        />
      </DocSection>
      <DocSection id="rules" title="Rules it keeps">
        <Bullets
          items={[
            'Content stands at an equal optical distance from every edge of its container.',
            'A corner inside a corner shares its centre.',
            'Choice and hover travel: one pill moves between the options, its front edge first.',
            'Motion runs on the compositor and stops when the system asks for less of it.',
            'No element contains text of its own, so it speaks the language of your app.',
          ]}
        />
      </DocSection>
    </DocPage>
  )
}
