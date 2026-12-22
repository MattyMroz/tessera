import { Card } from '@mattymroz/tessera/card'
import { Heading } from '@mattymroz/tessera/heading'
import { Text } from '@mattymroz/tessera/text'
import type { Pair } from '../pairs'
import { Scope } from '../paint'

// ── Samples ───────────────────────────────────────────────────────────────────

const STORY = 'The harbour froze before the last boat was in. The lamps on the pier burned all night, so the fishermen could find the shore in the snow, and in the morning the whole town came down to count them.'

const BOLD = { '--ts-type-weight-regular': 'var(--ts-type-weight-semibold)' }

function Note({ flat }: { readonly flat?: true }) {
  return (
    <div className="w-64 max-w-full">
      <Card>
        <div className="flex flex-col gap-inset">
          {flat ? <Text as="p">Winter light</Text> : <Heading level={4}>Winter light</Heading>}
          <Text as="p">The harbour froze before the last boat was in.</Text>
        </div>
      </Card>
    </div>
  )
}

function Story({ wide }: { readonly wide?: true }) {
  return (
    <div className={wide ? 'w-full' : 'w-full max-w-[36ch]'}>
      <Text as="p" {...(wide ? {} : { variant: 'lead' })}>
        {STORY}
      </Text>
    </div>
  )
}

function Report({ loud }: { readonly loud?: true }) {
  return (
    <Scope values={loud && BOLD} className="w-64 max-w-full">
      <Card>
        <div className="flex flex-col gap-inset">
          <Heading level={4}>Weekly report</Heading>
          <Text as="p">Sent on Monday to four people. Two of them have read it.</Text>
        </div>
      </Card>
    </Scope>
  )
}

// ── Pairs ─────────────────────────────────────────────────────────────────────

export const TYPE_PAIRS: readonly Pair[] = [
  {
    why: 'A title is larger and bolder than its text, so you find it without reading. In the size of the text it is just another line.',
    good: <Note />,
    bad: <Note flat />,
  },
  {
    why: 'Long text needs short lines with air between them. In a wide and dense block the eye loses the next line.',
    good: <Story />,
    bad: <Story wide />,
  },
  {
    why: 'Bold works because the rest is not bold.',
    good: <Report />,
    bad: <Report loud />,
  },
]
