import { findInstances } from './marked'
import { findControls } from './values'

export type InField = {
  readonly column: number
  readonly width: number
  readonly isAsWideAsWords: boolean
  readonly hasFocus: boolean
  readonly isInvalid: boolean
  readonly isRed: boolean | undefined
  readonly described: string
  readonly error: string
}

const FIELD = "form[data-bench] [data-block='field']"
const AS_WIDE_AS_WORDS = "[data-block='box']:not([data-look='field']), [data-block='mark'], [data-block='track']:is([data-hug], [data-look='none'])"
const PLATE = "[data-block='box'][data-look='field']"

export function lookInField(path: string): InField {
  const slot = document.querySelector(`${FIELD} > [data-slot='control']`)
  const thing = slot?.firstElementChild
  const around = findControls(path).map((control) => listAround(control, path))
  const descriptions = around.map((nodes) => nodes.map(readDescription).join(' ').trim())
  return {
    column: slot?.getBoundingClientRect().width ?? 0,
    width: thing?.getBoundingClientRect().width ?? 0,
    isAsWideAsWords: thing?.matches(AS_WIDE_AS_WORDS) === true,
    hasFocus: document.activeElement !== null && findInstances(document.activeElement).includes(path),
    isInvalid: around.length > 0 && around.every((nodes) => nodes.some((node) => node.getAttribute('aria-invalid') === 'true')),
    isRed: readRed(path),
    described: descriptions.toSorted((one, other) => one.length - other.length)[0] ?? '',
    error: document.querySelector(`${FIELD} > [data-slot='error']`)?.textContent ?? '',
  }
}

function listAround(control: Element, path: string): Element[] {
  const nodes: Element[] = []
  for (let node: Element | null = control; node && findInstances(node).includes(path); node = node.parentElement) nodes.push(node)
  return nodes
}

function readDescription(node: Element): string {
  const ids = node.getAttribute('aria-describedby')?.split(' ') ?? []
  return ids.map((id) => document.getElementById(id)?.textContent ?? '').join(' ')
}

function readRed(path: string): boolean | undefined {
  const plates = [...document.querySelectorAll(PLATE)].filter((plate) => findInstances(plate).includes(path))
  if (plates.length === 0) return undefined
  return plates.every((plate) => {
    const edge = plate.querySelector("[data-ring='edge']")
    const probe = plate.appendChild(document.createElement('i'))
    probe.style.setProperty('color', 'var(--ts-color-danger)')
    const { color } = getComputedStyle(probe)
    probe.remove()
    return edge !== null && getComputedStyle(edge).boxShadow.includes(color)
  })
}
