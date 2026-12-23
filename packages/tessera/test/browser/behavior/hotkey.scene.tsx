import { StrictMode, useState, type KeyboardEvent } from 'react'
import { createRoot } from 'react-dom/client'
import { listCaps, sayHotkey, writeAriaHotkey } from '../../../src/behavior/hotkey/caps'
import { findTaken } from '../../../src/behavior/hotkey/chord'
import { listHotkeys, useHotkey, useSystem } from '../../../src/behavior/hotkey/hotkey'
import { recordHotkey } from '../../../src/behavior/hotkey/press'

type Say = (text: string) => void

function Dialog({ say }: { readonly say: Say }) {
  useHotkey('Mod+K', () => say('dialog'))
  return <p>Dialog</p>
}

function Recorder() {
  const system = useSystem()
  const [hotkey, setHotkey] = useState('')
  const [isTaken, setTaken] = useState(false)
  const record = (event: KeyboardEvent): void => {
    event.preventDefault()
    const next = recordHotkey(event.nativeEvent, system)
    if (next === undefined) return
    setHotkey(next)
    setTaken(findTaken(next, listHotkeys(document), system) !== undefined)
  }
  return (
    <div>
      <input id="recorder" aria-label="Shortcut" readOnly value={hotkey} onKeyDown={record} />
      <output id="taken">{isTaken ? 'taken' : 'free'}</output>
      {hotkey !== '' && (
        <kbd aria-label={sayHotkey(hotkey, system)} aria-keyshortcuts={writeAriaHotkey(hotkey, system)}>
          {listCaps(hotkey, system).join(' ')}
        </kbd>
      )}
    </div>
  )
}

function Scene() {
  const [log, setLog] = useState<readonly string[]>([])
  const [isOpen, setOpen] = useState(false)
  const [hotkey, setHotkey] = useState<string | undefined>('Alt+J')
  const say: Say = (text) => setLog([...log, `${text} ${log.length + 1}`])
  useHotkey('Mod+K', () => say('page'))
  useHotkey('/', () => say('slash'))
  useHotkey('F2', () => say('rename'))
  useHotkey(hotkey, () => say('jump'))
  return (
    <>
      <input id="text" aria-label="Text" />
      <div id="rich" contentEditable suppressContentEditableWarning aria-label="Rich text" role="textbox" />
      <button id="handles" type="button" onKeyDown={(event) => event.preventDefault()}>
        Handles its keys
      </button>
      <button id="open" type="button" onClick={() => setOpen(!isOpen)}>
        Dialog
      </button>
      <button id="rebind" type="button" onClick={() => setHotkey('Alt+U')}>
        Rebind
      </button>
      <button id="unbind" type="button" onClick={() => setHotkey(undefined)}>
        Unbind
      </button>
      {isOpen && <Dialog say={say} />}
      <Recorder />
      <output id="system">{useSystem()}</output>
      <ol id="log">
        {log.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ol>
    </>
  )
}

const root = document.createElement('div')
document.body.append(root)
createRoot(root).render(
  <StrictMode>
    <Scene />
  </StrictMode>,
)
