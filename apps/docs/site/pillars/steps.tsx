'use client'

import { Slider } from '@mattymroz/tessera/slider'
import { SwapText } from './swap-text'

export type Step = { readonly title: string; readonly text: string }

export type StepsProps = { readonly steps: readonly Step[]; readonly step: number; readonly onStepChange: (step: number) => void }

export function Steps({ steps, step, onStepChange }: StepsProps) {
  const title = steps[step]?.title ?? ''
  return (
    <div className="flex flex-col gap-group">
      <Slider label="Step" min={1} max={steps.length} value={step + 1} onValueChange={(value) => onStepChange(value - 1)} format={(value) => steps[value - 1]?.title ?? ''} />
      <SwapText texts={Object.fromEntries(steps.map((each) => [each.title, each.text]))} shown={title} />
    </div>
  )
}
