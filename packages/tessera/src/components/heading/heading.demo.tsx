import { Group } from '@mattymroz/tessera/group'
import { Heading } from '@mattymroz/tessera/heading'

export function Preview() {
  return (
    <Group axis="column">
      <Heading level={1}>Library</Heading>
      <Heading level={2}>Reading now</Heading>
      <Heading level={3}>Vinland Saga</Heading>
    </Group>
  )
}

export function Kinds() {
  return (
    <Group axis="column">
      <Heading level={1} kind="hero">
        One style, every screen
      </Heading>
      <Heading level={2} kind="title">
        A second level in the size of a card title
      </Heading>
    </Group>
  )
}

export function Extremes() {
  return (
    <Group axis="column">
      <Heading level={2}>A heading long enough to take more than one line keeps its lines close and even at every width</Heading>
      <Heading level={3}>Averyveryverylongwordwithoutasinglespaceinsideitthathastobreaksomewhere</Heading>
    </Group>
  )
}
