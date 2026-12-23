import { Badge } from '@mattymroz/tessera/badge'
import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Text } from '@mattymroz/tessera/text'
import CircleCheck from 'lucide-react/icons/circle-check'
import Lock from 'lucide-react/icons/lock'
import TriangleAlert from 'lucide-react/icons/triangle-alert'

export function Preview() {
  return (
    <Group>
      <Badge>Draft</Badge>
      <Badge tone="success">Published</Badge>
      <Badge tone="warning">On hold</Badge>
      <Badge tone="info">In review</Badge>
      <Badge tone="danger">Failed</Badge>
    </Group>
  )
}

export function InRow() {
  return <Badge tone="success">Published</Badge>
}

export function Icons() {
  return (
    <Group>
      <Badge icon={<Lock />}>Private</Badge>
      <Badge tone="success" icon={<CircleCheck />}>
        Checked
      </Badge>
      <Badge tone="warning" icon={<TriangleAlert />}>
        Two empty bubbles
      </Badge>
    </Group>
  )
}

export function InText() {
  return (
    <Card title="Night train" action={<Badge tone="info">New</Badge>}>
      <Text>
        Chapter 12 is a <Badge>Draft</Badge> until somebody reads it.
      </Text>
      <Text kind="caption" quiet>
        Changed today, <Badge>v4</Badge> of the page.
      </Text>
    </Card>
  )
}

export function Extremes() {
  return (
    <Group>
      <Badge>7</Badge>
      <Badge tone="danger">https://tessera.example/chapters/12/pages/3/bubbles/14/history/2026-12-23/a-name-that-never-ends</Badge>
    </Group>
  )
}
