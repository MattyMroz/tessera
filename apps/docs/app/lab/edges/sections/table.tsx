'use client'

import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Code } from '@mattymroz/tessera/code'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@mattymroz/tessera/table'
import X from 'lucide-react/icons/x'
import { useId } from 'react'
import { Edge, LONG } from '../edge'

const ADDRESS = 'https://example.com/volumes/12/chapters/0012/pages/0003/bubbles?language=pl-PL'

function Chapters() {
  const id = useId()
  return (
    <Table aria-label={`Chapters ${id}`}>
      <TableHead>
        <TableRow>
          <TableHeader>Chapter</TableHeader>
          <TableHeader>Status</TableHeader>
          <TableHeader numeric>Pages in the exported volume</TableHeader>
          <TableHeader>Address</TableHeader>
          <TableHeader>Remove</TableHeader>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>{LONG}</TableCell>
          <TableCell>
            <Badge size="sm" dot>
              Translated
            </Badge>
          </TableCell>
          <TableCell numeric>1,024,512</TableCell>
          <TableCell>
            <Code>{ADDRESS}</Code>
          </TableCell>
          <TableCell>
            <Button size="sm" variant="ghost" aria-label={`Remove the first chapter ${id}`} icon={<X />} />
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell>A</TableCell>
          <TableCell />
          <TableCell numeric>0</TableCell>
          <TableCell />
          <TableCell />
        </TableRow>
      </TableBody>
    </Table>
  )
}

function Empty() {
  return (
    <Table aria-label={`No chapters ${useId()}`}>
      <TableHead>
        <TableRow>
          <TableHeader>Chapter</TableHeader>
          <TableHeader numeric>Pages</TableHeader>
        </TableRow>
      </TableHead>
      <TableBody />
    </Table>
  )
}

function OneCell() {
  return (
    <Table aria-label={`One cell ${useId()}`}>
      <TableBody>
        <TableRow>
          <TableCell>A</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}

export function TableEdge() {
  return (
    <Edge data-edge-component="table" title="Table">
      <div className="w-full">
        <Chapters />
      </div>
      <div className="w-full">
        <Empty />
      </div>
      <div className="w-full">
        <OneCell />
      </div>
    </Edge>
  )
}
