'use client'

import { Radio as BaseRadio } from '@base-ui/react/radio'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import type { ReactNode } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import { watchPresses } from '../../behavior/press'
import type { Choices } from '../../theme/theme'
import type { Unstyled } from '../../parts/unstyled'
import { Mark } from '../checkbox/checkbox'

export type RadioGroupProps = Unstyled<BaseRadioGroup.Props<string>> & {
  size?: Choices['size']
}

export type RadioProps = Unstyled<BaseRadio.Root.Props<string>, 'children' | 'nativeButton'> & {
  children: ReactNode
}

export function RadioGroup({ size, ...props }: RadioGroupProps) {
  return <BaseRadioGroup {...props} data-component="radio" data-size={size} />
}

export function Radio({ ref, children, ...props }: RadioProps) {
  return (
    <label data-component="radio" data-slot="choice">
      <BaseRadio.Root {...props} ref={composeRefs(ref, watchPresses)} data-recipe="control" data-slot="box" data-focus="outer">
        <Mark kind="dot" />
      </BaseRadio.Root>
      <span data-recipe="text" data-variant="label">
        {children}
      </span>
    </label>
  )
}
