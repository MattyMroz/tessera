'use client'

import ChevronRight from 'lucide-react/icons/chevron-right'
import { useId, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react'
import { comesFromControl } from '../../behavior/inner-controls'
import { isFilled } from '../../blocks/cell/native'
import { Mark } from '../../blocks/mark/mark'
import { Row } from '../../blocks/row/row'
import type { TreeRow } from './tree-rows'
import type { TreeFocus } from './use-tree-focus'

type TreeLineProps = {
  readonly row: TreeRow
  readonly look: { readonly hasToggles: boolean; readonly hasIcons: boolean }
  readonly isChosen: boolean
  readonly isStop: boolean
  readonly actions: ReactNode
  readonly focus: TreeFocus
  readonly onStroke: (event: KeyboardEvent<HTMLElement>) => void
  readonly onChoose: (id: string) => void
  readonly onToggle: (ids: readonly string[]) => void
}

export function TreeLine({ row, look, isChosen, isStop, actions, focus, onStroke, onChoose, onToggle }: TreeLineProps) {
  const { id, item, level, position, siblings, isOpen } = row
  const [title, end] = [useId(), useId()]
  const isOff = item.disabled === true
  const press = (event: MouseEvent<HTMLElement>): void => {
    if (isOff || comesFromControl(event)) return
    onChoose(id)
    if (isOpen !== undefined) onToggle([id])
  }
  return (
    <Row
      ref={(element: HTMLElement | null) => focus.attach(id, element)}
      role="treeitem"
      aria-labelledby={isFilled(item.end) ? `${title} ${end}` : title}
      aria-level={level + 1}
      aria-posinset={position}
      aria-setsize={siblings}
      aria-expanded={isOpen}
      aria-selected={isChosen}
      aria-disabled={isOff ? true : undefined}
      tabIndex={isOff ? undefined : isStop ? 0 : -1}
      data-press=""
      level={level}
      branches={level > 0 && Array.from({ length: level }, (_, index) => <span key={index} />)}
      toggle={look.hasToggles && <Toggle isBranch={isOpen !== undefined} onPress={isOff ? undefined : () => onToggle([id])} />}
      icon={(isOpen ? item.iconOpen : undefined) ?? item.icon ?? (look.hasIcons && <Mark look="icon" />)}
      end={isFilled(item.end) && <span id={end}> {item.end}</span>}
      actions={isOff ? undefined : actions}
      onClick={press}
      onKeyDown={onStroke}
      onFocus={(event) => focus.enter(id, event)}
      onBlur={focus.leave}
    >
      <span id={title}>{item.title}</span>
    </Row>
  )
}

type ToggleProps = { readonly isBranch: boolean; readonly onPress: (() => void) | undefined }

function Toggle({ isBranch, onPress }: ToggleProps) {
  const chevron = <Mark look="icon">{isBranch && <ChevronRight />}</Mark>
  if (!isBranch || !onPress) return chevron
  return (
    <Mark look="icon" data-press="" onClick={onPress}>
      {chevron}
    </Mark>
  )
}
