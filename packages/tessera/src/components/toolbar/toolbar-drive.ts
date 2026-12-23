import type { KeyboardEvent } from 'react'

const TOOL = 'button'
const ENDS = { Home: 0, End: -1 } as const

export function focusEnd(event: KeyboardEvent<HTMLElement>): void {
  const { key, currentTarget, target } = event
  if ((key !== 'Home' && key !== 'End') || !(target instanceof Node && currentTarget.contains(target))) return
  const tools = [...currentTarget.querySelectorAll<HTMLElement>(TOOL)].filter((tool) => tool.checkVisibility())
  event.preventDefault()
  tools.at(ENDS[key])?.focus()
}
