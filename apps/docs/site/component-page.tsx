import { Badge } from '@mattymroz/tessera/badge'
import { Code } from '@mattymroz/tessera/code'
import { Heading } from '@mattymroz/tessera/heading'
import { Link } from '@mattymroz/tessera/link'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@mattymroz/tessera/table'
import { Tab, TabPanel, Tabs, TabsList } from '@mattymroz/tessera/tabs'
import { Text } from '@mattymroz/tessera/text'
import type { ReactNode } from 'react'
import { sourcesOf, type Source } from '../content/inspiration'
import type { ComponentDoc, Demos, Page, Part, Variant } from './doc'
import type { Section } from './on-this-page'
import { Bullets, DocPage, DocSection } from './page-parts'
import { FavouriteButton, ReviewButton } from './review'
import { demoSource } from './source'
import { SourceCode } from './source-code'

// ── Constants ─────────────────────────────────────────────────────────────────

const LINE_LENGTH = 80
const API_COLUMNS = ['Prop', 'What it does', 'Type', 'Default'] as const

// ── Stages ────────────────────────────────────────────────────────────────────

function Stage({ tall, children }: { readonly tall?: boolean; readonly children: ReactNode }) {
  return (
    <div data-recipe="surface" data-level="sunken" data-variant="stage" className={tall ? 'min-h-80' : 'min-h-40'}>
      <div className="flex w-full max-w-160 flex-wrap items-center justify-center gap-card">{children}</div>
    </div>
  )
}

function Demo({ doc, demos, name, tall }: { readonly doc: ComponentDoc; readonly demos: Demos; readonly name: string; readonly tall?: boolean }) {
  const Shown = demos[name]
  if (!Shown) throw new Error(`content/${doc.name}/demos.tsx has no demo ${name}`)
  return (
    <Tabs variant="line" defaultValue="preview">
      <TabsList aria-label={`${name}: preview or code`}>
        <Tab value="preview">Preview</Tab>
        <Tab value="code">Code</Tab>
      </TabsList>
      <TabPanel value="preview">
        <Stage {...(tall ? { tall } : {})}>
          <Shown />
        </Stage>
      </TabPanel>
      <TabPanel value="code">
        <SourceCode code={demoSource(doc.name, name)} />
      </TabPanel>
    </Tabs>
  )
}

// ── Sections ──────────────────────────────────────────────────────────────────

function VariantCard({ doc, demos, variant }: { readonly doc: ComponentDoc; readonly demos: Demos; readonly variant: Variant }) {
  const Shown = demos[variant.demo]
  if (!Shown) throw new Error(`content/${doc.name}/demos.tsx has no demo ${variant.demo}`)
  return (
    <div className="flex flex-col gap-group">
      <Stage>
        <Shown />
      </Stage>
      <div className="flex min-h-7 flex-wrap items-center gap-group">
        <Heading level={3}>{`${variant.id}. ${variant.title}`}</Heading>
        {variant.pick && <Badge size="sm">Recommended</Badge>}
        <div className="ml-auto">
          <FavouriteButton name={doc.name} variant={variant.id} />
        </div>
      </div>
      <ul className="flex flex-col gap-inset">
        {variant.good.map((text) => (
          <li key={text}>{`+ ${text}`}</li>
        ))}
        {variant.bad.map((text) => (
          <li key={text}>
            <Text variant="description">{`− ${text}`}</Text>
          </li>
        ))}
      </ul>
    </div>
  )
}

