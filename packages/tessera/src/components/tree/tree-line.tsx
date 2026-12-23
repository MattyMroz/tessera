'use client'

import ChevronRight from 'lucide-react/icons/chevron-right'
import { useId, type FocusEvent, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react'
import { comesFromControl, markOwnPopup, unmarkOwnPopup } from '../../behavior/inner-controls'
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
  const { item, level, position, siblings, isOpen } = row
  const name = useId()
  const isOff = item.disabled === true
  const press = (event: MouseEvent<HTMLElement>): void => {
    if (isOff || event.defaultPrevented || comesFromControl(event)) return
    onChoose(item.id)
    if (isOpen !== undefined) onToggle([item.id])
  }
  const enter = (event: FocusEvent<HTMLElement>): void => {
    markOwnPopup(event)
    focus.enter(item.id)
  }
  const leave = (event: FocusEvent<HTMLElement>): void => {
    unmarkOwnPopup(event)
    focus.leave()
  }
  return (
    <Row
      ref={(element: HTMLElement | null) => focus.attach(item.id, element)}
      role="treeitem"
      aria-labelledby={`${name}title ${name}end`}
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
      toggle={look.hasToggles && <Toggle isBranch={isOpen !== undefined} onPress={isOff ? undefined : () => onToggle([item.id])} />}
      icon={(isOpen ? item.iconOpen : undefined) ?? item.icon ?? (look.hasIcons && <Mark look="icon" />)}
      end={isFilled(item.end) && <span id={`${name}end`}> {item.end}</span>}
      actions={isOff ? undefined : actions}
      onClick={press}
      onKeyDown={onStroke}
      onFocus={enter}
      onBlur={leave}
    >
      <span id={`${name}title`}>{item.title}</span>
    </Row>
  )
}

type ToggleProps = { readonly isBranch: boolean; readonly onPress: (() => void) | undefined }

function Toggle({ isBranch, onPress }: ToggleProps) {
  if (!isBranch) return <Mark look="icon" />
  const press = (event: MouseEvent<HTMLElement>): void => {
    event.preventDefault()
    onPress?.()
  }
  return (
    <Mark look="icon" data-press={onPress && ''} onClick={press}>
      <ChevronRight />
    </Mark>
  )
}
