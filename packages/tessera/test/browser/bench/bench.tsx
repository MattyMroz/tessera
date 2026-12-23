import { useSyncExternalStore, type ComponentType, type ReactElement } from 'react'
import { DEMOS } from 'tessera:demos'
import { CHANGES, markOf, REFS } from './changes'
import { lookInField, type InField } from './in-field'
import { findHolder, findInstances, HERE, type Instance } from './marked'
import { PARTS } from './parts'
import { findPoints, isShown, type Point } from './places'
import { note, takeProblems, watchProblems } from './problems'
import { rewrite, type Draw, type Plan } from './rewrite'
import { readForm, refuseResets, SAID, SENT, Stand, type Standing } from './stand'
import { canBeRequired, findValueProps, listControls, type Control } from './values'

export type Seen = {
  readonly path: string
  readonly element: string
  readonly name: string
  readonly kind: string
  readonly holder: string | undefined
  readonly hasValue: boolean
  readonly canBeRequired: boolean
  readonly isShown: boolean
  readonly marks: number
  readonly isRefOnMark: boolean
}

export type Bench = {
  readonly partsOf: (element: string) => readonly string[]
  readonly list: () => readonly Seen[]
  readonly pointsOf: (path: string) => readonly Point[]
  readonly pathsAt: (node: Element | null) => readonly string[]
  readonly focus: (path: string) => boolean
  readonly remove: (path: string) => void
  readonly restore: () => void
  readonly stand: (standing: Standing) => void
  readonly controlsOf: (path: string) => readonly Control[]
  readonly sentOf: (path: string) => readonly string[]
  readonly lookInField: (path: string) => InField
  readonly refuseResets: (isRefused: boolean) => void
  readonly takeSaid: () => readonly string[]
  readonly takeSent: () => readonly string[]
  readonly note: (words: string) => void
  readonly takeProblems: () => string[]
}

type Example = { readonly address: string; readonly Demo: ComponentType }

type State = { readonly gone: ReadonlySet<string>; readonly standing?: Standing; readonly turn?: number }

const OFF = ":disabled, [aria-disabled='true'], [data-disabled]"

const search = new URLSearchParams(location.search)
const examples = await Promise.all((search.get('of') ?? '').split(',').map(loadExample))
const changes = (search.get('change') ?? '').split(',').flatMap((name) => CHANGES[name] ?? [])
const watchers = new Set<() => void>()
let state: State = { gone: new Set() }

const bench: Bench = {
  partsOf: (element) => [...PARTS.values()].filter((part) => part.element === element).map(({ name }) => name),
  list: () => [...HERE.keys()].map(describe),
  pointsOf: findPoints,
  pathsAt: (node) => (node ? findInstances(node) : []),
  focus(path) {
    HERE.get(path)?.fragment.focus()
    const { activeElement } = document
    return activeElement !== null && !activeElement.matches(OFF) && findInstances(activeElement).includes(path)
  },
  remove: (path) => setState({ gone: new Set([...state.gone, path]) }),
  restore: () => setState({ gone: new Set() }),
  stand: (standing) => setState({ gone: new Set(), standing, turn: (state.turn ?? 0) + 1 }),
  controlsOf: listControls,
  sentOf: (path) => readForm().flatMap(([name, value]) => (name === path || name.startsWith(`${path}.`) ? [value] : [])),
  lookInField,
  refuseResets,
  takeSaid: () => SAID.splice(0),
  takeSent: () => SENT.splice(0),
  note: (words) => note('the page throws', words),
  takeProblems,
}

watchProblems()
Object.assign(window, { bench })

export function Bench() {
  const { gone, standing, turn } = useSyncExternalStore(watchState, () => state)
  if (standing) return <Stand key={turn} {...standing} />
  const plan: Plan = { change: changeAll, isGone: (path) => gone.has(path) }
  return examples.map(({ address, Demo }) => <section key={address}>{rewrite(<Demo />, address, plan)}</section>)
}

function changeAll(instance: Instance, draw: Draw): ReactElement {
  return changes.reduce<Draw>((inner, one) => (element) => one({ ...instance, element }, inner), draw)(instance.element)
}

function watchState(answer: () => void): () => void {
  watchers.add(answer)
  return () => void watchers.delete(answer)
}

function setState(next: State): void {
  state = next
  for (const answer of watchers) answer()
}

async function loadExample(address: string): Promise<Example> {
  const [element = '', example = ''] = address.split('/')
  const Demo = (await DEMOS[element]?.())?.[example]
  if (!Demo) throw new Error(`There is no example ${address}`)
  return { address, Demo }
}

function describe(path: string): Seen {
  const here = HERE.get(path)
  const [mark, ...others] = document.querySelectorAll(`[${markOf(path)}]`)
  return {
    path,
    element: here?.part.element ?? '',
    name: here?.part.name ?? '',
    kind: [here?.part.name, ...Object.keys(here?.element.props ?? {})].join(' '),
    holder: findHolder(path),
    hasValue: here !== undefined && findValueProps(here.part) !== undefined,
    canBeRequired: here !== undefined && canBeRequired(path, here.part),
    isShown: isShown(path),
    marks: mark ? 1 + others.length : 0,
    isRefOnMark: mark !== undefined && REFS.get(path) === mark,
  }
}
