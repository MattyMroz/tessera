import { Group } from '@mattymroz/tessera/group'
import { Text } from '@mattymroz/tessera/text'

const LONG =
  'Chapter 12 opens on a quiet street. The letters on the shop sign are drawn by hand, so they are translated last, after every bubble on the page has found its size and its place.'

export function Preview() {
  return (
    <Group axis="column" gap="inset">
      <Text kind="label">Chapter 12</Text>
      <Text quiet>Translated yesterday, waiting for one more look.</Text>
    </Group>
  )
}

export function Roles() {
  return (
    <Group axis="column" gap="gap">
      <Text kind="lead">Everything in one place, ready when you are.</Text>
      <Text>The page and its 14 bubbles go to the bin.</Text>
      <Text kind="caption" quiet>
        You can bring them back for 30 days.
      </Text>
      <Text kind="code">bun add @mattymroz/tessera</Text>
      <Text tone="danger">The page is only 1200 px wide.</Text>
    </Group>
  )
}

export function Shortened() {
  return <Text lines={2}>{LONG}</Text>
}

export function Extremes() {
  return (
    <Group axis="column" gap="gap">
      <Text>{LONG.replaceAll(' ', '')}</Text>
      <Text lines={1}>{LONG}</Text>
      <Text>
        The bin is empty
        <Text as="span" spoken>
          , 0 pages
        </Text>
      </Text>
    </Group>
  )
}
