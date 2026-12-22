'use client'

import { Text } from '@mattymroz/tessera/text'
import { ToggleGroup, ToggleGroupItem } from '@mattymroz/tessera/toggle-group'

export type Step = { readonly title: string; readonly text: string }

export type StepsProps = {
  readonly label: string
  readonly steps: readonly Step[]
  readonly step: number
  readonly onStepChange: (step: number) => void
}

export function Steps({ label, steps, step, onStepChange }: StepsProps) {
  return (
    <div className="flex flex-col gap-group">
      <ToggleGroup aria-label={label} size="md" value={String(step)} onValueChange={(value) => onStepChange(Number(value))}>
        {steps.map(({ title }, index) => (
          <ToggleGroupItem key={title} value={String(index)}>
            {title}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="grid">
        {steps.map(({ title, text }, index) => (
          <div key={title} className={`col-start-1 row-start-1 ${index === step ? '' : 'invisible'}`}>
            <Text as="p">{text}</Text>
          </div>
        ))}
      </div>
    </div>
  )
}
