import type { ReactNode } from 'react'
import { SIDEBAR } from '../../content'
import { Header } from '../../site/header'
import { Sidebar } from '../../site/sidebar'

export default function SiteLayout({ children }: { readonly children: ReactNode }) {
  return (
    <>
      <Header groups={SIDEBAR} />
      <div className="mx-auto flex max-w-380 gap-14 px-6 pt-10">
        <aside aria-label="Pages" className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] w-60 flex-none self-start overflow-y-auto md:block">
          <Sidebar groups={SIDEBAR} />
        </aside>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </>
  )
}
