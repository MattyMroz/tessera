import { Input } from '@mattymroz/tessera/input'
import { cloneElement } from 'react'
import { KEPT, Marked } from './marked'
import { InnerFields, InnerForm, PageForm } from './page-form'

export type Nesting = { readonly path: string; readonly place: 'end' | 'form'; readonly hasForm?: boolean }

const CLOSED = { open: undefined, defaultOpen: false }

export function Nest({ path, place, hasForm }: Nesting) {
  const instance = KEPT.get(path)
  if (!instance) throw new Error(`${path} was never drawn`)
  const Inside = 'onSubmit' in instance.element.props ? InnerFields : InnerForm
  const inside = hasForm
    ? [
        <Inside key="inside">
          <Input label="Inner" name="inner" />
        </Inside>,
      ]
    : []
  const closed = instance.part.props.includes('defaultOpen') ? CLOSED : {}
  const thing = <Marked {...instance} element={cloneElement(instance.element, closed, ...inside)} />
  return (
    <PageForm>
      <Input label="Outer" name="outer" defaultValue="outer" end={place === 'end' ? thing : undefined} />
      {place === 'form' && thing}
    </PageForm>
  )
}
