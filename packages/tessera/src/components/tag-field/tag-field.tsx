'use client'

import { Combobox as BaseCombobox } from '@base-ui/react/combobox'
import ChevronDown from 'lucide-react/icons/chevron-down'
import X from 'lucide-react/icons/x'
import { useCallback, useRef, useState, type ReactNode } from 'react'
import { titleWhenCut } from '../../behavior/title-when-cut'
import { composeRefs } from '../../parts/compose-refs'
import { createScopeAnchor, ScopeContext } from '../../parts/scope'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'
import { Button } from '../button/button'
import { ComboboxContent, ComboboxItem } from '../combobox/combobox'
import { Tooltip } from '../tooltip/tooltip'
import { flashTag, lastShown, watchRoom, watchTags } from './tag-field-drive'
import { fromOptions, isSameTag, newsOf, readPasted, readTyped, splitTags, withTags, type TagChange, type TagDraft, type TagNews, type TagOption } from './tag-field-values'

export type { TagNews, TagOption } from './tag-field-values'

// ── Types ─────────────────────────────────────────────────────────────────────

export const TAG_FIELD_VARIANTS = ['inside', 'line', 'below'] as const

export type TagFieldVariant = (typeof TAG_FIELD_VARIANTS)[number]

type RootProps = BaseCombobox.Root.Props<string, true, TagOption>

type Source =
  | { readonly options?: undefined; readonly empty?: undefined; readonly addLabel?: undefined }
  | { readonly options: readonly TagOption[]; readonly empty: ReactNode; readonly addLabel?: (text: string) => string }

type InputProps = Omit<Unstyled<BaseCombobox.Input.Props>, 'size' | 'type' | 'value' | 'defaultValue' | 'children' | 'name' | 'disabled' | 'readOnly' | 'required'>

export type TagFieldProps = Pick<RootProps, 'name' | 'disabled' | 'readOnly' | 'required'> &
  InputProps &
  Source & {
    readonly value?: readonly string[]
    readonly defaultValue?: readonly string[]
    readonly onValueChange?: (tags: string[]) => void
    readonly removeLabel: (tag: string) => string
    readonly changeLabel: (tags: string, news: TagNews) => string
    readonly variant?: TagFieldVariant
    readonly size?: Choices['size']
    readonly start?: ReactNode
  }

type TagProps = { readonly value: string; readonly label: string; readonly removeLabel: string | undefined; readonly hidden: boolean }

type EventOf<Name extends 'onKeyDown' | 'onPaste' | 'onBlur'> = Parameters<NonNullable<InputProps[Name]>>[0]

type ChipKey = Parameters<NonNullable<Unstyled<BaseCombobox.Chips.Props>['onKeyDown']>>[0]

const READ_OPTION = { getValue: ({ value }: TagOption) => value, getLabel: ({ label }: TagOption) => label }
const PLAIN_TEXT = 'text/plain'
const NO_LIST = { role: 'textbox', 'aria-expanded': undefined, 'aria-haspopup': undefined, 'aria-autocomplete': undefined } as const

// ── Tags ──────────────────────────────────────────────────────────────────────

function titled(node: HTMLElement | null): (() => void) | undefined {
  return node ? titleWhenCut(node) : undefined
}

function Tag({ value, label, removeLabel, hidden }: TagProps) {
  return (
    <BaseCombobox.Chip ref={titled} aria-label={label} data-slot="tag" data-tag={value} data-overflow={hidden ? '' : undefined}>
      <span data-slot="label">{label}</span>
      {removeLabel !== undefined && <BaseCombobox.ChipRemove render={<Button variant="ghost" icon={<X />} aria-label={removeLabel} data-slot="remove" />} />}
    </BaseCombobox.Chip>
  )
}

// ── Field ─────────────────────────────────────────────────────────────────────

