'use client'

import { Slider } from '@mattymroz/tessera/slider'
import { Text } from '@mattymroz/tessera/text'

export type Step = { readonly title: string; readonly text: string }

export type StepsProps = { readonly steps: readonly Step[]; readonly step: number; readonly onStepChange: (step: number) => void }

export function Steps({ steps, step, onStepChange }: StepsProps) {
  return (
    <div className="flex flex-col gap-group">
      <Slider
        label="Step"
        min={1}
        max={steps.length}
        value={step + 1}
        onValueChange={(value) => onStepChange(value - 1)}
        format={(value) => steps[value - 1]?.title ?? ''}
      />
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
