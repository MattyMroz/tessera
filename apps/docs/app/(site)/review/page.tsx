import type { Metadata } from 'next'
import { PAGES } from '../../../content'
import { ReviewBoard } from '../../../site/review-board'

export const metadata: Metadata = { title: 'Review' }

export default function ReviewPage() {
  return <ReviewBoard elements={PAGES.map(({ doc: { name, title, group, variants } }) => ({ name, title, group, variants: variants.map(({ id, title: label }) => ({ id, title: label })) }))} />
}
