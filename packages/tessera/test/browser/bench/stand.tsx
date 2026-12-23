import { Field } from '@mattymroz/tessera/field'
import { cloneElement, useState } from 'react'
import { KEPT, Marked, type Given } from './marked'
import { PageForm } from './page-form'
import { findValueProps } from './values'

export type Standing = {
  readonly path: string
  readonly isLed?: boolean
  readonly isEmpty?: boolean
  readonly isRequired?: boolean
  readonly hasWords?: boolean
  readonly field?: { readonly hint?: string; readonly error?: string; readonly disabled?: boolean }
}

const SAID: string[] = []
const NOTHING: Readonly<Record<string, unknown>> = { checked: false, chosenItems: [] }

export function Stand({ path, isLed, isEmpty, isRequired, hasWords, field }: Standing) {
  const instance = KEPT.get(path)
  const props: Given = instance?.element.props ?? {}
  const names = instance && findValueProps(instance.part, props)
  const [value, setValue] = useState(names && !isEmpty ? (props[names.first] ?? props[names.led]) : undefined)
  if (!instance || !names) throw new Error(`${path} has no value`)
  const change = (next: unknown): void => {
    say(names.change, next)
    if (isLed) setValue(next)
  }
  const commit = names.change.replace(/Change$/, 'Commit')
  const kept = isLed ? { [names.led]: value ?? NOTHING[names.led], [names.first]: undefined } : { [names.led]: undefined, [names.first]: value }
  const least = props['min'] ?? 0
  const setting = {
    ...(field && instance.part.props.includes('bare') && { bare: true }),
    ...('defaultOpen' in props && { defaultOpen: false }),
    ...(isRequired && { required: true }),
    ...(hasWords && instance.part.props.includes('format') && { format: (one: unknown) => (one === least ? 'Off' : String(one)) }),
    ...(instance.part.props.includes(commit) && { [commit]: (next: unknown) => say(commit, next) }),
  }
  const thing = <Marked {...instance} element={cloneElement(instance.element, { ...kept, ...setting, [names.change]: change })} />
  return (
    <PageForm>
      {field ? (
        <Field label="The name of the field" {...field}>
          {thing}
        </Field>
      ) : (
        thing
      )}
    </PageForm>
  )
}

function say(who: string, next: unknown): void {
  SAID.push(`${who}(${JSON.stringify(next)})`)
}

export function takeSaid(): readonly string[] {
  return SAID.splice(0)
}
