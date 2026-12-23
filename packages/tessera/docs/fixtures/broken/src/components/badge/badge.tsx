import type { ReactNode } from 'react'

export type BadgeProps = {
  readonly children: ReactNode
  readonly tone?: 'success' | 'danger' | undefined
  readonly count?: number | undefined
}

export function Badge({ children, tone, count }: BadgeProps) {
  return (
    <span data-tone={tone ?? 'success'}>
      {children}
      <BadgeCount tone={tone} count={count} />
    </span>
  )
}

function BadgeCount({ tone, count }: Pick<BadgeProps, 'tone' | 'count'>) {
  return <i data-tone={tone ?? 'danger'}>{count}</i>
}
