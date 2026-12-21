import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PAGES } from '../../../../content'
import { ComponentPage } from '../../../../site/component-page'

type Props = { readonly params: Promise<{ readonly name: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return PAGES.map(({ doc }) => ({ name: doc.name }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params
  const page = PAGES.find(({ doc }) => doc.name === name)
  return page ? { title: page.doc.title, description: page.doc.summary } : {}
}

export default async function Page({ params }: Props) {
  const { name } = await params
  const page = PAGES.find(({ doc }) => doc.name === name)
  if (!page) notFound()
  return <ComponentPage {...page} />
}
