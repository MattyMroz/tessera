'use client'

import { Button } from '@mattymroz/tessera/button'
import Check from 'lucide-react/icons/check'
import Copy from 'lucide-react/icons/copy'
import { useState } from 'react'

const SHOWN_FOR = 1600

export function CopyButton({ text, label }: { readonly text: string; readonly label?: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const copy = async () => {
    const next = await navigator.clipboard.writeText(text).then(
      () => 'copied' as const,
      () => 'failed' as const,
    )
    setState(next)
    window.setTimeout(() => setState('idle'), SHOWN_FOR)
  }
  const shown = state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed' : (label ?? 'Copy')
  return (
    <Button size="md" icon={state === 'copied' ? <Check /> : <Copy />} onClick={() => void copy()}>
      {shown}
    </Button>
  )
}
