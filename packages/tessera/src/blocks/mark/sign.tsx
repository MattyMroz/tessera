'use client'

import Check from 'lucide-react/icons/check'
import LoaderCircle from 'lucide-react/icons/loader-circle'
import Minus from 'lucide-react/icons/minus'
import type { ReactNode } from 'react'
import { flag } from '../cell/native'
import { Pill } from '../pill/pill'

export const MARK_LOOKS = ['check', 'dash', 'dot', 'icon', 'number', 'spinner'] as const

export type MarkLook = (typeof MARK_LOOKS)[number]

type SignProps = { readonly look: MarkLook; readonly children?: ReactNode }

export function Sign({ look, children }: SignProps) {
  if (look === 'check') return <Check />
  if (look === 'dash') return <Minus />
  if (look === 'dot') return <span data-part="dot" />
  return look === 'spinner' ? <LoaderCircle /> : children
}

export function Thumb({ isOn }: { readonly isOn: boolean }) {
  return (
    <span data-part="thumb">
      <Pill look="knob" />
      <span data-part="seat" data-chosen={flag(!isOn)} />
      <span data-part="seat" data-chosen={flag(isOn)} />
    </span>
  )
}
