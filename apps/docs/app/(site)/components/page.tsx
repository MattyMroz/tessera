import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'

import ArrowRight from 'lucide-react/icons/arrow-right'
import type { Metadata } from 'next'

import { PAGES } from '../../../content'
import { GROUPS } from '../../../site/doc'
import { LinkButton } from '../../../site/link-button'
import { DocPage, DocSection } from '../../../site/page-parts'

export const metadata: Metadata = { title: 'Components' }

const GROUPED = GROUPS.map((group) => ({ group, pages: PAGES.filter(({ doc }) => doc.group === group) })).filter(({ pages }) => pages.length > 0)

export default function ComponentsPage() {
  return (
    <DocPage
      title="Components"
      summary={`${PAGES.length} elements that share one scale of sizes, one set of corners and one way of moving.`}
      sections={GROUPED.map(({ group }) => ({ id: group.toLowerCase(), title: group }))}
    >
      {GROUPED.map(({ group, pages }) => (
        <DocSection key={group} id={group.toLowerCase()} title={group}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {pages.map(({ doc, demos: { Preview } }) => (
              <article key={doc.name} aria-labelledby={`gallery-${doc.name}`} className="flex flex-col gap-group">
                <div data-recipe="surface" data-level="sunken" data-variant="stage" className="h-72 overflow-hidden">
                  <div className="flex w-full flex-wrap items-center justify-center gap-card">
                    <Preview />
                  </div>
                </div>
                <div className="flex items-start justify-between gap-group">
                  <div className="flex flex-col gap-inset">
                    <Heading level={3} id={`gallery-${doc.name}`}>
                      {doc.title}
                    </Heading>
                    <Text variant="description">{doc.summary}</Text>
                  </div>
                  <LinkButton href={`/components/${doc.name}`} variant="soft" aria-label={`Open ${doc.title}`} icon={<ArrowRight />} />
                </div>
              </article>
            ))}
          </div>
        </DocSection>
      ))}
    </DocPage>
  )
}
