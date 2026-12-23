'use client'

import { Code } from '@mattymroz/tessera/code'
import { Group } from '@mattymroz/tessera/group'

const COPYING = { copyLabel: 'Copy', copiedLabel: 'Copied' } as const

const REPORT = `{
  "name": "weekly-report",
  "every": "monday",
  "copies": 2,
  "to": ["anna@example.com"]
}`

const COMPONENT = `import { Button } from '@mattymroz/tessera/button'

// The button waits until the file is saved
export function SaveButton({ busy, onSave }: SaveButtonProps) {
  const [count, setCount] = useState(0)
  return (
    <Button busy={busy} onClick={() => onSave(count + 1)}>
      Save for later
    </Button>
  )
}`

const REQUEST = `curl https://api.example.com/v1/reports \\
  -H "Authorization: Bearer $TOKEN" \\
  -d '{"name":"weekly-report","every":"monday","to":["anna@example.com","ben@example.com"]}'`

const LOG = `10:42:01  Opened chapter 12
10:42:03  Found 14 bubbles on 3 pages
10:42:09  Saved`

export function Preview() {
  return (
    <Code language="json" title="report.json" {...COPYING}>
      {REPORT}
    </Code>
  )
}

export function Component() {
  return (
    <Code language="typescript" title="save-button.tsx" {...COPYING}>
      {COMPONENT}
    </Code>
  )
}

export function LongLine() {
  return (
    <Code language="shell" title="Terminal" {...COPYING}>
      {REQUEST}
    </Code>
  )
}

export function WithoutTitle() {
  return (
    <Group axis="column">
      <Code language="shell" {...COPYING}>
        bun add @mattymroz/tessera
      </Code>
      <Code>{LOG}</Code>
    </Group>
  )
}

export function Extremes() {
  return (
    <Group axis="column">
      <Code language="json" title="a-very-long-name-of-a-file-that-nobody-has-shortened-because-it-came-from-another-program.json" {...COPYING}>
        {'{}'}
      </Code>
      <Code title="empty.txt" {...COPYING}>
        {''}
      </Code>
    </Group>
  )
}
