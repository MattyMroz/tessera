'use client'

import { Button } from '@mattymroz/tessera/button'
import { Card } from '@mattymroz/tessera/card'
import { Group } from '@mattymroz/tessera/group'
import { Slider } from '@mattymroz/tessera/slider'
import { Text } from '@mattymroz/tessera/text'
import { useState, type SubmitEvent } from 'react'

const EFFORTS = ['Low', 'Medium', 'High', 'Extra high'] as const

const percent = (value: number): string => `${value}%`
const dollars = (value: number): string => `$${value}`

export function Preview() {
  return (
    <Card title="Picture">
      <Slider label="Brightness" defaultValue={62} format={percent} />
      <Slider label="Effort" min={0} max={3} dots defaultValue={1} format={(value) => EFFORTS[value] ?? ''} hint="More effort takes more time" />
      <Slider label="Zoom" min={25} max={400} step={25} defaultValue={100} format={percent} />
    </Card>
  )
}

export function InRow() {
  return <Slider label="Volume" bare defaultValue={40} />
}

export function Span() {
  const [price, setPrice] = useState<readonly [number, number]>([150, 350])
  return (
    <Card title="Filters">
      <Slider
        range
        label="Price"
        lowLabel="Lowest price"
        highLabel="Highest price"
        max={500}
        step={5}
        value={price}
        onValueChange={setPrice}
        format={dollars}
      />
      <Text quiet numeric>
        From {dollars(price[0])} to {dollars(price[1])}
      </Text>
    </Card>
  )
}

export function Commit() {
  const [now, setNow] = useState(30)
  const [saved, setSaved] = useState(30)
  return (
    <Card title="Volume">
      <Slider label="Master" value={now} onValueChange={setNow} onValueCommit={setSaved} format={percent} />
      <Text quiet numeric>
        Saved: {percent(saved)}
      </Text>
    </Card>
  )
}

export function Limit() {
  const [pages, setPages] = useState(20)
  const most = 50
  return <Slider label="Pages" value={pages} onValueChange={(next) => setPages(Math.min(next, most))} hint={`Your plan ends at ${most}`} />
}

export function InForm() {
  const [sent, setSent] = useState('')
  const send = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault()
    const entries = [...new FormData(event.currentTarget)].map(([name, value]) => `${name}=${typeof value === 'string' ? value : value.name}`)
    setSent(entries.join('&'))
  }
  return (
    <Group as="form" axis="column" onSubmit={send}>
      <Slider label="Quality" name="quality" defaultValue={80} />
      <Slider range label="Pages" lowLabel="From" highLabel="To" name="pages" min={1} max={120} defaultValue={[1, 40]} />
      <Group>
        <Button type="submit">Send</Button>
        <Button type="reset" variant="ghost">
          Reset
        </Button>
        <Text quiet>{sent}</Text>
      </Group>
    </Group>
  )
}

export function Aside() {
  return (
    <Card title="Letters">
      <Slider aside label="Size" min={8} max={72} defaultValue={16} format={(value) => `${value} px`} />
      <Slider aside label="Spacing" min={-1} max={1} step={0.05} defaultValue={0.15} />
    </Card>
  )
}

export function Extremes() {
  return (
    <Group axis="column">
      <Slider label="Nothing" defaultValue={0} />
      <Slider label="Everything" defaultValue={100} />
      <Slider label="Off" defaultValue={40} disabled />
      <Slider range label="Off" lowLabel="From" highLabel="To" defaultValue={[20, 60]} disabled />
      <Slider range label="No space between" lowLabel="From" highLabel="To" defaultValue={[50, 50]} />
      <Slider
        label="A name that is far too long for the place that it has above the track"
        defaultValue={1_250_000}
        max={2_000_000}
        format={(value) => `${value} views`}
      />
    </Group>
  )
}
