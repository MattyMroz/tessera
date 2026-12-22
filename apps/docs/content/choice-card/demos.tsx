'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card, CardActions } from '@mattymroz/tessera/card'
import { ChoiceCard, ChoiceCardGroup } from '@mattymroz/tessera/choice-card'
import { Field, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { Text } from '@mattymroz/tessera/text'
import { useState } from 'react'

const SCROLL =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 90'%3E%3Cpath fill='%23a6a6af' d='M0 0h160v90H0z'/%3E%3Cpath fill='%23f6f6f8' d='M58 0h44v24H58zm0 28h44v34H58zm0 38h44v24H58z'/%3E%3C/svg%3E"
const SPREAD =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 90'%3E%3Cpath fill='%23a6a6af' d='M0 0h160v90H0z'/%3E%3Cpath fill='%23f6f6f8' d='M34 14h44v62H34zm48 0h44v62H82z'/%3E%3C/svg%3E"
const PAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 90'%3E%3Cpath fill='%23a6a6af' d='M0 0h160v90H0z'/%3E%3Cpath fill='%23f6f6f8' d='M58 14h44v62H58z'/%3E%3C/svg%3E"

const EXTRAS = [
  { value: 'warranty', title: 'Extended warranty', description: 'Two more years of free repairs', price: 49 },
  { value: 'pickup', title: 'Pickup', description: 'A courier takes the old device from your door', price: 12 },
  { value: 'setup', title: 'Setup at home', description: 'One hour with a technician', price: 80 },
]

export function Preview() {
  return (
    <div className="flex w-full flex-col gap-card">
      <ChoiceCardGroup multiple aria-label="Extras" columns={3} defaultValue={['warranty']}>
        {EXTRAS.map(({ value, title, description, price }) => (
          <ChoiceCard key={value} value={value} title={title} description={description} trail={`$${price}`} />
        ))}
      </ChoiceCardGroup>
      <ChoiceCardGroup aria-label="Delivery" variant="slide" columns={3} defaultValue="shop">
        <ChoiceCard value="shop" title="In the shop" description="Ready in one hour" trail="$0" />
        <ChoiceCard value="courier" title="Courier" description="Tomorrow before noon" trail="$9" />
        <ChoiceCard value="locker" title="Parcel locker" description="In two days" trail="$4" />
      </ChoiceCardGroup>
    </div>
  )
}

export function Cut() {
  return (
    <div className="w-64 max-w-full">
      <ChoiceCardGroup multiple aria-label="Extras" defaultValue={['warranty']}>
        <ChoiceCard value="warranty" title="Extended warranty" description="Two more years of free repairs" trail="$49" />
        <ChoiceCard value="pickup" title="Pickup" description="A courier takes the old device" trail="$12" />
      </ChoiceCardGroup>
    </div>
  )
}

export function Row() {
  return (
    <div className="w-64 max-w-full">
      <ChoiceCardGroup aria-label="Delivery" variant="row" defaultValue="shop">
        <ChoiceCard value="shop" title="In the shop" description="Ready in one hour" trail="$0" />
        <ChoiceCard value="courier" title="Courier" description="Tomorrow before noon" trail="$9" />
      </ChoiceCardGroup>
    </div>
  )
}

export function Slide() {
  return (
    <div className="w-64 max-w-full">
      <ChoiceCardGroup aria-label="Delivery" variant="slide" defaultValue="shop">
        <ChoiceCard value="shop" title="In the shop" description="Ready in one hour" trail="$0" />
        <ChoiceCard value="courier" title="Courier" description="Tomorrow before noon" trail="$9" />
        <ChoiceCard value="locker" title="Parcel locker" description="In two days" trail="$4" />
      </ChoiceCardGroup>
    </div>
  )
}

export function Picture() {
  return (
    <div className="w-72 max-w-full">
      <ChoiceCardGroup aria-label="Reading" columns={2} defaultValue="scroll">
        <ChoiceCard value="scroll" title="Scroll" description="One long strip" media={<img className="block w-full" src={SCROLL} alt="" />} />
        <ChoiceCard value="spread" title="Spread" description="Two pages" media={<img className="block w-full" src={SPREAD} alt="" />} />
      </ChoiceCardGroup>
    </div>
  )
}

export function Total() {
  const [chosen, setChosen] = useState(['warranty', 'pickup'])
  const total = EXTRAS.filter(({ value }) => chosen.includes(value)).reduce((sum, { price }) => sum + price, 0)
  return (
    <div className="flex w-full max-w-lg flex-col gap-group">
      <ChoiceCardGroup multiple aria-label="Extras" columns={3} value={chosen} onValueChange={setChosen}>
        {EXTRAS.map(({ value, title, price }) => (
          <ChoiceCard key={value} value={value} title={title} trail={`$${price}`} />
        ))}
      </ChoiceCardGroup>
      <Text numeric>{`Together $${total}`}</Text>
    </div>
  )
}

export function Reading() {
  return (
    <div className="w-full max-w-lg">
      <ChoiceCardGroup aria-label="Reading" columns={3} defaultValue="spread">
        <ChoiceCard value="scroll" title="Scroll" description="One long strip for a phone" media={<img className="block w-full" src={SCROLL} alt="" />} />
        <ChoiceCard value="spread" title="Spread" description="Two pages, as in the book" media={<img className="block w-full" src={SPREAD} alt="" />} />
        <ChoiceCard value="page" title="One page" description="The whole page on the screen" media={<img className="block w-full" src={PAGE} alt="" />} />
      </ChoiceCardGroup>
    </div>
  )
}

export function InForm() {
  const [plan, setPlan] = useState('')
  const [asked, setAsked] = useState(false)
  const missing = asked && plan === ''
  return (
    <div className="w-80 max-w-full">
      <Card container>
        <Field invalid={missing}>
          <FieldLabel>Plan</FieldLabel>
          <ChoiceCardGroup variant="row" value={plan} onValueChange={setPlan}>
            <ChoiceCard value="solo" title="Solo" description="One person, five projects" trail="$0" />
            <ChoiceCard value="team" title="Team" description="Up to ten people" trail="$24" />
            <ChoiceCard value="studio" title="Studio" description="Opens in spring" trail="$60" disabled />
          </ChoiceCardGroup>
          <FieldError match={missing}>Choose a plan to go on.</FieldError>
        </Field>
        <CardActions>
          <Button variant="solid" onClick={() => setAsked(true)}>
            Continue
          </Button>
        </CardActions>
      </Card>
    </div>
  )
}
