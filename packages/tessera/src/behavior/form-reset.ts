import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { flushSync } from 'react-dom'
import { useControlled, type Controlled } from './controlled'
import { sharePageWatch } from './page-watch'
import { listControls } from './things'

type Place = RefObject<HTMLElement | null>

type Answer = { readonly place: Place; readonly run: () => void }

const STALE = '[data-invalid]'

const answers = new Set<Answer>()

const watchResets = sharePageWatch((page: Document) => {
  const listening = new AbortController()
  const wait = (event: Event): void => {
    setTimeout(() => {
      if (!event.defaultPrevented && event.target instanceof HTMLFormElement) answerReset(event.target)
    })
  }
  page.addEventListener('reset', wait, { capture: true, signal: listening.signal })
  return () => listening.abort()
})

export function useFormReset(place: Place, onReset: () => void): void {
  const run = useEffectEvent(onReset)
  useEffect(() => {
    const answer = { place, run: () => run() }
    const stop = watchResets(place.current?.ownerDocument ?? document)
    answers.add(answer)
    return () => {
      answers.delete(answer)
      stop()
    }
  }, [place])
}

export function useFormValue<Value>(place: Place, value: Value | undefined, initial: Value, onChange: ((value: Value) => void) | undefined): Controlled<Value> {
  const [shown, change, restore] = useControlled(value, initial, onChange)
  useFormReset(place, restore)
  return [shown, change, restore]
}

export function useFormTurn(place: Place): number {
  const [turn, setTurn] = useState(0)
  const focused = useRef(-1)
  useFormReset(place, () => {
    if (!place.current?.matches(STALE)) return
    focused.current = listControls(place.current).findIndex((control) => control === control.ownerDocument.activeElement)
    setTurn(turn + 1)
  })
  useLayoutEffect(() => {
    if (place.current && focused.current >= 0) listControls(place.current)[focused.current]?.focus()
    focused.current = -1
  }, [place, turn])
  return turn
}

function answerReset(form: HTMLFormElement): void {
  flushSync(() => {
    for (const { place, run } of answers) if (findForm(place.current) === form) run()
  })
  for (const field of form.elements) matchWhatIsSeen(field)
}

function findForm(place: HTMLElement | null): HTMLFormElement | null {
  const field = place?.matches('input') ? place : place?.querySelector('input')
  return field instanceof HTMLInputElement ? field.form : (place?.closest('form') ?? null)
}

function matchWhatIsSeen(field: Element): void {
  const seen = field.previousElementSibling?.getAttribute('aria-checked')
  if (field instanceof HTMLInputElement && (seen === 'true' || seen === 'false')) field.checked = seen === 'true'
}
