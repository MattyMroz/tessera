import type { ReactNode } from 'react'

export function Bench({ drawing, children }: { readonly drawing: ReactNode; readonly children: ReactNode }) {
  return (
    <div className="@container">
      <div className="grid grid-cols-1 gap-card @2xl:grid-cols-5 @2xl:gap-8">
        <div className="min-w-0 @2xl:col-span-3">{drawing}</div>
        <div className="flex min-w-0 flex-col gap-card @2xl:col-span-2">{children}</div>
      </div>
    </div>
  )
}
