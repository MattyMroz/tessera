'use client'

import { Menu as BaseMenu } from '@base-ui/react/menu'
import { Toolbar as BaseToolbar } from '@base-ui/react/toolbar'
import { createContext, useLayoutEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type MouseEvent, type ReactElement, type ReactNode, type Ref } from 'react'
import { watchPresses } from '../../behavior/press'
import { createSingleChoice, type SingleChoice } from '../../behavior/single-choice'
import { composeRefs } from '../../parts/compose-refs'
import { ScopeContext } from '../../parts/scope'
import { useHost } from '../../parts/slot'
import type { Unstyled } from '../../parts/unstyled'
import { usePill } from '../../sliding/pill'
import { Pill, type PillVariant } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'
import { Menu, MenuContent } from '../menu/menu'
import { Text } from '../text/text'
import { Tooltip, TooltipBar, type TooltipSide } from '../tooltip/tooltip'
import { createToolInk, type ToolInk } from './toolbar-ink'

// ── Types ─────────────────────────────────────────────────────────────────────

export const TOOLBAR_VARIANTS = ['raised', 'track', 'bare'] as const

export type ToolbarVariant = (typeof TOOLBAR_VARIANTS)[number]

export const TOOLBAR_PLATES = ['quiet', 'solid'] as const

export type ToolbarPlate = (typeof TOOLBAR_PLATES)[number]

export type ToolbarOrientation = 'horizontal' | 'vertical'

export type ToolbarProps = Unstyled<BaseToolbar.Root.Props, 'aria-label' | 'orientation' | 'children'> & {
  readonly 'aria-label': string
  readonly orientation?: ToolbarOrientation
  readonly variant?: ToolbarVariant
  readonly plate?: ToolbarPlate
  readonly tooltipSide?: TooltipSide
  readonly size?: Choices['size']
  readonly sliding?: Choices['sliding']
  readonly children: ReactNode
}

export type ToolbarGroupProps = {
  readonly 'aria-label': string
  readonly value?: string
  readonly defaultValue?: string
  readonly onValueChange?: (value: string) => void
  readonly children: ReactNode
}

type ToolLook = {
  readonly label: string
  readonly icon?: ReactNode
  readonly showLabel?: boolean
  readonly shortcut?: string
}

export type ToolbarButtonProps = ToolLook & Unstyled<BaseToolbar.Button.Props, 'children' | 'aria-label' | 'nativeButton' | 'focusableWhenDisabled'>

export type ToolbarToggleProps = ToolLook & {
  readonly pressed?: boolean
  readonly defaultPressed?: boolean
  readonly onPressedChange?: (pressed: boolean) => void
  readonly disabled?: boolean
}

export type ToolbarItemProps = ToolLook & { readonly value: string; readonly disabled?: boolean }

export type ToolbarMenuProps = ToolLook & { readonly disabled?: boolean; readonly children: ReactNode }

type Bar = {
  readonly axis: 'x' | 'y'
  readonly mark: PillVariant
  readonly hold: (tool: HTMLElement | null) => void
}

type Chooser = ToolInk & { readonly choice: SingleChoice }

type ToolProps = ToolLook & Unstyled<BaseToolbar.Button.Props, 'children' | 'aria-label'> & { readonly trigger?: ReactElement }

const TOOL = "[data-slot='tool']"
const HOME = 'Home'
const END = 'End'

const SURFACES = {
  raised: { 'data-level': 'raised', 'data-surface': '' },
  track: { 'data-level': 'sunken', 'data-surface': 'track' },
  bare: { 'data-level': undefined, 'data-surface': 'bar' },
} as const satisfies Record<ToolbarVariant, object>

const MARKS: Readonly<Record<ToolbarVariant, PillVariant>> = { raised: 'active', track: 'raised', bare: 'active' }

const BarContext = createContext<Bar | null>(null)
const ChooserContext = createContext<Chooser | null>(null)

// ── Bar ───────────────────────────────────────────────────────────────────────

function focusEnd(event: KeyboardEvent<HTMLDivElement>): void {
  if (event.key !== HOME && event.key !== END) return
  const tools = [...event.currentTarget.querySelectorAll<HTMLElement>(TOOL)]
  const target = event.key === HOME ? tools[0] : tools.at(-1)
  if (!target) return
  event.preventDefault()
  target.focus()
}

export function Toolbar({ orientation, variant, plate, tooltipSide, size, sliding, children, ref, onKeyDown, ...props }: ToolbarProps) {
  const direction = orientation ?? 'horizontal'
  const axis = direction === 'vertical' ? 'y' : 'x'
  const look = variant ?? 'raised'
  const mark = plate === 'solid' ? 'solid' : MARKS[look]
  const { container, pill, select } = usePill({ axis, items: TOOL, hover: true })
  const hold = (tool: HTMLElement | null): void => select(tool, null)
  return (
    <div data-component="toolbar" data-recipe="toolbar" data-variant={look} data-plate={plate} data-size={size} data-sliding={sliding}>
      <TooltipBar orientation={direction} {...(tooltipSide ? { side: tooltipSide } : {})}>
        <BaseToolbar.Root
          {...props}
          ref={composeRefs(ref, container)}
          orientation={direction}
          onKeyDown={(event) => {
            onKeyDown?.(event)
            focusEnd(event)
          }}
          data-slot="bar"
          data-recipe="surface"
          {...SURFACES[look]}
          data-inset="inset"
          data-content="controls"
        >
          <Pill variant="hover" pill={pill} />
          <BarContext value={{ axis, mark, hold }}>{children}</BarContext>
        </BaseToolbar.Root>
      </TooltipBar>
    </div>
  )
}

