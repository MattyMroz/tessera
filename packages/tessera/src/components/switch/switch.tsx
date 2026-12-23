'use client'

import { Switch as BaseSwitch } from '@base-ui/react/switch'
import { useOff } from '../../behavior/off-scope'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Mark } from '../../blocks/mark/mark'
import { Choice, PRESSED_MARK, type ChoiceWords } from '../checkbox/choice'

type SwitchOwn = ChoiceWords & {
  readonly checked?: boolean | undefined
  readonly defaultChecked?: boolean | undefined
  readonly onCheckedChange?: ((checked: boolean) => void) | undefined
  readonly name?: string | undefined
  readonly value?: string | undefined
  readonly required?: boolean | undefined
  readonly disabled?: boolean | undefined
}

export type SwitchProps = NativeProps<'span', SwitchOwn>

export function Switch({ label, children, description, onCheckedChange, disabled, ...rest }: SwitchProps) {
  const isOff = useOff(disabled)
  const words = children === undefined ? { label: label ?? '' } : { children, description }
  return (
    <Choice
      {...words}
      isOff={isOff}
      place="cells"
      mark={(names) => (
        <BaseSwitch.Root
          {...rest}
          {...names}
          {...BARE}
          disabled={isOff}
          onCheckedChange={(next) => onCheckedChange?.(next)}
          render={<Mark {...PRESSED_MARK} frame="capsule" look="dot" />}
        />
      )}
    />
  )
}
