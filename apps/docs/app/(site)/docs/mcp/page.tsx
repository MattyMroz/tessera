import type { Metadata } from 'next'
import { Bullets, DocPage, DocSection } from '../../../../site/page-parts'
import { SourceCode } from '../../../../site/source-code'

export const metadata: Metadata = { title: 'AI and MCP' }

const SECTIONS = [
  { id: 'today', title: 'Works today' },
  { id: 'planned', title: 'Planned' },
]

export default function McpPage() {
  return (
    <DocPage title="AI and MCP" summary="What an AI assistant can read about Tessera." sections={SECTIONS}>
      <DocSection id="today" title="Works today">
        <Bullets items={['A list of every element with its props at /llms.txt.', 'A Markdown file for each element inside the package.']} />
        <SourceCode title="terminal" code={`cat node_modules/@mattymroz/tessera/docs/slider.md`} />
      </DocSection>
      <DocSection id="planned" title="Planned">
        <Bullets items={['An MCP server that searches the elements and returns the code of an example. It is not built yet.']} />
      </DocSection>
    </DocPage>
  )
}
