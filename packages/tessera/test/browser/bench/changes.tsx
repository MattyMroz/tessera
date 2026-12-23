import { Tooltip } from '@mattymroz/tessera/tooltip'
import { cloneElement, type ReactElement } from 'react'
import type { Instance } from './marked'
import type { Change, Draw } from './rewrite'
import { findValueProps } from './values'

export const REFS = new Map<string, Element | null>()

const PLACES = new Map<string, number>()
const TRIGGER = '/trigger'

export const CHANGES: Readonly<Record<string, Change>> = { names, pass, tip, 'trigger-tip': tipTrigger }

export function markOf(path: string): string {
  const place = PLACES.get(path) ?? PLACES.size
  PLACES.set(path, place)
  return `data-given-${place}`
}

function names({ element, part, path }: Instance, draw: Draw): ReactElement {
  return draw(findValueProps(part, element.props) ? cloneElement(element, { name: path }) : element)
}

function pass({ element, path }: Instance, draw: Draw): ReactElement {
  const ref = (node: Element | null): void => void REFS.set(path, node)
  return draw(cloneElement(element, { [markOf(path)]: '', ref }))
}

function tip({ element, part, path }: Instance, draw: Draw): ReactElement {
  if (part.name === Tooltip.name || path.endsWith(TRIGGER)) return draw(element)
  return <Tooltip label={path}>{draw(element)}</Tooltip>
}

function tipTrigger({ element, path }: Instance, draw: Draw): ReactElement {
  return path.endsWith(TRIGGER) ? <Tooltip label={path}>{draw(element)}</Tooltip> : draw(element)
}
