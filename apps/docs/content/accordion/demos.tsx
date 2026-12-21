'use client'

import { Accordion, AccordionItem } from '@mattymroz/tessera/accordion'
import { Badge } from '@mattymroz/tessera/badge'
import { Button } from '@mattymroz/tessera/button'
import { Checkbox } from '@mattymroz/tessera/checkbox'
import CreditCard from 'lucide-react/icons/credit-card'
import Package from 'lucide-react/icons/package'
import RotateCcw from 'lucide-react/icons/rotate-ccw'
import { useState } from 'react'

const FILTERS = [
  { name: 'Status', options: ['Paid', 'Waiting', 'Refunded'] },
  { name: 'Shipping', options: ['Standard', 'Express'] },
  { name: 'Country', options: ['Poland', 'Germany', 'France'] },
]
const EVERY = FILTERS.map(({ name }) => name)

export function Preview() {
  return (
    <div className="min-h-44 w-full max-w-96">
      <Accordion level={3} defaultValue={['returns']}>
        <AccordionItem value="shipping" title="How long does shipping take?">
          Two or three working days. You get a tracking link as soon as the parcel leaves us.
        </AccordionItem>
        <AccordionItem value="returns" title="Can I return an open box?">
          Yes, within 30 days. Put everything back in the box and use the label that came with it. The money is back on your card within a week.
        </AccordionItem>
        <AccordionItem value="warranty" title="What does the warranty cover?">
          Every fault that is not a scratch or a spill, for two years.
        </AccordionItem>
      </Accordion>
    </div>
  )
}

export function Plain() {
  return (
    <div className="min-h-32 w-full max-w-72">
      <Accordion level={4} defaultValue={['card']}>
        <AccordionItem value="card" title="Payment">
          Visa ending in 4242, charged on the first of the month.
        </AccordionItem>
        <AccordionItem value="address" title="Billing address">
          16 Mill Lane, Bristol.
        </AccordionItem>
      </Accordion>
    </div>
  )
}

export function Lines() {
  return (
    <div className="min-h-32 w-full max-w-72">
      <Accordion level={4} variant="lines" defaultValue={['card']}>
        <AccordionItem value="card" title="Payment">
          Visa ending in 4242, charged on the first of the month.
        </AccordionItem>
        <AccordionItem value="address" title="Billing address">
          16 Mill Lane, Bristol.
        </AccordionItem>
      </Accordion>
    </div>
  )
}

export function InCard() {
  return (
    <div className="min-h-32 w-full max-w-72">
      <Accordion level={4} variant="card" defaultValue={['card']}>
        <AccordionItem value="card" title="Payment">
          Visa ending in 4242, charged on the first of the month.
        </AccordionItem>
        <AccordionItem value="address" title="Billing address">
          16 Mill Lane, Bristol.
        </AccordionItem>
      </Accordion>
    </div>
  )
}

export function Filters() {
  const [open, setOpen] = useState(['Status'])
  return (
    <div className="flex w-full max-w-72 flex-col items-start gap-group">
      <div className="w-full">
        <Accordion level={4} variant="card" multiple value={open} onValueChange={setOpen}>
          {FILTERS.map(({ name, options }) => (
            <AccordionItem key={name} value={name} title={name} trail={options.length}>
              <div className="flex flex-col items-start gap-group">
                {options.map((option) => (
                  <Checkbox key={option}>{option}</Checkbox>
                ))}
              </div>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <Button variant="soft" onClick={() => setOpen(open.length === EVERY.length ? [] : EVERY)}>
        {open.length === EVERY.length ? 'Close all' : 'Open all'}
      </Button>
    </div>
  )
}

export function Order() {
  return (
    <div className="w-full max-w-96">
      <Accordion level={4} size="xl" variant="lines" defaultValue={['parcel']}>
        <AccordionItem value="parcel" icon={<Package />} title="Order 1036" trail={<Badge size="md">On the way</Badge>}>
          The parcel left Bristol this morning and should reach you on Thursday.
        </AccordionItem>
        <AccordionItem value="payment" icon={<CreditCard />} title="Payment">
          $148.00, paid with the card ending in 4242.
        </AccordionItem>
        <AccordionItem value="return" icon={<RotateCcw />} title="Return" disabled>
          Opens when the parcel arrives.
        </AccordionItem>
      </Accordion>
    </div>
  )
}
