import { mergeProps } from '@base-ui/react/merge-props'
import { cloneElement, Fragment, type FragmentInstance, type ReactElement } from 'react'
import type { Part } from './parts'

export type Given = Readonly<Record<string, unknown>>

export type Instance = { readonly path: string; readonly part: Part; readonly element: ReactElement<Given> }

type Here = Instance & { readonly fragment: FragmentInstance }

type MarkedProps = Given & Instance

const WHO = 'bench-who'

export const HERE = new Map<string, Here>()
export const KEPT = new Map<string, Instance>()

export function findInstances(node: Element): string[] {
  return listenTo((question) => node.dispatchEvent(question))
}

export function findHolder(path: string): string | undefined {
  return listenTo((question) => HERE.get(path)?.fragment.dispatchEvent(question)).find((holder) => holder !== path)
}

function listenTo(ask: (question: Event) => void): string[] {
  const found: string[] = []
  const answers = [...HERE].map(([path, { fragment }]) => ({ fragment, answer: () => void found.push(path) }))
  for (const { fragment, answer } of answers) fragment.addEventListener(WHO, answer)
  ask(new Event(WHO, { bubbles: true }))
  for (const { fragment, answer } of answers) fragment.removeEventListener(WHO, answer)
  return found
}

export function Marked({ path, part, element, ...given }: MarkedProps) {
  const { ref, ...own } = element.props
  const { ref: over, ...more } = given
  const props = { ...mergeProps(more, own), ref: joinRefs([ref, over]) }
  return (
    <Fragment
      ref={(fragment) => {
        if (fragment) HERE.set(path, { path, part, element, fragment })
        KEPT.set(path, { path, part, element })
        return () => void HERE.delete(path)
      }}
    >
      {cloneElement(element, props)}
    </Fragment>
  )
}

function joinRefs(refs: readonly unknown[]): ((node: Element | null) => () => void) | undefined {
  const given = refs.filter((ref) => ref !== undefined && ref !== null)
  if (given.length === 0) return undefined
  return (node) => {
    const undo = given.map((ref) => hand(ref, node))
    return () => undo.forEach((one) => one())
  }
}

function hand(ref: unknown, node: Element | null): () => void {
  if (typeof ref !== 'function') {
    if (typeof ref === 'object' && ref !== null) Reflect.set(ref, 'current', node)
    return () => hand(ref, null)
  }
  const undo: unknown = Reflect.apply(ref, undefined, [node])
  return () => void (typeof undo === 'function' ? Reflect.apply(undo, undefined, []) : Reflect.apply(ref, undefined, [null]))
}
