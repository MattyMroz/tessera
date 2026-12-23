'use client'

import { Accordion as BaseAccordion } from '@base-ui/react/accordion'
import ChevronDown from 'lucide-react/icons/chevron-down'
import type { ReactNode } from 'react'
import { PRESSED } from '../../blocks/cell/cell'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { Mark } from '../../blocks/mark/mark'
import { Row, ROW_PANEL, RowGroup, RowSection } from '../../blocks/row/row'
import { Text } from '../../blocks/text/text'
import { isWords } from '../../blocks/text/words'
import type { HeadingProps } from '../heading/heading'

export type SectionWords = {
  readonly title: ReactNode
  readonly icon?: ReactNode
  readonly end?: ReactNode
  readonly children: ReactNode
}

type SectionOwn = SectionWords & { readonly value: string; readonly level: HeadingProps['level'] | undefined; readonly disabled?: boolean | undefined }

type SectionProps = NativeProps<'div', SectionOwn>

export function Section({ value, level, title, icon, end, disabled, children, ...rest }: SectionProps) {
  const chevron = (
    <Mark look="icon">
      <ChevronDown />
    </Mark>
  )
  const panel = (
    <BaseAccordion.Panel {...ROW_PANEL}>
      {isWords(children) ? (
        <Text as="p" quiet>
          {children}
        </Text>
      ) : (
        children
      )}
    </BaseAccordion.Panel>
  )
  return (
    <BaseAccordion.Item {...rest} {...BARE} value={value} disabled={disabled === true} render={<RowSection panel={panel} />}>
      <BaseAccordion.Header render={<RowGroup as={level === undefined ? 'div' : `h${level}`} />}>
        <BaseAccordion.Trigger render={<Row as="button" lines="many" icon={icon} end={end} toggle={chevron} {...PRESSED} />}>{title}</BaseAccordion.Trigger>
      </BaseAccordion.Header>
    </BaseAccordion.Item>
  )
}
