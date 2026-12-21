'use client'

import { Card } from '@mattymroz/tessera/card'
import { Slider, SliderRange } from '@mattymroz/tessera/slider'
import { useState } from 'react'

const percent = (value: number) => `${value}%`
const dollars = (value: number) => `$${value}`
const EFFORT = ['Low', 'Medium', 'High', 'Extra high']
const effort = (value: number) => EFFORT[value] ?? ''

export function Preview() {
  return (
    <div className="flex w-full max-w-72 flex-col gap-8">
      <Slider label="Volume" min={0} max={100} defaultValue={60} format={percent} editLabel="Volume in percent" />
      <Slider label="Volume" min={0} max={100} step={25} defaultValue={50} format={percent} />
      <SliderRange
        label="Auto-approve expenses"
        min={0}
        max={500}
        step={10}
        defaultValue={[150, 350]}
        format={dollars}
        ends={['$0', '$500']}
        gripLabels={['Lowest expense', 'Highest expense']}
        editLabels={['Lowest expense in dollars', 'Highest expense in dollars']}
      />
    </div>
  )
}

export function Above() {
  return (
    <div className="w-64">
      <Slider label="Volume" min={0} max={100} defaultValue={60} format={percent} />
    </div>
  )
}

export function Inside() {
  return (
    <div className="flex w-64 flex-col gap-group">
      <Slider aria-label="Volume" min={0} max={100} defaultValue={60} format={percent} />
      <Slider aria-label="Reasoning effort" min={0} max={3} defaultValue={1} format={effort} />
    </div>
  )
}

export function Bare() {
  return (
    <div className="w-64">
      <Slider layout="bare" aria-label="Volume" min={0} max={100} defaultValue={60} format={percent} />
    </div>
  )
}

export function Steps() {
  return (
    <div className="flex w-72 flex-col gap-card">
      <Slider label="Reasoning effort" min={0} max={3} defaultValue={1} format={effort} />
      <Slider layout="inside" label="Weight" min={100} max={900} step={100} defaultValue={400} />
    </div>
  )
}

export function Controlled() {
  const [value, setValue] = useState(30)
  return (
    <Card>
      <div className="flex w-64 flex-col gap-group">
        <Slider label="Blur" min={0} max={40} value={value} onValueChange={setValue} />
        <span>The page holds {value}</span>
      </div>
    </Card>
  )
}
