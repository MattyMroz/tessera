import { Link } from '@mattymroz/tessera/link'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@mattymroz/tessera/table'
import { Text } from '@mattymroz/tessera/text'
import type { Metadata } from 'next'
import { PAGES } from '../../../../content'
import { SOURCE_GROUPS, type Source } from '../../../../content/inspiration'
import { PageLink } from '../../../../site/page-link'
import { DocPage, DocSection } from '../../../../site/page-parts'

export const metadata: Metadata = { title: 'Inspiration' }

const TITLES = new Map(PAGES.map(({ doc }) => [doc.name, doc.title]))
const SECTIONS = SOURCE_GROUPS.map(({ id, title }) => ({ id, title }))

function Uses({ elements }: { readonly elements: Source['elements'] }) {
  const shown = elements.filter((name) => TITLES.has(name))
  if (shown.length === 0) return <Text variant="description">Not used yet</Text>
  return (
    <span className="flex flex-wrap gap-x-group">
      {shown.map((name) => (
        <PageLink key={name} href={`/components/${name}`} variant="quiet">
          {TITLES.get(name)}
        </PageLink>
      ))}
    </span>
  )
}

export default function InspirationPage() {
  return (
    <DocPage title="Inspiration" summary="The posts and pages behind the elements. An idea and its measures come from there, the code does not." sections={SECTIONS}>
      {SOURCE_GROUPS.map(({ id, title, sources }) => (
        <DocSection key={id} id={id} title={title}>
          <Table aria-label={title}>
            <TableHead>
              <TableRow>
                <TableHeader>From</TableHeader>
                <TableHeader>The idea</TableHeader>
                <TableHeader>Where it is</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {sources.map(({ author, href, idea, elements }) => (
                <TableRow key={href}>
                  <TableCell>
                    <span className="whitespace-nowrap">
                      <Link href={href} external="opens in a new tab">
                        {author}
                      </Link>
                    </span>
                  </TableCell>
                  <TableCell>{idea}</TableCell>
                  <TableCell>
                    <Uses elements={elements} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </DocSection>
      ))}
    </DocPage>
  )
}
