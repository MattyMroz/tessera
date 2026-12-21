import { Badge } from '@mattymroz/tessera/badge'
import { Breadcrumb, BreadcrumbItem } from '@mattymroz/tessera/breadcrumb'
import { Card } from '@mattymroz/tessera/card'
import { Pagination } from '@mattymroz/tessera/pagination'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@mattymroz/tessera/table'
import House from 'lucide-react/icons/house'
import { useState } from 'react'

const ROWS = 4
const LAST = 24

const STATES = [
  { state: 'Published', tone: 'success' },
  { state: 'In review', tone: 'warning' },
  { state: 'Translated', tone: 'info' },
] as const

const CHAPTERS = Array.from({ length: LAST }, (_, index) => {
  const number = LAST - index
  return { number, pages: 18 + ((number * 7) % 11), ...(STATES[index % STATES.length] ?? STATES[0]) }
})

export function Chapters() {
  const [page, setPage] = useState(1)
  const start = (page - 1) * ROWS
  return (
    <Card>
      <Breadcrumb aria-label="You are here" moreLabel="Levels in between">
        <BreadcrumbItem href="#home" icon={<House />}>
          Home
        </BreadcrumbItem>
        <BreadcrumbItem href="#series">Winter</BreadcrumbItem>
        <BreadcrumbItem>Chapters</BreadcrumbItem>
      </Breadcrumb>
      <Table aria-label="Chapters">
        <TableHead>
          <TableRow>
            <TableHeader>Chapter</TableHeader>
            <TableHeader>State</TableHeader>
            <TableHeader numeric>Pages</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {CHAPTERS.slice(start, start + ROWS).map(({ number, state, tone, pages }) => (
            <TableRow key={number}>
              <TableCell>{number}</TableCell>
              <TableCell>
                <Badge size="sm" tone={tone} dot>
                  {state}
                </Badge>
              </TableCell>
              <TableCell numeric>{pages}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="flex justify-center">
        <Pagination
          aria-label="Pages of chapters"
          count={LAST / ROWS}
          page={page}
          onPageChange={setPage}
          previousLabel="Newer chapters"
          nextLabel="Older chapters"
          pageLabel={(number) => `Page ${number}`}
        />
      </div>
    </Card>
  )
}
