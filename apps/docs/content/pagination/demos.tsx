'use client'

import { Pagination } from '@mattymroz/tessera/pagination'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@mattymroz/tessera/table'
import { useState } from 'react'

const pageLabel = (page: number) => `Page ${page}`
const LABELS = { previousLabel: 'Previous page', nextLabel: 'Next page', pageLabel }
const ORDERS = Array.from({ length: 36 }, (_, index) => ({ id: 1036 - index, total: 24 + ((index * 37) % 180) }))
const ROWS = 4

export function Preview() {
  return <Pagination aria-label="Results" count={24} defaultPage={5} {...LABELS} />
}

export function Track() {
  return <Pagination aria-label="Results in a track" count={24} defaultPage={5} {...LABELS} />
}

export function Bare() {
  return <Pagination variant="bare" aria-label="Results without a track" count={24} defaultPage={5} {...LABELS} />
}

export function Compact() {
  return <Pagination variant="compact" aria-label="Results as a count" count={24} defaultPage={5} {...LABELS} />
}

export function Orders() {
  const [page, setPage] = useState(1)
  const start = (page - 1) * ROWS
  return (
    <div className="flex w-full max-w-80 flex-col gap-card">
      <Table aria-label="Orders">
        <TableHead>
          <TableRow>
            <TableHeader>Order</TableHeader>
            <TableHeader>Total</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {ORDERS.slice(start, start + ROWS).map(({ id, total }) => (
            <TableRow key={id}>
              <TableCell>{`#${id}`}</TableCell>
              <TableCell>{`$${total}.00`}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="flex justify-center">
        <Pagination aria-label="Pages of orders" count={ORDERS.length / ROWS} page={page} onPageChange={setPage} {...LABELS} />
      </div>
    </div>
  )
}

export function Links() {
  return <Pagination aria-label="Articles" count={128} defaultPage={64} href={(page) => `#page-${page}`} {...LABELS} />
}
