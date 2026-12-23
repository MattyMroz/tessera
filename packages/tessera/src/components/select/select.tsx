'use client'

import { Select as BaseSelect } from '@base-ui/react/select'
import ChevronDown from 'lucide-react/icons/chevron-down'
import { useRef, useState, type ReactNode } from 'react'
import { useFormValue } from '../../behavior/form-reset'
import { Box } from '../../blocks/box/box'
import { Swap } from '../../blocks/swap/swap'
import { Text } from '../../blocks/text/text'
import { createSelectDrive } from './select-drive'
import { SelectList } from './select-list'

export type SelectItem = {
  readonly id: string
  readonly title: string
  readonly icon?: ReactNode
  readonly end?: ReactNode
  readonly description?: ReactNode
  readonly disabled?: boolean | undefined
}

export type SelectSection = { readonly title: string; readonly items: readonly SelectItem[] }

export type SelectProps = {
  readonly items: readonly (SelectItem | SelectSection)[]
  readonly label?: string | undefined
  readonly placeholder: string
  readonly value?: string | null | undefined
  readonly defaultValue?: string | undefined
  readonly onValueChange?: ((value: string) => void) | undefined
  readonly open?: boolean | undefined
  readonly defaultOpen?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
  readonly name?: string | undefined
  readonly required?: boolean | undefined
  readonly disabled?: boolean | undefined
}

export function Select({ items, label, placeholder, value, defaultValue, onValueChange, onOpenChange, ...root }: SelectProps) {
  const field = useRef<HTMLInputElement>(null)
  const [chosenId, choose] = useFormValue<string | null>(field, value, defaultValue ?? null, (next) => next !== null && onValueChange?.(next))
  const [drive] = useState(createSelectDrive)
  const { attachValue } = drive
  const every = items.flatMap((item) => ('items' in item ? item.items : [item]))
  const chosen = every.find(({ id }) => id === chosenId)
  return (
    <BaseSelect.Root
      {...root}
      inputRef={field}
      items={every.map(({ id, title }) => ({ value: id, label: title }))}
      value={chosenId}
      onValueChange={choose}
      onOpenChange={(open) => onOpenChange?.(open)}
      modal={false}
    >
      <BaseSelect.Trigger aria-label={label} render={<Box as="button" look="field" icon={chosen?.icon} iconEnd={<ChevronDown />} />}>
        <Swap ref={attachValue} flow="slide">
          {chosen ? chosen.title : <Text quiet>{placeholder}</Text>}
        </Swap>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <SelectList items={items} drive={drive} />
      </BaseSelect.Portal>
    </BaseSelect.Root>
  )
}
