import { CodeBlock } from '@mattymroz/tessera/code'
import { CopyButton } from './copy-button'
import { tokensOf } from './source'

export function SourceCode({ code, title = 'example.tsx' }: { readonly code: string; readonly title?: string }) {
  return (
    <CodeBlock title={title} action={<CopyButton text={code} />}>
      <code>
        {tokensOf(code, title).map(({ kind, text }, index) =>
          kind === 'plain' ? (
            text
          ) : (
            <span key={index} data-slot="token" data-token={kind}>
              {text}
            </span>
          ),
        )}
      </code>
    </CodeBlock>
  )
}
