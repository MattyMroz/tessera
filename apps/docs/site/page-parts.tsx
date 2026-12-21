import { Heading } from '@mattymroz/tessera/heading'
import { ScrollArea } from '@mattymroz/tessera/scroll-area'
import { Text } from '@mattymroz/tessera/text'
import type { ReactNode } from 'react'
import { OnThisPage, type Section } from './on-this-page'

export type DocPageProps = { readonly title: string; readonly summary: string; readonly sections: readonly Section[]; readonly action?: ReactNode; readonly children: ReactNode }

export function DocPage({ title, summary, sections, action, children }: DocPageProps) {
  return (
    <div className="flex gap-14">
      <main className="flex min-w-0 flex-1 flex-col gap-12 pb-24">
        <div className="flex items-start gap-card">
          <div className="flex min-w-0 flex-1 flex-col gap-card-small">
            <Heading level={1} variant="display">
              {title}
            </Heading>
            <Text as="p" variant="lead">
              {summary}
            </Text>
          </div>
          {action}
        </div>
        {children}
      </main>
      <div className="sticky top-23 -mx-3 -mt-1 hidden max-h-[calc(100dvh-7rem)] w-54 flex-none self-start xl:flex">
        <ScrollArea aria-label="On this page">
          <div className="px-3 py-1">
            <OnThisPage sections={sections} />
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}

export function DocSection({ id, title, text, children }: { readonly id: string; readonly title: string; readonly text?: string; readonly children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-24 flex-col gap-card">
      <div className="flex flex-col gap-group">
        <Heading level={2} variant="screen-title" id={`${id}-title`}>
          {title}
        </Heading>
        {text === undefined ? null : (
          <Text as="p" variant="description">
            {text}
          </Text>
        )}
      </div>
      {children}
    </section>
  )
}

export function Bullets({ items }: { readonly items: readonly string[] }) {
  return (
    <ul className="flex flex-col gap-group">
      {items.map((item) => (
        <li key={item} className="flex gap-group">
          <span aria-hidden="true">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
