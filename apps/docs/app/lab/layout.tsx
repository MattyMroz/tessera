import type { ReactNode } from 'react'
import { LAB_ELEMENTS, STATUS_MARKS } from './elements'
import { Panel } from './panel'

export default function LabLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-card p-card md:flex-row md:items-start">
      <nav aria-label="Elements" className="flex flex-row flex-wrap gap-inset md:sticky md:top-card md:z-10 md:w-36 md:flex-none md:flex-col">
        {LAB_ELEMENTS.map(({ id, name, status }) => (
          <div key={id} className="flex items-baseline gap-inset">
            <span role="img" aria-label={STATUS_MARKS[status].label} title={STATUS_MARKS[status].label} className="w-3 flex-none text-center">
              {STATUS_MARKS[status].mark}
            </span>
            <a href={`/lab#${id}`}>{name}</a>
          </div>
        ))}
      </nav>
      <main id="lab-main" className="flex min-w-0 flex-col gap-card md:flex-1">
        {children}
      </main>
      <Panel />
    </div>
  )
}
