'use client'

import { Field as BaseField } from '@base-ui/react/field'
import { Popover as BasePopover } from '@base-ui/react/popover'
import Pipette from 'lucide-react/icons/pipette'
import {
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type ComponentProps,
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
  type RefObject,
} from 'react'
import { focusFieldOnPress } from '../../behavior/focus-field'
import { composeRefs } from '../../parts/compose-refs'
import { writeInstance, type InstanceValues } from '../../parts/instance'
import { ScopeContext } from '../../parts/scope'
import { useHost } from '../../parts/slot'
import type { Unstyled } from '../../parts/unstyled'
import type { Choices } from '../../theme/theme'
import { Button } from '../button/button'
import { Popover, PopoverTrigger } from '../popover/popover'
import { Swatch, SwatchGroup } from '../swatch/swatch'
import { ToggleGroup, ToggleGroupItem } from '../toggle-group/toggle-group'
import { COLOR_FORMATS, type ColorFormat } from './color-picker-color'
import { canPickFromScreen, connectPad, pickFromScreen } from './color-picker-drive'
import {
  createPickedStore,
  indexColors,
  isClear,
  levelOf,
  paintOf,
  pick,
  pickOrKeep,
  repaint,
  spokenLevel,
  spotOf,
  stopsOfPad,
  swatchLike,
  type ColorRules,
  type PadKind,
  type Picked,
  type PickedStore,
} from './color-picker-model'

// ── Types ─────────────────────────────────────────────────────────────────────

export const COLOR_PICKER_VARIANTS = ['field', 'button', 'panel'] as const

export type ColorPickerVariant = (typeof COLOR_PICKER_VARIANTS)[number]

export type { ColorFormat }

export type ColorPickerLabels = {
  readonly open: string
  readonly value: string
  readonly saturation: string
  readonly brightness: string
  readonly hue: string
  readonly opacity: string
  readonly eyedropper: string
  readonly swatches: string
  readonly format: string
}

export type ColorSwatch = { readonly value: string; readonly label: string }

type FieldProps = Pick<
  Unstyled<BaseField.Control.Props>,
  'id' | 'name' | 'required' | 'readOnly' | 'disabled' | 'placeholder' | 'aria-label' | 'aria-labelledby' | 'aria-describedby' | 'aria-invalid'
>

type NamedLook<V extends ColorPickerVariant> = { readonly variant: V; readonly 'aria-label': string } & Pick<FieldProps, 'name' | 'disabled'>

type Opening = { readonly onOpenChange?: (open: boolean) => void }

type Look = ({ readonly variant?: 'field' } & FieldProps & Opening) | (NamedLook<'button'> & { readonly selected?: boolean } & Opening) | NamedLook<'panel'>

export type ColorPickerProps = Look & {
  readonly value?: string
  readonly defaultValue?: string
  readonly onValueChange?: (value: string) => void
  readonly onValueCommit?: (value: string) => void
  readonly labels: ColorPickerLabels
  readonly alpha?: boolean
  readonly formats?: readonly ColorFormat[]
  readonly swatches?: readonly ColorSwatch[]
  readonly size?: Choices['size']
  readonly sliding?: Choices['sliding']
  readonly ref?: Ref<HTMLDivElement>
}

type Host = {
  readonly store: PickedStore
  readonly rules: ColorRules
  readonly labels: ColorPickerLabels
  readonly text: string
  readonly change: (next: Picked) => void
  readonly commit: () => void
  readonly take: (next: Picked | null) => void
}

type PartProps = { readonly host: Host; readonly disabled: boolean }

type InputProps = Unstyled<ComponentProps<'input'>, 'size' | 'value' | 'defaultValue' | 'onChange'>

const PASTE = 'insertFromPaste'
const AREA = "[data-slot='area']"

// ── Color ─────────────────────────────────────────────────────────────────────

function chipColor({ text }: Picked): string {
  return text === '' ? 'transparent' : text
}

