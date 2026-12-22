'use client'

import { Button } from '@mattymroz/tessera/button'
import Check from 'lucide-react/icons/check'
import Copy from 'lucide-react/icons/copy'
import X from 'lucide-react/icons/x'
import { useEffect, useState } from 'react'

const SHOWN_FOR = 1600

const RESULTS = {
  copied: { icon: <Check />, text: 'copied' },
  failed: { icon: <X />, text: 'could not be copied' },
} as const

export function CopyName({ name }: { readonly name: string }) {
  const [result, setResult] = useState<keyof typeof RESULTS>()

  useEffect(() => {
    if (result === undefined) return
    const timer = window.setTimeout(() => setResult(undefined), SHOWN_FOR)
    return () => window.clearTimeout(timer)
  }, [result])

  const copy = () =>
    navigator.clipboard.writeText(name).then(
      () => setResult('copied'),
      () => setResult('failed'),
    )

  return (
    <>
      <Button size="sm" variant="soft" hug aria-label={`Copy ${name}`} iconEnd={result === undefined ? <Copy /> : RESULTS[result].icon} onClick={() => void copy()}>
        <span data-recipe="text" data-variant="kbd">
          {name}
        </span>
      </Button>
      <span role="status" className="sr-only">
        {result === undefined ? '' : `${name} ${RESULTS[result].text}`}
      </span>
    </>
  )
}
