'use client'

import { Select as BaseSelect } from '@base-ui/react/select'
import ChevronDown from 'lucide-react/icons/chevron-down'
import { useRef, useState, type ReactNode } from 'react'
import { useFormValue } from '../../behavior/form-reset'
import { useOff } from '../../behavior/off-scope'
import { Box } from '../../blocks/box/box'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Swap } from '../../blocks/swap/swap'
import { Text } from '../../blocks/text/text'
import { createSelectDrive } from './select-drive'
import { SelectList } from './select-list'

export type SelectItem<Value extends string = string> = {
  readonly id: Value
  readonly title: string
  readonly icon?: ReactNode
  readonly end?: ReactNode
  readonly description?: ReactNode
  readonly disabled?: boolean | undefined
}

export type SelectSection<Value extends string = string> = { readonly title: string; readonly items: readonly SelectItem<Value>[] }

type SelectOwn<Value extends string> = {
  readonly items: readonly (SelectItem<Value> | SelectSection<Value>)[]
  readonly label?: string | undefined
  readonly placeholder: string
  readonly empty?: string | undefined
  readonly value?: NoInfer<Value> | null | undefined
  readonly defaultValue?: NoInfer<Value> | null | undefined
  readonly onValueChange?: ((value: Value) => void) | undefined
  readonly open?: boolean | undefined
  readonly defaultOpen?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
  readonly name?: string | undefined
  readonly required?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly type?: undefined
  readonly children?: undefined
}

export type SelectProps<Value extends string = string> = NativeProps<'button', SelectOwn<Value>>

export function Select<Value extends string = string>(props: SelectProps<Value>) {
  const { items, label, placeholder, empty, value, defaultValue, onValueChange, open, defaultOpen, onOpenChange, name, form, required, disabled, ...rest } = props
  const field = useRef<HTMLInputElement>(null)
  const [chosenId, choose] = useFormValue<Value | null>(field, value, defaultValue ?? null, (next) => next !== null && onValueChange?.(next))
  const [drive] = useState(createSelectDrive)
  const { attachValue } = drive
  const every = items.flatMap((item) => ('items' in item ? item.items : [item]))
  const chosen = every.find(({ id }) => id === chosenId)
  const hasNothing = every.length === 0 && empty === undefined
  return (
    <BaseSelect.Root<Value>
      {...{ open, defaultOpen, name, form, required }}
      disabled={useOff(disabled)}
      inputRef={field}
      items={every.map(({ id, title }) => ({ value: id, label: title }))}
      value={chosen?.id ?? null}
      onValueChange={(next) => choose(next)}
      onOpenChange={(next, details) => (next && hasNothing ? details.cancel() : onOpenChange?.(next))}
      modal={false}
    >
      <BaseSelect.Trigger
        {...rest}
        {...BARE}
        aria-label={label}
        render={(native, { valid }) => <Box {...native} as="button" look="field" icon={chosen?.icon} iconEnd={<ChevronDown />} invalid={valid === false} />}
      >
        <Swap ref={attachValue} flow="slide">
          {chosen ? chosen.title : <Text quiet>{placeholder}</Text>}
        </Swap>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <SelectList items={items} empty={empty} drive={drive} />
      </BaseSelect.Portal>
    </BaseSelect.Root>
  )
}
