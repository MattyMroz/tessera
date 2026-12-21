'use client'

import { createToasts, Toaster } from '@mattymroz/tessera/toast'
import { useEffect, useState } from 'react'

const KEPT = 0

export function ToastSample({ text }: { readonly text: string }) {
  const [toasts] = useState(createToasts)

  useEffect(() => {
    toasts.add({ id: 'long', title: text, description: text, timeout: KEPT })
    return () => toasts.close()
  }, [toasts, text])

  return (
    <div className="relative h-160">
      <Toaster toasts={toasts} within="parent" align="center" enter="none" aria-label={`Toasts ${text.slice(0, 6)}`} closeLabel="Close" />
    </div>
  )
}
