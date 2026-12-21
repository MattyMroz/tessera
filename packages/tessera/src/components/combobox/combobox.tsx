'use client'

import { Combobox as BaseCombobox } from '@base-ui/react/combobox'
import ChevronDown from 'lucide-react/icons/chevron-down'
import X from 'lucide-react/icons/x'
import { createContext, useState, type ReactNode } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import { createScopeAnchor, ScopeContext } from '../../parts/scope'
import { useHost } from '../../parts/slot'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'
import type { MarkKind } from '../checkbox/checkbox'
import { LIST_POPUP, ListRow, useListPill } from '../menu/menu'
import { useHighlight } from './combobox-highlight'

// ── Types ─────────────────────────────────────────────────────────────────────

export type ComboboxOption = { readonly value: string; readonly label: string }

type RootProps = BaseCombobox.Root.Props<string, false, ComboboxOption>

export type ComboboxProps = Pick<RootProps, 'open' | 'defaultOpen' | 'onOpenChange' | 'filter' | 'name' | 'disabled' | 'readOnly' | 'required'> & {
  readonly options: readonly ComboboxOption[]
  readonly value?: string | null
  readonly defaultValue?: string | null
  readonly onValueChange?: (value: string | null) => void
  readonly size?: Choices['size']
  readonly children: ReactNode
}

export type ComboboxInputProps = Unstyled<BaseCombobox.Input.Props, 'size' | 'type' | 'value' | 'children'> & {
  readonly start?: ReactNode
  readonly chevron?: boolean
  readonly clearLabel?: string
}

export type ComboboxContentProps<T extends ComboboxOption = ComboboxOption> = Unstyled<BaseCombobox.Popup.Props, 'children'> & {
  readonly empty: ReactNode
  readonly mark?: MarkKind
  readonly children?: (option: T) => ReactNode
}

export type ComboboxItemProps = Unstyled<BaseCombobox.Item.Props, 'children' | 'value' | 'nativeButton'> & {
  readonly value: string
  readonly icon?: ReactNode
  readonly trail?: ReactNode
  readonly children: ReactNode
}

type InputKey = Parameters<NonNullable<ComboboxInputProps['onKeyDown']>>[0]

const OPTION = '[role="option"]'
const READ_OPTION = { getValue: ({ value }: ComboboxOption) => value, getLabel: ({ label }: ComboboxOption) => label }
const MarkContext = createContext<{ readonly mark: MarkKind } | null>(null)

// ── Parts ─────────────────────────────────────────────────────────────────────

export function Combobox({ options, size, children, ...props }: ComboboxProps) {
  const [anchor] = useState(createScopeAnchor)
  return (
    <ScopeContext value={anchor}>
      <div data-component="combobox" data-recipe="combobox" data-size={size}>
        <BaseCombobox.Root {...props} items={BaseCombobox.createItems(options, READ_OPTION)} autoHighlight>
          {children}
        </BaseCombobox.Root>
      </div>
    </ScopeContext>
  )
}

export function ComboboxInput({ start, chevron, clearLabel, onKeyDown, ...props }: ComboboxInputProps) {
  const { register } = useHost(ScopeContext, 'Combobox', 'ComboboxInput')
  const keepChoice = (event: InputKey): void => {
    onKeyDown?.(event)
    if (event.key === 'Escape' && event.currentTarget.ariaExpanded !== 'true') event.preventBaseUIHandler()
  }
  return (
    <BaseCombobox.InputGroup ref={register} data-recipe="control" data-variant="field" data-focus="outer">
      {start != null && <span data-slot="icon">{start}</span>}
      <BaseCombobox.Input spellCheck={false} {...props} onKeyDown={keepChoice} data-slot="input" />
      {clearLabel !== undefined && (
        <BaseCombobox.Clear nativeButton={false} aria-label={clearLabel} render={<span />} data-slot="icon">
          <X />
        </BaseCombobox.Clear>
      )}
      {chevron !== false && (
        <BaseCombobox.Trigger nativeButton={false} aria-hidden="true" tabIndex={-1} render={<span />} data-slot="icon">
          <ChevronDown />
        </BaseCombobox.Trigger>
      )}
    </BaseCombobox.InputGroup>
  )
}

function plainRow({ value, label }: ComboboxOption): ReactNode {
  return (
    <ComboboxItem key={value} value={value}>
      {label}
    </ComboboxItem>
  )
}

export function ComboboxContent<T extends ComboboxOption = ComboboxOption>({ empty, mark, children, ref, ...props }: ComboboxContentProps<T>) {
  const { copyTo } = useHost(ScopeContext, 'Combobox', 'ComboboxContent')
  const { container, select, pill } = useListPill(OPTION, null, false)
  const highlight = useHighlight(select)
  return (
    <BaseCombobox.Portal>
      <BaseCombobox.Positioner align="start">
        <BaseCombobox.Popup {...props} {...LIST_POPUP} ref={composeRefs(ref, copyTo, container, highlight)} data-combobox="">
          {pill}
          <BaseCombobox.Empty data-recipe="combobox">
            <span data-recipe="row" data-slot="empty">
              <span data-slot="label">{empty}</span>
            </span>
          </BaseCombobox.Empty>
          <MarkContext value={{ mark: mark ?? 'check' }}>
            <BaseCombobox.List>{children ?? plainRow}</BaseCombobox.List>
          </MarkContext>
        </BaseCombobox.Popup>
      </BaseCombobox.Positioner>
    </BaseCombobox.Portal>
  )
}

export function ComboboxItem({ icon, trail, children, ...props }: ComboboxItemProps) {
  const { mark } = useHost(MarkContext, 'ComboboxContent', 'ComboboxItem')
  return (
    <BaseCombobox.Item {...props} data-recipe="row">
      <ListRow mark={mark} icon={icon} trail={trail} label={<span data-slot="label">{children}</span>} />
    </BaseCombobox.Item>
  )
}
