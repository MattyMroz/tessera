import { Group } from '@mattymroz/tessera/group'
import { Icon } from '@mattymroz/tessera/icon'
import { Text } from '@mattymroz/tessera/text'
import Bell from 'lucide-react/icons/bell'
import CircleAlert from 'lucide-react/icons/circle-alert'
import CircleCheck from 'lucide-react/icons/circle-check'
import Folder from 'lucide-react/icons/folder'
import Info from 'lucide-react/icons/info'
import TriangleAlert from 'lucide-react/icons/triangle-alert'

export function Preview() {
  return (
    <Group gap="gap">
      <Icon>
        <Folder />
      </Icon>
      <Text>Chapter 12</Text>
    </Group>
  )
}

export function Sizes() {
  return (
    <Group>
      <Icon size="sm">
        <Bell />
      </Icon>
      <Icon size="md">
        <Bell />
      </Icon>
      <Icon size="lg">
        <Bell />
      </Icon>
      <Icon size="xl">
        <Bell />
      </Icon>
    </Group>
  )
}

export function Extremes() {
  return (
    <Group gap="gap">
      <Icon tone="warning" label="Careful">
        <TriangleAlert />
      </Icon>
      <Text>A sentence that is long enough to stand in a few lines beside one small icon, which keeps its size</Text>
    </Group>
  )
}

export function Tones() {
  return (
    <Group>
      <Icon quiet label="Folder">
        <Folder />
      </Icon>
      <Icon tone="success" label="Done">
        <CircleCheck />
      </Icon>
      <Icon tone="warning" label="Careful">
        <TriangleAlert />
      </Icon>
      <Icon tone="info" label="Note">
        <Info />
      </Icon>
      <Icon tone="danger" label="Error">
        <CircleAlert />
      </Icon>
    </Group>
  )
}
