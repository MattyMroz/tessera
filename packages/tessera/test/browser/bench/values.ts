import { findInstances, type Given } from './marked'
import type { Part } from './parts'
import type { Point } from './places'

export type ValueProps = { readonly first: string; readonly led: string; readonly change: string }

export type Control = {
  readonly role: string
  readonly state: string
  readonly isOff: boolean
  readonly point: Point
}

const FIRST = /^default(?!Open)(\w)(\w*)$/
const OFF = ":disabled, [aria-disabled='true'], [data-disabled]"
const TYPED = "input:not([type='hidden'], [aria-hidden='true']), textarea"
const ROLES = ['checkbox', 'switch', 'radio', 'slider', 'spinbutton', 'combobox', 'listbox'].map((role) => `[role='${role}']`)
const CONTROLS = [TYPED, ...ROLES].join(', ')

export function findValueProps({ props }: Part, given: Given): ValueProps | undefined {
  const known = props.flatMap((name) => {
    const [, letter = '', rest = ''] = FIRST.exec(name) ?? []
    return letter ? [{ first: name, led: `${letter.toLowerCase()}${rest}`, change: `on${letter}${rest}Change` }] : []
  })
  return known.find(({ first, led }) => given[first] !== undefined || given[led] !== undefined) ?? known[0]
}

export function findControls(path: string): Element[] {
  return [...document.querySelectorAll(CONTROLS)].filter((node) => node.checkVisibility() && findInstances(node).includes(path))
}

export function canBeSent(path: string, { props }: Part): boolean {
  return props.includes('name') || findControls(path).some((node) => node.matches(TYPED))
}

export function canBeRequired(path: string, { props }: Part): boolean {
  const typed = findControls(path).filter((node) => node.matches(TYPED))
  return typed.length > 0 ? typed.some((node) => node.matches(':read-write')) : props.includes('required')
}

export function listControls(path: string): Control[] {
  return findControls(path).map((node) => {
    const { x, y, width, height } = node.getBoundingClientRect()
    return { role: node.getAttribute('role') ?? 'textbox', state: readState(node), isOff: node.matches(OFF), point: [x + width / 2, y + height / 2] }
  })
}

function readState(node: Element): string {
  if (node instanceof HTMLInputElement || node instanceof HTMLTextAreaElement) return node.value
  return node.getAttribute('aria-checked') ?? node.getAttribute('aria-valuenow') ?? node.textContent?.trim() ?? ''
}
