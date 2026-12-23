import { Field } from '@mattymroz/tessera/field'
import { cloneElement, useState, type CSSProperties, type SubmitEvent } from 'react'
import { KEPT, Marked, type Given } from './marked'
import { findValueProps } from './values'

export type Standing = {
  readonly path: string
  readonly isLed?: boolean
  readonly isEmpty?: boolean
  readonly isRequired?: boolean
  readonly field?: { readonly hint?: string; readonly error?: string; readonly disabled?: boolean }
}

export const SAID: string[] = []
export const SENT: string[] = []

const REFUSED = { resets: false }
const PLACE: CSSProperties = { display: 'grid', inlineSize: 480 }
const NOTHING: Readonly<Record<string, unknown>> = { checked: false, chosenItems: [] }

export function Stand({ path, isLed, isEmpty, isRequired, field }: Standing) {
  const instance = KEPT.get(path)
  const names = instance && findValueProps(instance.part)
  const props: Given = instance?.element.props ?? {}
  const [value, setValue] = useState(names && !isEmpty ? (props[names.first] ?? props[names.led]) : undefined)
  if (!instance || !names) throw new Error(`${path} has no value`)
  const change = (next: unknown): void => {
    SAID.push(`${names.change}(${JSON.stringify(next)})`)
    if (isLed) setValue(next)
  }
  const kept = isLed ? { [names.led]: value ?? NOTHING[names.led], [names.first]: undefined } : { [names.led]: undefined, [names.first]: value }
  const setting = {
    ...(field && instance.part.props.includes('bare') && { bare: true }),
    ...('defaultOpen' in props && { defaultOpen: false }),
    ...(isRequired && { required: true }),
  }
  const thing = <Marked {...instance} element={cloneElement(instance.element, { ...kept, ...setting, [names.change]: change })} />
  return (
    <form data-bench="" style={PLACE} onSubmit={send} onReset={(event) => REFUSED.resets && event.preventDefault()}>
      {field ? (
        <Field label="The name of the field" {...field}>
          {thing}
        </Field>
      ) : (
        thing
      )}
      <button type="submit">Send</button>
      <button type="reset">Reset</button>
    </form>
  )
}

export function refuseResets(isRefused: boolean): void {
  REFUSED.resets = isRefused
}

export function readForm(): readonly (readonly [name: string, value: string])[] {
  const form = document.querySelector('form[data-bench]')
  return form instanceof HTMLFormElement ? [...new FormData(form)].map(([name, value]) => [name, typeof value === 'string' ? value : value.name]) : []
}

function send(event: SubmitEvent<HTMLFormElement>): void {
  event.preventDefault()
  SENT.push(JSON.stringify(readForm()))
}
