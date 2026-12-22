import { Heading } from '@mattymroz/tessera/heading'
import { Separator } from '@mattymroz/tessera/separator'
import { Text } from '@mattymroz/tessera/text'
import type { CodeNumber } from './code-numbers'

export function NumbersTable({ numbers }: { readonly numbers: readonly CodeNumber[] }) {
  return (
    <ul className="flex flex-col gap-card-small">
      {numbers.map(({ title, value, text, file }) => (
        <li key={title} className="flex flex-col gap-card-small">
          <Separator />
          <div className="grid grid-cols-1 gap-x-card gap-y-inset sm:grid-cols-[8rem_9rem_minmax(0,1fr)]">
            <Heading level={3}>{title}</Heading>
            <span data-recipe="code">{value}</span>
            <span className="flex min-w-0 flex-col gap-inset">
              <Text as="p" variant="description">
                {text}
              </Text>
              <span data-recipe="code">{file}</span>
            </span>
          </div>
        </li>
      ))}
    </ul>
  )
}
