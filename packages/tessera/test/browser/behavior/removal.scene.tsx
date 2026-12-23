import { StrictMode, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { createRoot } from 'react-dom/client'
import { keepFocusAfterRemoval } from '../../../src/behavior/focus-after-removal'

type RowProps = { readonly name: string; readonly disabled: boolean; readonly onRemove: () => void }

const NAMES = ['one', 'two', 'three', 'four', 'five']

function Row({ name, disabled, onRemove }: RowProps) {
  const press = ({ key }: KeyboardEvent): void => {
    if (key === 'Delete') onRemove()
  }
  return (
    <div data-row={name} data-disabled={disabled ? '' : undefined}>
      <button type="button" disabled={disabled} onKeyDown={press}>
        {name}
      </button>
      <button type="button" disabled={disabled} aria-label={`Remove ${name}`} onClick={onRemove}>
        ×
      </button>
    </div>
  )
}

function Scene() {
  const [names, setNames] = useState(NAMES)
  const list = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  useLayoutEffect(() => (list.current ? keepFocusAfterRemoval(list.current, { whenEmpty: () => input.current }) : undefined), [])
  const remove = (gone: readonly string[]): void => setNames(names.filter((name) => !gone.includes(name)))
  const [first, ...others] = NAMES
  const draw = (wanted: readonly (string | undefined)[]) =>
    names.filter((name) => wanted.includes(name)).map((name) => <Row key={name} name={name} disabled={name === 'three'} onRemove={() => remove([name])} />)
  return (
    <div role="dialog" aria-label="Dialog" tabIndex={-1}>
      <div ref={list} id="list">
        {draw([first])}
        <p>Title</p>
        <div role="group" aria-label="Rest">
          {draw(others)}
        </div>
      </div>
      <input ref={input} aria-label="New" />
      <button type="button" onClick={() => setNames([])}>
        Clear
      </button>
      <button type="button" onClick={() => setNames(names.toReversed())}>
        Turn round
      </button>
    </div>
  )
}

const root = document.createElement('div')
document.body.append(root)
createRoot(root).render(
  <StrictMode>
    <Scene />
  </StrictMode>,
)
