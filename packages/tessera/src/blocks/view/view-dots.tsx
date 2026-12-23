'use client'

import { Pill } from '../pill/pill'

type DotsProps = { readonly names: readonly string[]; readonly at: number; readonly onPick: (dot: number) => void }

export function ViewDots({ names, at, onPick }: DotsProps) {
  return (
    <span data-part="stops">
      <Pill look="full" />
      {names.map((name, dot) => (
        <button key={dot} type="button" tabIndex={-1} aria-label={name} aria-current={dot === at} onClick={() => onPick(dot)} data-part="stop" />
      ))}
    </span>
  )
}
