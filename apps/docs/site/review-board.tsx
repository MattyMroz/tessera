'use client'

import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'
import { CopyButton } from './copy-button'
import { LinkButton } from './link-button'
import { ReviewControls, useReviews, type Review } from './review'

type Element = {
  readonly name: string
  readonly title: string
  readonly group: string
  readonly variants: readonly { readonly id: string; readonly title: string }[]
}

const VERDICTS: Readonly<Record<Review['verdict'], string>> = { open: 'to review', accepted: 'accepted', fix: 'needs work' }

function lineOf({ title }: Element, review: Review | undefined): string {
  const variant = review?.variant === undefined ? '' : `, variant ${review.variant}`
  const note = review?.note ? `: ${review.note}` : ''
  return `- ${title}: ${VERDICTS[review?.verdict ?? 'open']}${variant}${note}`
}

export function ReviewBoard({ elements }: { readonly elements: readonly Element[] }) {
  const reviews = useReviews()
  const count = (verdict: Review['verdict']): number => elements.filter(({ name }) => (reviews[name]?.verdict ?? 'open') === verdict).length

  return (
    <main className="flex flex-col gap-12 pb-24">
      <div className="flex flex-wrap items-end justify-between gap-card">
        <div className="flex flex-col gap-group">
          <Heading level={1} variant="display">
            Review
          </Heading>
          <Text as="p">{`${count('accepted')} accepted, ${count('fix')} need work, ${count('open')} to review. The verdicts stay in this browser.`}</Text>
        </div>
        <CopyButton label="Copy all verdicts" text={elements.map((element) => lineOf(element, reviews[element.name])).join('\n')} />
      </div>
      <ul className="flex flex-col gap-8">
        {elements.map(({ name, title, variants }) => (
          <li key={name} className="flex flex-col gap-group">
            <div>
              <LinkButton href={`/components/${name}`} variant="soft">
                {title}
              </LinkButton>
            </div>
            <ReviewControls name={name} title={title} variants={variants} />
          </li>
        ))}
      </ul>
    </main>
  )
}