function Chip({ host, draft }: { readonly host: Host; readonly draft?: Picked | null }) {
  const chip = useRef<HTMLSpanElement>(null)
  const { store, rules, text } = host
  const shown = draft ?? pickOrKeep(text, rules)

  useLayoutEffect(
    () =>
      store.subscribe(() => {
        const picked = store.get()
        if (!chip.current) return
        writeInstance(chip.current, { '--ts-i-color': chipColor(picked) })
        chip.current.toggleAttribute('data-clear', isClear(picked))
      }),
    [store],
  )

  return (
    <span
      ref={chip}
      data-recipe="color-picker"
      data-variant="chip"
      data-clear={isClear(shown) ? '' : undefined}
      style={{ '--ts-i-color': chipColor(shown) } satisfies InstanceValues as CSSProperties}
      aria-hidden="true"
    />
  )
}

function Pad({ kind, label, host, disabled }: PartProps & { readonly kind: PadKind; readonly label: string }) {
  const { store, labels } = host
  const root = useRef<HTMLDivElement>(null)
  const latest = useRef(host)
  const { shade } = store.get()
  const spot = spotOf(kind, shade)

  useLayoutEffect(() => {
    latest.current = host
  })

  useLayoutEffect(() => {
    if (!root.current) return
    return connectPad(root.current, {
      kind,
      store,
      names: () => latest.current.labels,
      onInput: (next) => latest.current.change(repaint(next, store.get().format)),
      onCommit: () => latest.current.commit(),
    })
  }, [kind, store])

  return (
    <div
      ref={root}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={stopsOfPad(kind)}
      aria-valuenow={levelOf(kind, shade)}
      aria-valuetext={spokenLevel(kind, shade, labels)}
      aria-disabled={disabled || undefined}
      data-slot={kind === 'area' ? kind : 'track'}
      data-track={kind === 'area' ? undefined : kind}
      data-focus="outer"
      style={{ '--ts-i-color': paintOf(kind, shade) } satisfies InstanceValues as CSSProperties}
    >
      {kind === 'area' ? <canvas data-slot="paint" /> : <span data-slot="paint" />}
      <span data-slot="lane">
        <span data-slot="thumb" style={{ '--ts-i-start': spot.x, '--ts-i-value': spot.y } satisfies InstanceValues as CSSProperties}>
          <span data-slot="ring" />
        </span>
      </span>
    </div>
  )
}

function sameNotation(text: string, { store, rules }: Host): Picked | null {
  const { shade, format } = store.get()
  const next = pick(text, rules, shade)
  return next && repaint(next.shade, format)
}