function PartRows({ part }: { readonly part: Part }) {
  return (
    <TableBody>
      <TableRow>
        <TableCell colSpan={API_COLUMNS.length}>
          <div className="flex flex-col gap-inset pt-group">
            <Heading level={3}>{part.name}</Heading>
            <Text as="p" variant="description">
              {part.text}
            </Text>
          </div>
        </TableCell>
      </TableRow>
      {part.props.map((prop) => (
        <TableRow key={prop.name}>
          <TableCell>
            <Code>{prop.name}</Code>
            {prop.required && <Text variant="description"> required</Text>}
          </TableCell>
          <TableCell>{prop.text}</TableCell>
          <TableCell>
            <Code>{prop.type}</Code>
          </TableCell>
          <TableCell>{prop.default === undefined ? '–' : <Code>{prop.default}</Code>}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  )
}

function ApiTable({ title, parts }: { readonly title: string; readonly parts: readonly Part[] }) {
  return (
    <Table aria-label={`Props of ${title}`}>
      <TableHead>
        <TableRow>
          {API_COLUMNS.map((column) => (
            <TableHeader key={column}>{column}</TableHeader>
          ))}
        </TableRow>
      </TableHead>
      {parts.map((part) => (
        <PartRows key={part.name} part={part} />
      ))}
    </Table>
  )
}

function SourceList({ sources }: { readonly sources: readonly Source[] }) {
  return (
    <ul className="flex flex-col gap-group">
      {sources.map(({ author, href, idea }) => (
        <li key={href}>
          <Text>
            <Link href={href} external="opens in a new tab">
              {author}
            </Link>
            {`: ${idea}`}
          </Text>
        </li>
      ))}
    </ul>
  )
}

function importOf({ name, parts }: ComponentDoc): string {
  const names = parts.map((part) => part.name)
  const line = `import { ${names.join(', ')} } from '@mattymroz/tessera/${name}'`
  return line.length <= LINE_LENGTH ? line : `import {\n${names.map((part) => `  ${part},\n`).join('')}} from '@mattymroz/tessera/${name}'`
}

// ── Page ──────────────────────────────────────────────────────────────────────

export function ComponentPage({ doc, demos }: Page) {
  const sources = sourcesOf(doc.name)
  const sections: Section[] = [
    { id: 'preview', title: 'Preview' },
    ...(doc.variants.length > 0 ? [{ id: 'variants', title: 'Variants' }] : []),
    { id: 'usage', title: 'Usage' },
    ...(doc.examples.length > 0 ? [{ id: 'examples', title: 'Examples' }] : []),
    { id: 'api', title: 'API reference' },
    ...(doc.keys.length > 0 ? [{ id: 'keyboard', title: 'Keyboard' }] : []),
    { id: 'pillars', title: 'Pillars' },
    ...(sources.length > 0 ? [{ id: 'inspiration', title: 'Inspiration' }] : []),
  ]

  return (
    <DocPage title={doc.title} summary={doc.summary} sections={sections} action={<ReviewButton name={doc.name} title={doc.title} />}>
      <section id="preview" aria-label="Preview" className="flex scroll-mt-24 flex-col gap-card">
        <Demo doc={doc} demos={demos} name="Preview" tall />
      </section>

      {doc.variants.length > 0 && (
        <DocSection id="variants" title="Variants" text="The same element drawn a few ways, with what speaks for and against each.">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {doc.variants.map((variant) => (
              <VariantCard key={variant.id} doc={doc} demos={demos} variant={variant} />
            ))}
          </div>
        </DocSection>
      )}

      <DocSection id="usage" title="Usage">
        <SourceCode title="import" code={importOf(doc)} />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-group">
            <Heading level={3}>When to use</Heading>
            <Bullets items={doc.use} />
          </div>
          <div className="flex flex-col gap-group">
            <Heading level={3}>When not to use</Heading>
            <Bullets items={doc.avoid} />
          </div>
        </div>
      </DocSection>

      {doc.examples.length > 0 && (
        <DocSection id="examples" title="Examples">
          <div className="flex flex-col gap-10">
            {doc.examples.map(({ demo, title, text }) => (
              <div key={demo} className="flex flex-col gap-group">
                <Heading level={3}>{title}</Heading>
                <Text as="p" variant="description">
                  {text}
                </Text>
                <Demo doc={doc} demos={demos} name={demo} />
              </div>
            ))}
          </div>
        </DocSection>
      )}

      <DocSection id="api" title="API reference">
        <ApiTable title={doc.title} parts={doc.parts} />
      </DocSection>

      {doc.keys.length > 0 && (
        <DocSection id="keyboard" title="Keyboard">
          <Table aria-label="Keys">
            <TableHead>
              <TableRow>
                <TableHeader>Key</TableHeader>
                <TableHeader>What it does</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {doc.keys.map(([keys, action]) => (
                <TableRow key={keys}>
                  <TableCell>
                    <Code>{keys}</Code>
                  </TableCell>
                  <TableCell>{action}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </DocSection>
      )}

      <DocSection id="pillars" title="Pillars" text="Where the look and the motion of this element come from.">
        <Bullets items={doc.pillars} />
      </DocSection>

      {sources.length > 0 && (
        <DocSection id="inspiration" title="Inspiration" text="The posts and pages with the idea. The code is our own.">
          <SourceList sources={sources} />
        </DocSection>
      )}
    </DocPage>
  )
}
