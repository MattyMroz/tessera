'use client'

import { Accordion as BaseAccordion } from '@base-ui/react/accordion'
import { createContext, useContext, type ReactNode } from 'react'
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

const LevelContext = createContext<HeadingProps['level']>(3)

export function Accordion({ multiple, openItems, defaultOpenItems, onOpenItemsChange, level, disabled, children, ...rest }: AccordionProps) {
  return (
    <BaseAccordion.Root<string>
      {...rest}
      {...BARE}
      multiple={multiple}
      value={openItems && [...openItems]}
      defaultValue={defaultOpenItems && [...defaultOpenItems]}
      onValueChange={(items) => onOpenItemsChange?.(items)}
      disabled={disabled}
      hiddenUntilFound
      render={<Rows />}
    >
      <LevelContext value={level ?? 3}>{children}</LevelContext>
    </BaseAccordion.Root>
  )
}

export function AccordionItem(props: AccordionItemProps) {
  const level = useContext(LevelContext)
  return <Section {...props} level={level} />
}
