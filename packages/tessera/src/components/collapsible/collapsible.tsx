'use client'

import { Accordion as BaseAccordion } from '@base-ui/react/accordion'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Rows } from '../../blocks/row/row'
import { Section, type SectionWords } from '../accordion/section'
import type { HeadingProps } from '../heading/heading'

type CollapsibleOwn = SectionWords & {
  readonly open?: boolean | undefined
  readonly defaultOpen?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
  readonly level?: HeadingProps['level'] | undefined
  readonly disabled?: boolean | undefined
}

export type CollapsibleProps = NativeProps<'div', CollapsibleOwn>

const ONLY = 'only'

export function Collapsible({ title, icon, end, open, defaultOpen, onOpenChange, level, disabled, children, ...rest }: CollapsibleProps) {
  return (
    <BaseAccordion.Root<string>
      {...rest}
      {...BARE}
      value={open === undefined ? undefined : listOpen(open)}
      defaultValue={listOpen(defaultOpen === true)}
      onValueChange={(items) => onOpenChange?.(items.length > 0)}
      hiddenUntilFound
      render={<Rows />}
    >
      <Section value={ONLY} level={level} title={title} icon={icon} end={end} disabled={disabled}>
        {children}
      </Section>
    </BaseAccordion.Root>
  )
}

function listOpen(isOpen: boolean): string[] {
  return isOpen ? [ONLY] : []
}
