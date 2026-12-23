import { Button } from '@mattymroz/tessera/button'
import { Group } from '@mattymroz/tessera/group'
import { Text } from '@mattymroz/tessera/text'

export function Preview() {
  return (
    <Group>
      <Button variant="soft">Cancel</Button>
      <Button>Save changes</Button>
    </Group>
  )
}

export function Column() {
  return (
    <Group axis="column">
      <Group axis="column" gap="inset">
        <Text kind="label">Delete page 3?</Text>
        <Text quiet>The page and its 14 bubbles go to the bin.</Text>
      </Group>
      <Group spread>
        <Button variant="ghost">Learn more</Button>
        <Group>
          <Button variant="soft">Cancel</Button>
          <Button variant="soft" tone="danger">
            Delete
          </Button>
        </Group>
      </Group>
    </Group>
  )
}

export function Grid() {
  return (
    <Group columns={3} as="section" aria-label="Pages">
      <Button variant="soft">Page 1</Button>
      <Button variant="soft">Page 2</Button>
      <Button variant="soft">Page 3</Button>
      <Button variant="soft">Page 4</Button>
    </Group>
  )
}

export function Extremes() {
  return (
    <Group wrap>
      <Button variant="soft">A group that wraps</Button>
      <Button variant="soft">keeps one distance</Button>
      <Button variant="soft">between its controls</Button>
      <Button variant="soft">and between its rows</Button>
    </Group>
  )
}
