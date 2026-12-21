import { Badge } from '@mattymroz/tessera/badge'
import { Code } from '@mattymroz/tessera/code'
import { Heading } from '@mattymroz/tessera/heading'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@mattymroz/tessera/table'
import { Tab, TabPanel, Tabs, TabsList } from '@mattymroz/tessera/tabs'
import { Text } from '@mattymroz/tessera/text'
import type { ReactNode } from 'react'
import type { ComponentDoc, Demos, Page, Part, Variant } from './doc'
import type { Section } from './on-this-page'
import { Bullets, DocPage, DocSection } from './page-parts'
import { FavouriteButton, ReviewButton } from './review'
import { demoSource } from './source'
import { SourceCode } from './source-code'

// ── Constants ─────────────────────────────────────────────────────────────────

const LINE_LENGTH = 80

// ── Stages ────────────────────────────────────────────────────────────────────

function Stage({ tall, children }: { readonly tall?: boolean; readonly children: ReactNode }) {
  return (
    <div data-recipe="surface" data-level="sunken" data-variant="stage" className={tall ? 'min-h-80' : 'min-h-40'}>
      <div className="flex w-full max-w-160 flex-wrap items-center justify-center gap-card *:min-w-0">{children}</div>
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

function PartTable({ part }: { readonly part: Part }) {
  return (
    <div className="flex flex-col gap-group">
      <Heading level={3}>{part.name}</Heading>
      <Text as="p" variant="description">
        {part.text}
      </Text>
      <Table aria-label={`Props of ${part.name}`}>
        <TableHead>
          <TableRow>
            <TableHeader>Prop</TableHeader>
            <TableHeader>Type</TableHeader>
            <TableHeader>Default</TableHeader>
            <TableHeader>Description</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {part.props.map((prop) => (
            <TableRow key={prop.name}>
              <TableCell>
                <Code>{prop.name}</Code>
                {prop.required && <Text variant="description"> required</Text>}
              </TableCell>
              <TableCell>
                <Code>{prop.type}</Code>
              </TableCell>
              <TableCell>{prop.default === undefined ? '–' : <Code>{prop.default}</Code>}</TableCell>
              <TableCell>{prop.text}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function importOf({ name, parts }: ComponentDoc): string {
  const names = parts.map((part) => part.name)
  const line = `import { ${names.join(', ')} } from '@mattymroz/tessera/${name}'`
  return line.length <= LINE_LENGTH ? line : `import {\n${names.map((part) => `  ${part},\n`).join('')}} from '@mattymroz/tessera/${name}'`
}

// ── Page ──────────────────────────────────────────────────────────────────────

export function ComponentPage({ doc, demos }: Page) {
  const sections: Section[] = [
    { id: 'preview', title: 'Preview' },
    ...(doc.variants.length > 0 ? [{ id: 'variants', title: 'Variants' }] : []),
    { id: 'usage', title: 'Usage' },
    ...(doc.examples.length > 0 ? [{ id: 'examples', title: 'Examples' }] : []),
    { id: 'api', title: 'API reference' },
    ...(doc.keys.length > 0 ? [{ id: 'keyboard', title: 'Keyboard' }] : []),
    { id: 'pillars', title: 'Pillars' },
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
          {doc.examples.map(({ demo, title, text }) => (
            <div key={demo} className="flex flex-col gap-group">
              <Heading level={3}>{title}</Heading>
              <Text as="p" variant="description">
                {text}
              </Text>
              <Demo doc={doc} demos={demos} name={demo} />
            </div>
          ))}
        </DocSection>
      )}

      <DocSection id="api" title="API reference">
        {doc.parts.map((part) => (
          <PartTable key={part.name} part={part} />
        ))}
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
    </DocPage>
  )
}
