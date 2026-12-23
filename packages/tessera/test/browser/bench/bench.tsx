import { Group } from '@mattymroz/tessera/group'
import { Fragment, useSyncExternalStore, type ComponentType, type CSSProperties, type ReactElement } from 'react'
import { DEMOS } from 'tessera:demos'
import { CHANGES, markOf, REFS } from './changes'
import { lookInField, type InField } from './in-field'
import { findHolder, findInstances, HERE, type Instance } from './marked'
import { Nest, type Nesting } from './nest'
import { readForm, refuseResets, takeSent } from './page-form'
import { PARTS } from './parts'
import { findPoints, isShown, type Point } from './places'
import { note, takeProblems, watchProblems } from './problems'
import { rewrite, type Draw, type Plan } from './rewrite'
import { Stand, takeSaid, type Standing } from './stand'
import { canBeRequired, findControls, findValueProps, listControls, type Control } from './values'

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
  readonly focusByRef: (path: string) => boolean | undefined
  readonly remove: (path: string) => void
  readonly restore: () => void
  readonly stand: (standing: Standing) => void
  readonly nest: (nesting: Nesting) => void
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

type State = { readonly gone: ReadonlySet<string>; readonly alone?: ReactElement; readonly turn?: number }

const OFF = ":disabled, [aria-disabled='true'], [data-disabled]"
const WIDE: CSSProperties = { justifySelf: 'stretch' }

const search = new URLSearchParams(location.search)
const examples = await Promise.all((search.get('of') ?? '').split(',').map(loadExample))
const changes = (search.get('change') ?? '').split(',').flatMap((name) => CHANGES[name] ?? [])
const island = search.get('island')
const watchers = new Set<() => void>()
let state: State = { gone: new Set() }

const bench: Bench = {
  partsOf: (element) => [...PARTS.values()].filter((part) => part.element === element).map(({ name }) => name),
  list: () => [...HERE.keys()].map(describe),
  pointsOf: findPoints,
  pathsAt: (node) => (node ? findInstances(node) : []),
  focus(path) {
    HERE.get(path)?.fragment.focus()
    return holdsFocus(path)
  },
  focusByRef(path) {
    const [control, ...others] = findControls(path)
    if (!control || others.length > 0 || control.matches(OFF) || findInstances(control)[0] !== path) return undefined
    const node = REFS.get(path)
    if (node instanceof HTMLElement) node.focus()
    return holdsFocus(path)
  },
  remove: (path) => setState({ gone: new Set([...state.gone, path]) }),
  restore: () => setState({ gone: new Set() }),
  stand: (standing) => showAlone(<Stand {...standing} />),
  nest: (nesting) => showAlone(<Nest {...nesting} />),
  controlsOf: listControls,
  sentOf: (path) => readForm().flatMap(([name, value]) => (name === path || name.startsWith(`${path}.`) ? [value] : [])),
  lookInField,
  refuseResets,
  takeSaid,
  takeSent,
  note: (words) => note('the page throws', words),
  takeProblems,
}

watchProblems()
Object.assign(window, { bench })

export function Bench() {
  const { gone, alone, turn } = useSyncExternalStore(watchState, () => state)
  if (alone) return <Fragment key={turn}>{alone}</Fragment>
  const plan: Plan = { change: changeAll, isGone: (path) => gone.has(path) }
  return examples.map(({ address, Demo }) => {
    const drawn = rewrite(<Demo />, address, plan)
    if (island === null) return <Fragment key={address}>{drawn}</Fragment>
    if (search.has('plain')) return <div key={address} dir={island} style={WIDE} children={drawn} />
    return (
      <div key={address} style={WIDE}>
        <Group axis="column" align="stretch" dir={island}>
          {drawn}
        </Group>
      </div>
    )
  })
}

function holdsFocus(path: string): boolean {
  const { activeElement } = document
  return activeElement !== null && !activeElement.matches(OFF) && findInstances(activeElement).includes(path)
}

function changeAll(instance: Instance, draw: Draw): ReactElement {
  return changes.reduce<Draw>((inner, one) => (element) => one({ ...instance, element }, inner), draw)(instance.element)
}

function watchState(answer: () => void): () => void {
  watchers.add(answer)
  return () => void watchers.delete(answer)
}

function showAlone(alone: ReactElement): void {
  setState({ gone: new Set(), alone, turn: (state.turn ?? 0) + 1 })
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
    isRefOnMark: mark !== undefined && standsOn(mark, REFS.get(path)),
  }
}

function standsOn(mark: Element, node: Element | null | undefined): boolean {
  return node === mark || (node instanceof HTMLElement && mark.contains(node) && node.hasAttribute('tabindex'))
}
