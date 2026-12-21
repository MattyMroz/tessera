'use client'

import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@mattymroz/tessera/table'
import { useState } from 'react'

const INVOICES = [
  { number: '0412', customer: 'Northwind', status: 'Paid', tone: 'success', amount: '$1,240.00' },
  { number: '0413', customer: 'Blue Harbor', status: 'Due', tone: 'warning', amount: '$318.50' },
  { number: '0414', customer: 'Atelier Nord', status: 'Draft', tone: 'neutral', amount: '$2,075.00' },
] as const

const PLAN = [
  { name: 'Members', value: '8 of 10' },
  { name: 'Storage', value: '42 GB of 100 GB' },
  { name: 'Next payment', value: '14 January' },
] as const

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const

const VISITS = [
  { country: 'Poland', counts: ['820', '790', '905', '1,010', '1,180', '1,240', '980', '940', '1,320', '1,410', '1,385', '1,502'] },
  { country: 'Germany', counts: ['610', '640', '702', '688', '730', '791', '655', '640', '812', '854', '901', '933'] },
  { country: 'Japan', counts: ['240', '255', '262', '301', '318', '344', '390', '412', '405', '431', '462', '488'] },
] as const

const DEVICES = [
  { name: 'Desktop, Warsaw', used: 'Now' },
  { name: 'Phone', used: '2 hours ago' },
  { name: 'Old laptop', used: '3 months ago' },
] as const

export function Preview() {
  return (
    <Table aria-label="Invoices">
      <TableHead>
        <TableRow>
          <TableHeader>Invoice</TableHeader>
          <TableHeader>Customer</TableHeader>
          <TableHeader>Status</TableHeader>
          <TableHeader numeric>Amount</TableHeader>
        </TableRow>
      </TableHead>
      <TableBody>
        {INVOICES.map(({ number, customer, status, tone, amount }) => (
          <TableRow key={number}>
            <TableCell>{number}</TableCell>
            <TableCell>{customer}</TableCell>
            <TableCell>
              <Badge size="sm" tone={tone} dot>
                {status}
              </Badge>
            </TableCell>
            <TableCell numeric>{amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export function HeaderRow() {
  return (
    <Table aria-label="Amounts by invoice">
      <TableHead>
        <TableRow>
          <TableHeader>Invoice</TableHeader>
          <TableHeader>Customer</TableHeader>
          <TableHeader numeric>Amount</TableHeader>
        </TableRow>
      </TableHead>
      <TableBody>
        {INVOICES.map(({ number, customer, amount }) => (
          <TableRow key={number}>
            <TableCell>{number}</TableCell>
            <TableCell>{customer}</TableCell>
            <TableCell numeric>{amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export function HeaderColumn() {
  return (
    <Table aria-label="Your plan">
      <TableBody>
        {PLAN.map(({ name, value }) => (
          <TableRow key={name}>
            <TableHeader scope="row">{name}</TableHeader>
            <TableCell>{value}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export function Plain() {
  return (
    <Table aria-label="Your plan without row names">
      <TableBody>
        {PLAN.map(({ name, value }) => (
          <TableRow key={name}>
            <TableCell>{name}</TableCell>
            <TableCell>{value}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export function Wide() {
  return (
    <Table aria-label="Visits by month">
      <TableHead>
        <TableRow>
          <TableHeader>Country</TableHeader>
          {MONTHS.map((month) => (
            <TableHeader key={month} numeric>
              {month}
            </TableHeader>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {VISITS.map(({ country, counts }) => (
          <TableRow key={country}>
            <TableCell>{country}</TableCell>
            {counts.map((count, index) => (
              <TableCell key={MONTHS[index]} numeric>
                {count}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export function Actions() {
  const [out, setOut] = useState<readonly string[]>([])
  return (
    <Table aria-label="Signed-in devices">
      <TableHead>
        <TableRow>
          <TableHeader>Device</TableHeader>
          <TableHeader>Last used</TableHeader>
          <TableHeader>
            <span className="sr-only">Action</span>
          </TableHeader>
        </TableRow>
      </TableHead>
      <TableBody>
        {DEVICES.map(({ name, used }) => (
          <TableRow key={name}>
            <TableCell>{name}</TableCell>
            <TableCell>{used}</TableCell>
            <TableCell>
              <Button size="sm" variant="soft" aria-label={`Sign out: ${name}`} disabled={out.includes(name)} onClick={() => setOut([...out, name])}>
                Sign out
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
