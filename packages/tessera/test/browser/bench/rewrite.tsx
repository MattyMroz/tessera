import { cloneElement, Fragment, isValidElement, type ReactElement, type ReactNode } from 'react'
import { Marked, type Given, type Instance } from './marked'
import { PARTS } from './parts'

export type Draw = (element: ReactElement<Given>) => ReactElement

export type Change = (instance: Instance, draw: Draw) => ReactElement

export type Plan = { readonly change: Change; readonly isGone: (path: string) => boolean }

type OwnProps = Given & { readonly of: ReactElement<Given>; readonly path: string; readonly plan: Plan }

const WORDS: ReadonlySet<string> = new Set(['string', 'number', 'bigint', 'boolean', 'undefined'])

export function rewrite(node: ReactNode, path: string, plan: Plan): ReactNode {
  const list = toList(node)
  if (list) return list.map((one, place) => rewrite(one, `${path}.${keyOf(one) ?? place}`, plan))
  if (!isValidElement<Given>(node)) return node
  const drawn = rewriteElement(node, path, plan)
  return node.key === null ? drawn : <Fragment key={node.key}>{drawn}</Fragment>
}

function rewriteElement(node: ReactElement<Given>, path: string, plan: Plan): ReactElement | null {
  const part = PARTS.get(node.type)
  if (!part && typeof node.type === 'function') return <Own of={node} path={path} plan={plan} />
  if (part && plan.isGone(path)) return null
  const element = rewriteInside(node, path, plan)
  if (!part) return element
  const instance = { path, part, element }
  return plan.change(instance, (changed) => <Marked {...instance} element={changed} />)
}

function rewriteInside(element: ReactElement<Given>, path: string, plan: Plan): ReactElement<Given> {
  const { children, ...others } = element.props
  const props = Object.fromEntries(Object.entries(others).map(([name, value]) => [name, hasElements(value) ? rewrite(value, `${path}/${name}`, plan) : value]))
  if (!isNode(children)) return cloneElement(element, props)
  const inside = toList(children) ?? [children]
  return cloneElement(element, props, ...inside.map((one, place) => rewrite(one, `${path}.${keyOf(one) ?? place}`, plan)))
}

function Own({ of, path, plan, ...given }: OwnProps) {
  const drawn: unknown = typeof of.type === 'function' ? Reflect.apply(of.type, undefined, [{ ...of.props, ...given }]) : null
  return isNode(drawn) ? rewrite(drawn, path, plan) : null
}

function toList(node: unknown): readonly ReactNode[] | undefined {
  return Array.isArray(node) && node.every(isNode) ? node : undefined
}

function keyOf(node: ReactNode): string | null {
  return isValidElement(node) ? node.key : null
}

function isNode(value: unknown): value is ReactNode {
  return value === null || WORDS.has(typeof value) || isValidElement(value) || (Array.isArray(value) && value.every(isNode))
}

function hasElements(value: unknown): value is ReactNode {
  return isValidElement(value) || (Array.isArray(value) && value.every(isNode) && value.some(hasElements))
}
