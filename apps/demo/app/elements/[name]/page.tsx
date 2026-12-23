import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'
import { LiveExample } from '../../../site/example/live-example'
import { findElement, LIBRARY } from '../../../site/library/library'

type PageProps = { readonly params: Promise<{ readonly name: string }> }

export function generateStaticParams(): { readonly name: string }[] {
  return LIBRARY.elements.map(({ name }) => ({ name }))
}

export default async function ElementPage({ params }: PageProps) {
  const { name } = await params
  const { title, summary, examples } = findElement(name)
  return (
    <Group axis="column" gap="section">
      <Group axis="column" gap="inset">
        <Heading level={1}>{title}</Heading>
        <Text quiet>{summary}</Text>
      </Group>
      <LiveExample floor="components" name={name} example="Preview" />
      {examples.map((example) => (
        <Card key={example.demo} title={example.title} description={example.text}>
          <LiveExample floor="components" name={name} example={example.demo} />
        </Card>
      ))}
    </Group>
  )
}
