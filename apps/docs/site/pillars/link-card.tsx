'use client'

import { Card, CardHeader } from '@mattymroz/tessera/card'
import { useRouter } from 'next/navigation'
import type { MouseEvent, ReactNode } from 'react'

type LinkCardProps = { readonly href?: string | undefined; readonly title: string; readonly text: string; readonly children: ReactNode }

export function LinkCard({ href, title, text, children }: LinkCardProps) {
  const router = useRouter()
  const body = (
    <>
      <CardHeader level={2} title={title} description={text} />
      <div aria-hidden="true" data-recipe="surface" data-level="sunken" data-surface="" data-inset="inset" className="mt-auto flex h-36 items-center justify-center overflow-hidden">
        {children}
      </div>
    </>
  )
  if (href === undefined) return <Card>{body}</Card>

  const open = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    router.push(href)
  }
  return (
    <Card href={href} onClick={open}>
      {body}
    </Card>
  )
}
