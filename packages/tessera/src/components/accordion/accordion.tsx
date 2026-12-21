'use client'

import { Accordion as BaseAccordion } from '@base-ui/react/accordion'
import ChevronDown from 'lucide-react/icons/chevron-down'
import { createContext, useLayoutEffect, useState, type ReactNode } from 'react'
import { composeRefs } from '../../parts/compose-refs'
import { useHost } from '../../parts/slot'
import type { Unstyled } from '../../parts/unstyled'
import { usePill } from '../../sliding/pill'
import { Pill } from '../../sliding/pill-element'
import type { Choices } from '../../theme/theme'
import type { HeadingLevel } from '../heading/heading'

// ── Types ─────────────────────────────────────────────────────────────────────

export const ACCORDION_VARIANTS = ['plain', 'lines', 'card'] as const

export type AccordionVariant = (typeof ACCORDION_VARIANTS)[number]

export type AccordionProps = Unstyled<
  BaseAccordion.Root.Props<string>,
  'value' | 'defaultValue' | 'onValueChange' | 'orientation' | 'loopFocus' | 'children'
> & {
  readonly value?: readonly string[]
  readonly defaultValue?: readonly string[]
  readonly onValueChange?: (value: string[]) => void
  readonly level: HeadingLevel
  readonly variant?: AccordionVariant
  readonly size?: Choices['size']
  readonly sliding?: Choices['sliding']
  readonly children: ReactNode
}

export type AccordionItemProps = {
  readonly value: string
  readonly title: ReactNode
  readonly icon?: ReactNode
  readonly trail?: ReactNode
  readonly disabled?: boolean
  readonly children: ReactNode
}

const TRIGGER = "[data-slot='trigger']"
const NOTHING: readonly string[] = []

const LevelContext = createContext<HeadingLevel | null>(null)

// ── Parts ─────────────────────────────────────────────────────────────────────

export function Accordion({ value, defaultValue, onValueChange, level, variant, size, sliding, children, ref, ...props }: AccordionProps) {
  const [own, setOwn] = useState(defaultValue ?? NOTHING)
  const { container, pill, select } = usePill({ axis: 'y', items: TRIGGER, hover: true, focus: true })
  const open = value ?? own
  const card = variant === 'card'

  useLayoutEffect(() => {
    const carryHighlight = (): void => select(null, null)
    queueMicrotask(carryHighlight)
  }, [select, open])

  return (
    <BaseAccordion.Root<string>
      {...props}
      ref={composeRefs(ref, container)}
      value={[...open]}
      onValueChange={(next) => {
        setOwn(next)
        onValueChange?.(next)
      }}
      data-component="accordion"
      data-variant={variant ?? 'plain'}
      data-recipe={card ? 'surface' : undefined}
      data-level={card ? 'raised' : undefined}
      data-surface={card ? '' : undefined}
      data-inset={card ? 'inset' : undefined}
      data-content={card ? 'controls' : undefined}
      data-size={size}
      data-sliding={sliding}
    >
      <Pill variant="hover" pill={pill} />
      <LevelContext value={level}>{children}</LevelContext>
    </BaseAccordion.Root>
  )
}

export function AccordionItem({ value, title, icon, trail, disabled, children }: AccordionItemProps) {
  const level = useHost(LevelContext, 'Accordion', 'AccordionItem')
  const Title = `h${level}` as const
  return (
    <BaseAccordion.Item value={value} disabled={disabled ?? false} data-recipe="accordion">
      <BaseAccordion.Header render={<Title />} data-slot="header">
        <BaseAccordion.Trigger data-recipe="row" data-slot="trigger" data-focus="inset">
          {icon != null && <span data-slot="icon">{icon}</span>}
          <span data-slot="label">{title}</span>
          {trail != null && <span data-slot="trail">{trail}</span>}
          <span data-slot="icon">
            <ChevronDown />
          </span>
        </BaseAccordion.Trigger>
      </BaseAccordion.Header>
      <BaseAccordion.Panel data-slot="panel">{children}</BaseAccordion.Panel>
    </BaseAccordion.Item>
  )
}