export function TagField({
  options,
  empty,
  addLabel,
  value,
  defaultValue,
  onValueChange,
  removeLabel,
  changeLabel,
  variant,
  size,
  start,
  name,
  disabled,
  readOnly,
  required,
  onKeyDown,
  onPaste,
  onBlur,
  ...input
}: TagFieldProps) {
  const [anchor] = useState(createScopeAnchor)
  const [own, setOwn] = useState<readonly string[]>(defaultValue ?? [])
  const [text, setText] = useState('')
  const [spoken, setSpoken] = useState({ words: '', turn: 0 })
  const [room, setRoom] = useState(Number.POSITIVE_INFINITY)
  const root = useRef<HTMLDivElement>(null)
  const { register } = anchor
  const layout = variant ?? 'inside'
  const tags = value ?? own
  const typed = text.trim()
  const known = options ?? []
  const fresh = addLabel !== undefined && typed !== '' && ![...known.map(({ label }) => label), ...tags].some((tag) => isSameTag(tag, typed))
  const items = fresh ? [...known, { value: typed, label: typed }] : known
  const labelOf = (tag: string): string => known.find((option) => option.value === tag)?.label ?? tag
  const shown = layout === 'line' ? Math.min(room, tags.length) : tags.length
  const free = !options || addLabel !== undefined

  const change = (next: TagChange): void => {
    const news = newsOf(tags, next)
    if (news.length === 0) return
    const words = news.map(([what, found]) => changeLabel(found.map(labelOf).join(', '), what)).join(', ')
    setSpoken(({ turn }) => ({ words, turn: turn + 1 }))
    if (next.repeated !== undefined) flashTag(root.current, next.repeated)
    if (next.tags.length === tags.length) return
    setOwn(next.tags)
    onValueChange?.([...next.tags])
  }
  const add = (added: readonly string[]): void => change(withTags(tags, added))
  const take = (draft: TagDraft): void => {
    const { added, rest } = free ? draft : fromOptions(draft, known)
    add(added)
    setText(rest)
  }
  const type = (next: string): void => {
    const draft = readTyped(next)
    if (draft) take(draft)
    else setText(next)
  }
  const paste = (event: EventOf<'onPaste'>): void => {
    onPaste?.(event)
    const draft = readPasted(event.clipboardData.getData(PLAIN_TEXT), text)
    if (!draft || event.defaultPrevented || readOnly) return
    event.preventDefault()
    take(draft)
  }
  const press = (event: EventOf<'onKeyDown'>): void => {
    onKeyDown?.(event)
    const { key, currentTarget: field } = event
    if (event.nativeEvent.isComposing) return
    if (key === 'Escape' && field.ariaExpanded !== 'true') event.preventBaseUIHandler()
    if (key === 'Backspace' && text === '' && event.repeat) event.preventBaseUIHandler()
    if (key === 'ArrowLeft' && layout === 'line' && field.selectionStart === 0 && tags.length > 0) {
      event.preventDefault()
      event.preventBaseUIHandler()
      lastShown(root.current)?.focus()
    }
    if (key !== 'Enter' || typed === '' || field.getAttribute('aria-activedescendant')) return
    event.preventDefault()
    event.preventBaseUIHandler()
    if (!free) return
    add(splitTags(text))
    setText('')
  }
  const walk = (event: ChipKey): void => {
    if (event.key !== 'ArrowRight' || event.target !== lastShown(root.current)) return
    event.preventDefault()
    event.preventBaseUIHandler()
    root.current?.querySelector('input')?.focus()
  }
  const leave = (event: EventOf<'onBlur'>): void => {
    onBlur?.(event)
    if (!options && typed !== '') add(splitTags(text))
    setText('')
  }
  const drive = useCallback(
    (node: HTMLDivElement | null) => {
      const stopTags = watchTags(node)
      const stopRoom = node && layout === 'line' ? watchRoom(node, setRoom) : undefined
      return () => {
        stopTags?.()
        stopRoom?.()
      }
    },
    [layout],
  )

  const chips = tags.map((tag, index) => (
    <Tag key={tag} value={tag} label={labelOf(tag)} removeLabel={disabled || readOnly ? undefined : removeLabel(labelOf(tag))} hidden={index >= shown} />
  ))
  const parts = (
    <>
      {start != null && <span data-slot="icon">{start}</span>}
      {layout !== 'below' && chips}
      {layout === 'line' && (
        <Tooltip content={tags.slice(shown).map(labelOf).join(', ')}>
          <span data-slot="count" data-overflow={shown < tags.length ? undefined : ''}>
            <span data-slot="label">+{tags.length - shown}</span>
          </span>
        </Tooltip>
      )}
      <BaseCombobox.Input spellCheck={false} {...input} {...(options ? {} : NO_LIST)} onKeyDown={press} onPaste={paste} onBlur={leave} data-slot="input" />
      {options && (
        <BaseCombobox.Trigger nativeButton={false} aria-hidden="true" tabIndex={-1} render={<span />} data-slot="chevron">
          <ChevronDown />
        </BaseCombobox.Trigger>
      )}
    </>
  )
  const look = { 'data-recipe': 'control', 'data-variant': 'field', 'data-focus': 'outer', 'data-slot': 'field' } as const

  return (
    <ScopeContext value={anchor}>
      <BaseCombobox.Root
        multiple
        items={BaseCombobox.createItems(items, READ_OPTION)}
        value={[...tags]}
        onValueChange={(next) => change({ tags: next, repeated: undefined })}
        inputValue={text}
        onInputValueChange={(next) => type(next)}
        autoHighlight
        {...(options ? {} : { open: false })}
        {...(name !== undefined && { name })}
        {...(disabled !== undefined && { disabled })}
        {...(readOnly !== undefined && { readOnly })}
        {...(required !== undefined && { required })}
      >
        <div
          ref={composeRefs(root, drive)}
          data-component="tag-field"
          data-recipe="tag-field"
          data-variant={layout}
          data-unmeasured={layout === 'line' && room === Number.POSITIVE_INFINITY ? '' : undefined}
          data-alone={layout === 'line' && shown === 1 ? '' : undefined}
          data-size={size}
        >
          {layout === 'below' ? (
            <BaseCombobox.Chips data-slot="stack">
              <BaseCombobox.InputGroup ref={register} {...look}>
                {parts}
              </BaseCombobox.InputGroup>
              {tags.length > 0 && <div data-slot="tags">{chips}</div>}
            </BaseCombobox.Chips>
          ) : (
            <BaseCombobox.InputGroup ref={register} render={<BaseCombobox.Chips onKeyDown={layout === 'line' ? walk : undefined} />} {...look}>
              {parts}
            </BaseCombobox.InputGroup>
          )}
          <span role="status" data-slot="spoken">
            <span key={spoken.turn}>{spoken.words}</span>
          </span>
        </div>
        {options && (
          <ComboboxContent empty={empty}>
            {(option: TagOption) => (
              <ComboboxItem key={option.value} value={option.value}>
                {fresh && option.value === typed ? addLabel(typed) : option.label}
              </ComboboxItem>
            )}
          </ComboboxContent>
        )}
      </BaseCombobox.Root>
    </ScopeContext>
  )
}
