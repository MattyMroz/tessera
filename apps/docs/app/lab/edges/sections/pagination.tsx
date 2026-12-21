'use client'

import { Pagination, PAGINATION_VARIANTS } from '@mattymroz/tessera/pagination'
import { useId } from 'react'
import { Edge } from '../edge'

const LABELS = { previousLabel: 'Previous page', nextLabel: 'Next page', pageLabel: (page: number) => `Page ${page}` }

function Lists() {
  const id = useId()
  return (
    <>
      {PAGINATION_VARIANTS.map((variant) => (
        <Pagination key={variant} {...LABELS} size="xs" variant={variant} aria-label={`One page, ${variant} ${id}`} count={1} />
      ))}
      {PAGINATION_VARIANTS.map((variant) => (
        <Pagination key={variant} {...LABELS} size="xl" variant={variant} aria-label={`Many pages, ${variant} ${id}`} count={128000} defaultPage={64000} />
      ))}
      <Pagination {...LABELS} aria-label={`Eight pages ${id}`} count={8} defaultPage={8} href={(page) => `#page-${page}`} />
    </>
  )
}

export function PaginationEdge() {
  return (
    <Edge data-edge-component="pagination" title="Pagination">
      <Lists />
    </Edge>
  )
}
