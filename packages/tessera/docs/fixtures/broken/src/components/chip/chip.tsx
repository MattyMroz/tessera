import type { ReactNode } from 'react'

export type ChipProps = { readonly children: ReactNode }

export function Chip({ children }: ChipProps) {
  return <span>{children}</span>
}
