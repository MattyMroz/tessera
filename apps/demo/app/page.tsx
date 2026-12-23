import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Heading } from '@mattymroz/tessera/heading'
import { Link } from '@mattymroz/tessera/link'
import { Text } from '@mattymroz/tessera/text'
import { LiveExample } from '../site/example/live-example'
import { LIBRARY } from '../site/library/library'

export default function StartPage() {
  const groups = [...new Set(LIBRARY.elements.map(({ group }) => group))]
  return (
    <Group axis="column" gap="section">
      <Group axis="column" gap="inset">
        <Heading level={1}>Every element that is built</Heading>
        <Text quiet>{`${LIBRARY.elements.length} elements on ${LIBRARY.pillars.length} pillars. Everything on this page works.`}</Text>
      </Group>
      {groups.map((group) => (
        <Group key={group} axis="column">
          <Heading level={2}>{group}</Heading>
          <Group columns={2} below="wide" gap="stack">
            {LIBRARY.elements
              .filter((element) => element.group === group)
              .map(({ name, title, summary }) => (
                <Card key={name} title={<Link href={`/elements/${name}`}>{title}</Link>} description={summary}>
                  <LiveExample floor="components" name={name} example="Preview" />
                </Card>
              ))}
          </Group>
        </Group>
      ))}
    </Group>
  )
}
