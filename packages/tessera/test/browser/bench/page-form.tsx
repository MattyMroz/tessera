import type { CSSProperties, ReactNode, SubmitEvent, SyntheticEvent } from 'react'

const SENT: string[] = []
const REFUSED = { resets: false }
const PLACE: CSSProperties = { display: 'grid', inlineSize: 480 }

export function PageForm({ children }: { readonly children: ReactNode }) {
  return (
    <form data-bench="" style={PLACE} onSubmit={send} onReset={reset}>
      {children}
      <button type="submit">Send</button>
      <button type="reset">Reset</button>
    </form>
  )
}

export function InnerForm({ children }: { readonly children: ReactNode }) {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <InnerFields>{children}</InnerFields>
    </form>
  )
}

export function InnerFields({ children }: { readonly children: ReactNode }) {
  return (
    <>
      {children}
      <button type="submit">Send inside</button>
      <button type="reset">Reset inside</button>
    </>
  )
}

export function refuseResets(isRefused: boolean): void {
  REFUSED.resets = isRefused
}

export function takeSent(): readonly string[] {
  return SENT.splice(0)
}

export function readForm(): readonly (readonly [name: string, value: string])[] {
  const form = document.querySelector('form[data-bench]')
  return form instanceof HTMLFormElement ? [...new FormData(form)].map(([name, value]) => [name, typeof value === 'string' ? value : value.name]) : []
}

function send(event: SubmitEvent<HTMLFormElement>): void {
  event.preventDefault()
  SENT.push(JSON.stringify(readForm()))
}

function reset(event: SyntheticEvent<HTMLFormElement>): void {
  if (REFUSED.resets) event.preventDefault()
  if (event.target !== event.currentTarget) SENT.push('a reset from inside')
}
