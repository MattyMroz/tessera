import { ScrollArea } from '@mattymroz/tessera/scroll-area'
import type { ReactNode } from 'react'
import { SIDEBAR } from '../../content'
import { Header } from '../../site/header'
import { Sidebar } from '../../site/sidebar'

export default function SiteLayout({ children }: { readonly children: ReactNode }) {
  return (
    <>
      <Header groups={SIDEBAR} />
      <div className="mx-auto flex max-w-380 gap-14 px-6 pt-10">
        <div className="sticky top-23 -mx-3 -mt-1 hidden max-h-[calc(100dvh-7rem)] w-66 flex-none self-start md:flex">
          <ScrollArea aria-label="Pages">
            <div className="px-3 py-1">
              <Sidebar groups={SIDEBAR} />
            </div>
          </ScrollArea>
        </div>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </>
  )
}
