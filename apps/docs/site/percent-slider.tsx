'use client'

import { Slider } from '@mattymroz/tessera/slider'

export function PercentSlider({ label, value }: { readonly label: string; readonly value: number }) {
  return <Slider label={label} min={0} max={100} defaultValue={value} format={(shown) => `${shown}%`} />
}
