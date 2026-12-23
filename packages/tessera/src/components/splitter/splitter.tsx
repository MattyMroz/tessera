'use client'

import { useId, type ReactNode } from 'react'
import { BARE, type NativeProps } from '../../blocks/cell/native'
import { ring } from '../../blocks/ring/ring'
import { Pane, Panes, Split, type PaneProps, type PanesProps } from '../../blocks/split/split'
import { toPercent, type PaneSide } from './splitter-share'
import { useEdge } from './use-edge'

type SplitterOwn = {
  readonly label: string
  readonly start: ReactNode
  readonly end: ReactNode
  readonly axis?: PanesProps['axis']
  readonly line?: boolean | undefined
  readonly leastStart?: PaneProps['least']
  readonly leastEnd?: PaneProps['least']
  readonly collapse?: PaneSide | undefined
  readonly value?: number | undefined
  readonly defaultValue?: number | undefined
  readonly onValueChange?: ((value: number) => void) | undefined
  readonly onValueCommit?: ((value: number) => void) | undefined
  readonly children?: undefined
}

export type SplitterProps = NativeProps<'div', SplitterOwn>

export function Splitter(props: SplitterProps) {
  const { label, start, end, axis, line, leastStart, leastEnd, collapse, value, defaultValue, onValueChange, onValueCommit, ...rest } = props
  const way = axis ?? 'row'
  const look = line ? 'line' : 'none'
  const { edge, now, laid, closed, answerKey } = useEdge({ axis: way, collapse, value, defaultValue, onValueChange, onValueCommit })
  const startId = useId()
  return (
    <Panes {...rest} {...BARE} axis={way} look={look} share={laid} closed={closed}>
      <Pane id={startId} least={leastStart}>
        {start}
      </Pane>
      <Split
        ref={edge}
        axis={way === 'row' ? 'column' : 'row'}
        look={look}
        drag
        tabIndex={-1}
        grip={
          <span
            {...ring('around')}
            role="separator"
            tabIndex={0}
            aria-label={label}
            aria-controls={startId}
            aria-orientation={way === 'row' ? 'vertical' : 'horizontal'}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={toPercent(now)}
            onKeyDown={answerKey}
          />
        }
      />
      <Pane least={leastEnd}>{end}</Pane>
    </Panes>
  )
}
