'use client'

import { createContext, useContext, type ReactNode } from 'react'
import { useControlled } from '../../behavior/controlled'
import { OffScope } from '../../behavior/off-scope'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Rows } from '../../blocks/row/row'
import type { HeadingProps } from '../heading/heading'
import { Section, type SectionWords } from './section'

type AccordionOwn = {
  readonly multiple?: boolean | undefined
  readonly openItems?: readonly string[] | undefined
  readonly defaultOpenItems?: readonly string[] | undefined
  readonly onOpenItemsChange?: ((items: readonly string[]) => void) | undefined
  readonly level?: HeadingProps['level'] | undefined
  readonly disabled?: boolean | undefined
  readonly children: ReactNode
}

export type AccordionProps = NativeProps<'div', AccordionOwn>

type AccordionItemOwn = SectionWords & { readonly value: string; readonly disabled?: boolean | undefined }

export type AccordionItemProps = NativeProps<'div', AccordionItemOwn>

type Sections = { readonly open: readonly string[]; readonly level: HeadingProps['level']; readonly onTurn: (value: string) => void }

const NONE: readonly string[] = []

const SectionsContext = createContext<Sections | undefined>(undefined)

export function Accordion({ multiple, openItems, defaultOpenItems, onOpenItemsChange, level, disabled, children, ...rest }: AccordionProps) {
  const [open, setOpen] = useControlled(openItems, defaultOpenItems ?? NONE, onOpenItemsChange)
  const turn = (value: string): void => {
    const others = multiple ? open.filter((one) => one !== value) : NONE
    setOpen(open.includes(value) ? others : [...others, value])
  }
  return (
    <Rows {...rest} {...BARE}>
      <SectionsContext value={{ open, level: level ?? 3, onTurn: turn }}>
        <OffScope disabled={disabled}>{children}</OffScope>
      </SectionsContext>
    </Rows>
  )
}

export function AccordionItem({ value, ...rest }: AccordionItemProps) {
  const sections = useContext(SectionsContext)
  if (!sections) throw new Error('AccordionItem stands in an Accordion')
  const { open, level, onTurn } = sections
  return <Section {...rest} level={level} isOpen={open.includes(value)} onTurn={() => onTurn(value)} />
}
