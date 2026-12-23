import { Group } from '@mattymroz/tessera/group'
import { Link } from '@mattymroz/tessera/link'
import { Text } from '@mattymroz/tessera/text'

export function Preview() {
  return (
    <Text>
      Read the <Link href="#terms">terms of use</Link> before you publish a chapter.
    </Text>
  )
}

export function InText() {
  return (
    <Group axis="column" gap="gap">
      <Text kind="lead">
        Everything is explained in <Link href="#guide">the guide</Link>.
      </Text>
      <Text kind="caption" quiet>
        Written by <Link href="#author">the translators</Link>, corrected by{' '}
        <Link href="#editor" quiet>
          the editors
        </Link>
        .
      </Text>
    </Group>
  )
}

export function Extremes() {
  return (
    <Text>
      A very long address breaks where it has to: <Link href="#long">https://tessera.example/chapters/12/pages/3/bubbles/14/history/2026-12-23</Link>
    </Text>
  )
}
