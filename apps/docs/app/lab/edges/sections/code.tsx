import { Button } from '@mattymroz/tessera/button'
import { Code, CodeBlock } from '@mattymroz/tessera/code'
import { Text } from '@mattymroz/tessera/text'
import Copy from 'lucide-react/icons/copy'
import { Edge, LONG } from '../edge'

const PATH = 'C:\\Users\\Anna\\Videos\\volume-12\\chapter-0012\\page-0003.webp'
const COMMAND = `export --volume 12 --note "${LONG}"
export --page ${PATH}`

export function CodeEdge() {
  return (
    <Edge data-edge-component="code" title="Code">
      <Code>A</Code>
      <Text as="p">
        The page is saved as <Code>{PATH}</Code> on this computer.
      </Text>
      <div className="w-full">
        <CodeBlock title={PATH} action={<Button size="md" aria-label="Copy" icon={<Copy />} />}>
          {COMMAND}
        </CodeBlock>
      </div>
      <div className="w-full">
        <CodeBlock>A</CodeBlock>
      </div>
      <div className="w-full">
        <CodeBlock title="empty.txt">{''}</CodeBlock>
      </div>
    </Edge>
  )
}
