import { StrictMode, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { keepFocusAfterRemoval } from '../../../src/behavior/focus-after-removal'

type RowProps = { readonly name: string; readonly disabled: boolean; readonly onRemove: () => void; readonly onReplace: () => void }

const NAMES = ['one', 'two', 'three', 'four', 'five']

function Row({ name, disabled, onRemove, onReplace }: RowProps) {
  const press = ({ key }: KeyboardEvent): void => {
    if (key === 'Delete') onRemove()
    if (key === 'Insert') onReplace()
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
  const [isFollowed, setFollowed] = useState(document.documentElement.dataset.late === undefined)
  useLayoutEffect(() => {
    if (!isFollowed || !list.current) return undefined
    return keepFocusAfterRemoval(list.current, { whenEmpty: () => input.current })
  }, [isFollowed])
  const remove = (gone: readonly string[]): void => setNames(names.filter((name) => !gone.includes(name)))
  const replace = (name: string): void => {
    flushSync(() => remove([name]))
    input.current?.focus()
  }
  const [first, ...others] = NAMES
  const draw = (wanted: readonly (string | undefined)[]) =>
    names
      .filter((name) => wanted.includes(name))
      .map((name) => <Row key={name} name={name} disabled={name === 'three'} onRemove={() => remove([name])} onReplace={() => replace(name)} />)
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
      <button type="button" onClick={() => setFollowed(true)}>
        Follow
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
