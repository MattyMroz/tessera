'use client'

import { ActionButton } from '@mattymroz/tessera/action-button'
import Copy from 'lucide-react/icons/copy'

const WORDS = { workingLabel: 'Copying', doneLabel: 'Copied', failedLabel: 'Not copied' } as const

export function CopyButton({ text, label }: { readonly text: string; readonly label?: string }) {
  const copy = () => navigator.clipboard.writeText(text)
  if (label === undefined) return <ActionButton size="md" aria-label="Copy the code" icon={<Copy />} {...WORDS} onAction={copy} />
  return (
    <ActionButton size="md" icon={<Copy />} {...WORDS} onAction={copy}>
      {label}
    </ActionButton>
  )
}