function Formats({ host, disabled }: PartProps) {
  const { store, rules, labels, change, commit } = host
  const read = (): ColorFormat => store.get().format
  const format = useSyncExternalStore(store.subscribe, read, read)
  const choose = (name: string): void => {
    const next = rules.formats.find((known) => known === name)
    const picked = store.get()
    if (!next) return
    change(picked.text === '' ? { ...picked, format: next } : repaint(picked.shade, next))
    commit()
  }
  return (
    <div data-slot="formats">
      <ToggleGroup size="sm" aria-label={labels.format} value={format} onValueChange={choose}>
        {rules.formats.map((name) => (
          <ToggleGroupItem key={name} value={name} disabled={disabled}>
            {name.toUpperCase()}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}

function Swatches({ host, disabled, swatches }: PartProps & { readonly swatches: readonly ColorSwatch[] }) {
  const { store, labels, take } = host
  const colors = indexColors(swatches.map(({ value }) => value))
  const read = (): string => swatchLike(store.get(), colors)
  const chosen = useSyncExternalStore(store.subscribe, read, read)
  return (
    <div data-slot="swatches">
      <SwatchGroup aria-label={labels.swatches} value={chosen} onValueChange={(color) => take(sameNotation(color, host))}>
        {swatches.map(({ value, label }) => (
          <Swatch key={value} value={value} color={value} aria-label={label} disabled={disabled} />
        ))}
      </SwatchGroup>
    </div>
  )
}

// ── Field ─────────────────────────────────────────────────────────────────────

function never(): () => void {
  return () => undefined
}

function isMissing(): boolean {
  return false
}

function ScreenButton({ host, disabled }: PartProps) {
  const { labels, take } = host
  const offered = useSyncExternalStore(never, canPickFromScreen, isMissing)
  const pickColor = async (): Promise<void> => {
    const color = await pickFromScreen()
    if (color !== null) take(sameNotation(color, host))
  }
  if (!offered) return null
  return (
    <span data-slot="icon">
      <Button data-slot="button" aria-label={labels.eyedropper} icon={<Pipette />} disabled={disabled} onClick={() => void pickColor()} />
    </span>
  )
}

type ValueFieldProps = PartProps & {
  readonly field?: Ref<HTMLDivElement>
  readonly input: InputProps
  readonly clearable: boolean
  readonly lead: (draft: Picked | null) => ReactNode
}

function ValueField({ host, disabled, field, input, clearable, lead }: ValueFieldProps) {
  const { store, rules, text, take } = host
  const { ref, onFocus, onBlur, onKeyDown, ...attributes } = input
  const [draft, setDraft] = useState<string | null>(null)
  const box = useRef<HTMLInputElement>(null)

  useLayoutEffect(
    () =>
      store.subscribe(() => {
        if (box.current) box.current.value = store.get().text
      }),
    [store],
  )

  const settle = (typed: string | null): void => {
    if (typed !== null && (clearable || typed.trim() !== '')) take(pick(typed, rules, store.get().shade))
    setDraft(null)
  }
  const type = (event: ChangeEvent<HTMLInputElement>): void => {
    const typed = event.currentTarget.value
    const { nativeEvent } = event
    if (nativeEvent instanceof InputEvent && nativeEvent.inputType === PASTE && pick(typed, rules)) settle(typed)
    else setDraft(typed)
  }
  const focus = (event: FocusEvent<HTMLInputElement>): void => {
    onFocus?.(event)
    const target = event.currentTarget
    requestAnimationFrame(() => target.select())
  }
  const blur = (event: FocusEvent<HTMLInputElement>): void => {
    settle(draft)
    onBlur?.(event)
  }
  const press = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'Enter') settle(draft)
    if (event.key === 'Escape' && draft !== null) {
      event.stopPropagation()
      setDraft(null)
    }
    onKeyDown?.(event)
  }

  return (
    <div ref={field} data-slot="field" data-recipe="control" data-variant="field" data-focus="outer" onMouseDown={focusFieldOnPress}>
      <span data-slot="icon">{lead(draft === null ? null : pick(draft, rules))}</span>
      <input
        {...attributes}
        ref={composeRefs(ref, box)}
        dir="ltr"
        type="text"
        autoComplete="off"
        spellCheck={false}
        disabled={disabled}
        value={draft ?? text}
        onChange={type}
        onFocus={focus}
        onBlur={blur}
        onKeyDown={press}
        data-slot="input"
      />
      {attributes.readOnly !== true && <ScreenButton host={host} disabled={disabled} />}
    </div>
  )
}

// ── Panel ─────────────────────────────────────────────────────────────────────

type PanelProps = PartProps & { readonly swatches: readonly ColorSwatch[] }

function Pads({ host, disabled, swatches }: PanelProps) {
  const { rules, labels } = host
  return (
    <>
      <Pad kind="area" label={`${labels.saturation}, ${labels.brightness}`} host={host} disabled={disabled} />
      <div data-slot="tracks">
        <Pad kind="hue" label={labels.hue} host={host} disabled={disabled} />
        {rules.alpha && <Pad kind="alpha" label={labels.opacity} host={host} disabled={disabled} />}
      </div>
      {swatches.length > 0 && <Swatches host={host} disabled={disabled} swatches={swatches} />}
      {rules.formats.length > 1 && <Formats host={host} disabled={disabled} />}
    </>
  )
}

function OwnField({ host, disabled }: PartProps) {
  return (
    <ValueField
      host={host}
      disabled={disabled}
      input={{ 'aria-label': host.labels.value }}
      clearable={false}
      lead={(draft) => (
        <span data-recipe="control" data-variant="ghost">
          <span data-slot="icon">
            <Chip host={host} draft={draft} />
          </span>
        </span>
      )}
    />
  )
}

type PopupProps = { readonly label: string; readonly anchor?: RefObject<Element | null>; readonly children: ReactNode }

function PickerPopup({ label, anchor, children }: PopupProps) {
  const { copyTo } = useHost(ScopeContext, 'ColorPicker', 'PickerPopup')
  const popup = useRef<HTMLDivElement>(null)
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner {...(anchor ? { anchor, align: 'start' } : {})}>
        <BasePopover.Popup
          ref={composeRefs(popup, copyTo)}
          initialFocus={() => popup.current?.querySelector<HTMLElement>(AREA) ?? true}
          aria-label={label}
          data-recipe="surface"
          data-level="overlay"
          data-variant="popover"
          data-surface=""
          data-inset="card-small"
        >
          <div data-component="color-picker" data-recipe="color-picker" data-variant="panel">
            {children}
          </div>
        </BasePopover.Popup>
      </BasePopover.Positioner>
    </BasePopover.Portal>
  )
}

// ── Color picker ──────────────────────────────────────────────────────────────

export function ColorPicker({ value, defaultValue, onValueChange, onValueCommit, labels, alpha, formats, swatches, size, sliding, ref, ...look }: ColorPickerProps) {
  const rules: ColorRules = { formats: formats ?? COLOR_FORMATS, alpha: alpha ?? false }
  const [own, setOwn] = useState(defaultValue ?? '')
  const [store] = useState(() => createPickedStore(pickOrKeep(value ?? own, rules)))
  const field = useRef<HTMLDivElement>(null)
  const { text } = pickOrKeep(value ?? own, rules)
  const colors = swatches ?? []

  useLayoutEffect(() => {
    if (value === undefined) return
    const next = pickOrKeep(value, rules, store.get().shade)
    if (next.text !== store.get().text) store.set(next)
  })

  const change = (next: Picked): void => {
    const before = store.get().text
    store.set(next)
    if (next.text !== before) onValueChange?.(next.text)
  }
  const commit = (): void => {
    const shown = store.get().text
    setOwn(shown)
    onValueCommit?.(shown)
  }
  const take = (next: Picked | null): void => {
    if (!next || next.text === store.get().text) return
    change(next)
    commit()
  }
  const host: Host = { store, rules, labels, text, change, commit, take }
  const root = { ref, 'data-component': 'color-picker', 'data-recipe': 'color-picker', 'data-size': size, 'data-sliding': sliding } as const

  if (look.variant === 'panel') {
    const { name, disabled, 'aria-label': label } = look
    return (
      <div {...root} role="group" aria-label={label} data-variant="panel">
        <OwnField host={host} disabled={disabled ?? false} />
        <Pads host={host} disabled={disabled ?? false} swatches={colors} />
        {name !== undefined && <input type="hidden" name={name} value={text} disabled={disabled} />}
      </div>
    )
  }

  if (look.variant === 'button') {
    const { name, disabled, selected, onOpenChange, 'aria-label': label } = look
    return (
      <div {...root} data-variant="button">
        <Popover {...(onOpenChange ? { onOpenChange: (open: boolean) => onOpenChange(open) } : {})}>
          <PopoverTrigger aria-label={text === '' ? label : `${label}, ${text}`} aria-pressed={selected} icon={<Chip host={host} />} disabled={disabled} />
          <PickerPopup label={labels.open}>
            <OwnField host={host} disabled={false} />
            <Pads host={host} disabled={false} swatches={colors} />
          </PickerPopup>
        </Popover>
        {name !== undefined && <input type="hidden" name={name} value={text} disabled={disabled} />}
      </div>
    )
  }

  const { variant, onOpenChange, ...control } = look
  return (
    <div {...root} data-variant={variant ?? 'field'}>
      <Popover {...(onOpenChange ? { onOpenChange: (open: boolean) => onOpenChange(open) } : {})}>
        <BaseField.Control
          {...control}
          value={text}
          render={(input, { disabled }) => (
            <ValueField
              host={host}
              disabled={disabled}
              field={field}
              input={input}
              clearable
              lead={(draft) => (
                <PopoverTrigger data-slot="button" aria-label={labels.open} icon={<Chip host={host} draft={draft} />} disabled={disabled || control.readOnly} />
              )}
            />
          )}
        />
        <PickerPopup label={labels.open} anchor={field}>
          <Pads host={host} disabled={false} swatches={colors} />
        </PickerPopup>
      </Popover>
    </div>
  )
}
