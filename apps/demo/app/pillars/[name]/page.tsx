import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'
import { LiveExample } from '../../../site/example/live-example'
import { findPillar, LIBRARY } from '../../../site/library/library'

type PageProps = { readonly params: Promise<{ readonly name: string }> }

export function generateStaticParams(): { readonly name: string }[] {
  return LIBRARY.pillars.map(({ name }) => ({ name }))
}

export default async function PillarPage({ params }: PageProps) {
  const { name } = await params
  const { title, summary, right, wrong } = findPillar(name)
  return (
    <Group axis="column" gap="section">
      <Group axis="column" gap="inset">
        <Heading level={1}>{title}</Heading>
        <Text quiet>{summary}</Text>
      </Group>
      <LiveExample floor="pillars" name={name} example="Preview" />
      <Group columns={2} below="wide" gap="stack">
        <Card title="Do" description={right}>
          <LiveExample floor="pillars" name={name} example="Right" />
        </Card>
        <Card title="Do not" description={wrong}>
          <LiveExample floor="pillars" name={name} example="Wrong" />
        </Card>
      </Group>
    </Group>
  )
}
