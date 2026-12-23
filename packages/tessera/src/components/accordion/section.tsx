'use client'

import ChevronDown from 'lucide-react/icons/chevron-down'
import { useId, type ReactNode } from 'react'
import { useOff } from '../../behavior/off-scope'
import { BARE, flag, type NativeProps } from '../../blocks/cell/native'
import { Mark } from '../../blocks/mark/mark'
import { Row, ROW_PANEL, RowGroup, RowSection } from '../../blocks/row/row'
import { Text } from '../../blocks/text/text'
import type { HeadingProps } from '../heading/heading'
import { usePanel } from './use-panel'

export type SectionWords = {
  readonly title: ReactNode
  readonly icon?: ReactNode
  readonly end?: ReactNode
  readonly children: ReactNode
}

type SectionOwn = SectionWords & {
  readonly level: HeadingProps['level'] | undefined
  readonly isOpen: boolean
  readonly disabled?: boolean | undefined
  readonly onTurn: () => void
}

type SectionProps = NativeProps<'div', SectionOwn>

export function Section({ level, title, icon, end, isOpen, disabled, onTurn, children, ...rest }: SectionProps) {
  const isOff = useOff(disabled)
  const [titleId, panelId] = [useId(), useId()]
  const { opener, panel } = usePanel(isOpen, isOff ? undefined : onTurn)
  const chevron = (
    <Mark look="icon">
      <ChevronDown />
    </Mark>
  )
  const content = (
    <div {...ROW_PANEL} ref={panel} id={panelId} role="region" aria-labelledby={titleId} hidden={!isOpen} data-open={flag(isOpen)}>
      {typeof children === 'string' ? (
        <Text as="p" quiet>
          {children}
        </Text>
      ) : (
        children
      )}
    </div>
  )
  return (
    <RowSection {...rest} {...BARE} panel={content}>
      <RowGroup as={level === undefined ? 'div' : `h${level}`}>
        <Row
          ref={opener}
          as="button"
          type="button"
          id={titleId}
          lines="many"
          icon={icon}
          end={end}
          toggle={chevron}
          data-press=""
          tabIndex={0}
          aria-expanded={isOpen}
          aria-controls={panelId}
          disabled={isOff}
          onClick={onTurn}
        >
          {title}
        </Row>
      </RowGroup>
    </RowSection>
  )
}
