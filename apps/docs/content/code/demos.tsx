'use client'

import { Button } from '@mattymroz/tessera/button'
import { Code, CodeBlock } from '@mattymroz/tessera/code'
import { Text } from '@mattymroz/tessera/text'
import Check from 'lucide-react/icons/check'
import Copy from 'lucide-react/icons/copy'
import X from 'lucide-react/icons/x'
import { useState } from 'react'

const JSON_PARTS = /("[^"]*":|"[^"]*"|\d+|[{}[\],])/
const kindOf = (part: string) =>
  part.endsWith(':') ? 'name' : part.startsWith('"') ? 'string' : Number(part) ? 'number' : 'sign'

const REPORT = `{
  "name": "weekly-report",
  "every": "monday",
  "copies": 2,
  "to": ["anna@example.com"]
}`

const COLORED_REPORT = REPORT.split(JSON_PARTS).map((part, index) => (
  <span key={index} data-slot="token" data-token={kindOf(part)}>
    {part}
  </span>
))

const PARTS = [
  ['comment', '// Two copies every Monday\n'],
  ['word', 'export const'],
  ['plain', ' weekly '],
  ['sign', '= <'],
  ['name', 'Report'],
  ['plain', ' every'],
  ['sign', '='],
  ['string', '"monday"'],
  ['plain', ' copies'],
  ['sign', '={'],
  ['number', '2'],
  ['sign', '} />'],
] as const

const COMMAND = 'bun add @mattymroz/tessera'

const REQUEST = `curl https://api.example.com/v1/reports \\
  -H "Authorization: Bearer $TOKEN" \\
  -d '{"name":"weekly-report","every":"monday","to":["anna@example.com","ben@example.com"]}'`

const ICONS = { Copy: <Copy />, Copied: <Check />, Failed: <X /> } as const

const SHOWN_FOR = 1600

export function Preview() {
  return (
    <div className="flex w-full max-w-88 flex-col gap-card">
      <CodeBlock title="report.json">{COLORED_REPORT}</CodeBlock>
      <Text as="p">
        Change <Code>every</Code> to send it on another day.
      </Text>
    </div>
  )
}

export function WithHeader() {
  return (
    <div className="w-full max-w-80">
      <CodeBlock title="report.json">{COLORED_REPORT}</CodeBlock>
    </div>
  )
}

export function Alone() {
  return (
    <div className="w-full max-w-80">
      <CodeBlock>{COLORED_REPORT}</CodeBlock>
    </div>
  )
}

export function Inline() {
  return (
    <Text as="p">
      Set <Code>every</Code> to <Code>monday</Code> to send it once a week.
    </Text>
  )
}

export function Colors() {
  return (
    <div className="w-full max-w-md">
      <CodeBlock title="weekly.tsx">
        {PARTS.map(([kind, text], index) => (
          <span key={index} data-slot="token" data-token={kind}>
            {text}
          </span>
        ))}
      </CodeBlock>
    </div>
  )
}

export function Command() {
  const [state, setState] = useState<keyof typeof ICONS>('Copy')
  const show = (next: keyof typeof ICONS) => {
    setState(next)
    window.setTimeout(() => setState('Copy'), SHOWN_FOR)
  }
  const copy = () => navigator.clipboard.writeText(COMMAND).then(() => show('Copied'), () => show('Failed'))
  return (
    <div className="w-full max-w-88">
      <CodeBlock title="Terminal" action={<Button size="md" aria-label={state} icon={ICONS[state]} onClick={copy} />}>
        {COMMAND}
      </CodeBlock>
    </div>
  )
}

export function LongLine() {
  return (
    <div className="w-full max-w-md">
      <CodeBlock title="Terminal">{REQUEST}</CodeBlock>
    </div>
  )
}
