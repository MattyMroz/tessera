'use client'

import { createToasts, Toaster, type ToastOptions } from '@mattymroz/tessera/toast'
import { useEffect, useState } from 'react'
import { Edge, LONG } from '../edge'

const KEPT = 0
const SHORT: readonly ToastOptions[] = [{ id: 'short', title: 'A', timeout: KEPT }]
const TALL: readonly ToastOptions[] = [{ id: 'tall', tone: 'danger', title: LONG, description: LONG, action: { label: 'Try again', onClick: () => undefined }, timeout: KEPT }]
const PILE: readonly ToastOptions[] = [
  { id: 'first', tone: 'success', title: 'Saved', timeout: KEPT },
  { id: 'second', busy: true, title: LONG, timeout: KEPT },
  { id: 'third', tone: 'warning', title: LONG, description: LONG, timeout: KEPT },
  { id: 'fourth', title: 'Link copied', timeout: KEPT },
]

type StageProps = { readonly label: string; readonly shown: readonly ToastOptions[]; readonly tinted?: boolean }

function Stage({ label, shown, tinted }: StageProps) {
  const [toasts] = useState(createToasts)

  useEffect(() => {
    shown.forEach((toast) => toasts.add(toast))
    return () => toasts.close()
  }, [toasts, shown])

  return (
    <div className="relative h-56 w-full">
      <Toaster toasts={toasts} tinted={tinted ?? false} within="parent" align="center" enter="none" aria-label={label} closeLabel="Close" />
    </div>
  )
}

export function ToastEdge() {
  return (
    <Edge data-edge-component="toast" title="Toast">
      <Stage label="One character" shown={SHORT} />
      <Stage label="Long texts and an action" shown={TALL} />
      <Stage label="A pile of four" shown={PILE} />
      <Stage label="In color" shown={TALL} tinted />
    </Edge>
  )
}