export function ToolbarSeparator() {
  return <BaseToolbar.Separator data-slot="separator" />
}

// ── Tools ─────────────────────────────────────────────────────────────────────

function Tool({ label, icon, showLabel, shortcut, trigger, ref, ...props }: ToolProps) {
  const named = showLabel === true || icon == null
  const tool = (
    <BaseToolbar.Button
      {...props}
      ref={composeRefs<HTMLButtonElement>(ref, watchPresses)}
      render={trigger}
      aria-label={named ? undefined : label}
      data-recipe="control"
      data-variant="ghost"
      data-slot="tool"
      data-focus="inset"
    >
      {icon != null && (
        <span data-slot="icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {named && <span data-slot="label">{label}</span>}
    </BaseToolbar.Button>
  )
  if (named && shortcut === undefined) return tool
  return (
    <Tooltip
      content={
        <>
          {label}
          {shortcut !== undefined && (
            <>
              {' '}
              <Text variant="kbd">{shortcut}</Text>
            </>
          )}
        </>
      }
    >
      {tool}
    </Tooltip>
  )
}

export function ToolbarButton(props: ToolbarButtonProps) {
  useHost(BarContext, 'Toolbar', 'ToolbarButton')
  return <Tool {...props} />
}

export function ToolbarToggle({ pressed, defaultPressed, onPressedChange, ...look }: ToolbarToggleProps) {
  useHost(BarContext, 'Toolbar', 'ToolbarToggle')
  const [own, setOwn] = useState(defaultPressed ?? false)
  const on = pressed ?? own
  return (
    <Tool
      {...look}
      aria-pressed={on}
      onClick={() => {
        setOwn(!on)
        onPressedChange?.(!on)
      }}
    />
  )
}

// ── Choices ───────────────────────────────────────────────────────────────────

export function ToolbarGroup({ value, defaultValue, onValueChange, children, ...props }: ToolbarGroupProps) {
  const { axis, mark } = useHost(BarContext, 'Toolbar', 'ToolbarGroup')
  const [choice] = useState(() => createSingleChoice(value ?? defaultValue ?? null))
  const { container, pill, select } = usePill({ axis, items: TOOL })
  const [chooser] = useState<Chooser>(() => {
    const ink = createToolInk(axis)
    return {
      choice,
      show: (tool) => {
        select(tool, null)
        ink.show(tool)
      },
      hide: (tool) => {
        select(null, null)
        ink.hide(tool)
      },
    }
  })
  const chooses = value !== undefined || defaultValue !== undefined

  useLayoutEffect(() => {
    if (value !== undefined) choice.choose(value)
  }, [choice, value])

  if (!chooses) {
    return (
      <BaseToolbar.Group {...props} data-slot="group">
        {children}
      </BaseToolbar.Group>
    )
  }

  const choose = (event: MouseEvent<HTMLDivElement>): void => {
    const tool = event.target instanceof Element ? event.target.closest<HTMLButtonElement>(TOOL) : null
    if (!tool || tool.value === choice.value() || tool.getAttribute('aria-disabled') === 'true') return
    if (value === undefined) choice.choose(tool.value)
    onValueChange?.(tool.value)
  }

  return (
    <BaseToolbar.Group {...props} ref={container} role="radiogroup" onClick={choose} data-slot="group">
      <Pill variant={mark} pill={pill} />
      <ChooserContext value={chooser}>{children}</ChooserContext>
    </BaseToolbar.Group>
  )
}

export function ToolbarItem({ value, ...look }: ToolbarItemProps) {
  const { choice, show, hide } = useHost(ChooserContext, 'ToolbarGroup', 'ToolbarItem')
  const read = (): boolean => choice.stateOf(value) === 'chosen'
  const chosen = useSyncExternalStore(choice.subscribe, read, read)
  const tool = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    const element = tool.current
    if (!chosen || !element) return
    show(element)
    return () => hide(element)
  }, [show, hide, chosen])

  return <Tool {...look} ref={tool} value={value} role="radio" aria-checked={chosen} />
}

// ── Menus ─────────────────────────────────────────────────────────────────────

function MenuTool({ ref, ...look }: ToolLook & { readonly disabled?: boolean; readonly ref: Ref<HTMLButtonElement> }) {
  const { register } = useHost(ScopeContext, 'Toolbar', 'ToolbarMenu')
  return <Tool {...look} ref={composeRefs<HTMLButtonElement>(ref, register)} trigger={<BaseMenu.Trigger />} />
}

export function ToolbarMenu({ children, ...look }: ToolbarMenuProps) {
  const { hold } = useHost(BarContext, 'Toolbar', 'ToolbarMenu')
  const [open, setOpen] = useState(false)
  const tool = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    if (!open) return
    hold(tool.current)
    return () => hold(null)
  }, [hold, open])

  return (
    <Menu open={open} onOpenChange={setOpen}>
      <MenuTool {...look} ref={tool} />
      <MenuContent>{children}</MenuContent>
    </Menu>
  )
}
