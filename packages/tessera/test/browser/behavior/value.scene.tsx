import { StrictMode, useState, type SubmitEvent } from 'react'
import { createRoot } from 'react-dom/client'
import { refuseClick, useBusySign } from '../../../src/behavior/busy'
import { useControlled } from '../../../src/behavior/controlled'

type ChooserProps = { readonly name: string; readonly value?: string; readonly onChange: (value: string) => void }

function Chooser({ name, value, onChange }: ChooserProps) {
  const [chosen, choose] = useControlled(value, 'a', onChange)
  const chooseTwice = (): void => {
    choose('c')
    choose(chosen)
  }
  return (
    <fieldset id={name}>
      <output>{chosen}</output>
      {['a', 'b', 'c'].map((letter) => (
        <button key={letter} type="button" onClick={() => choose(letter)}>
          {letter}
        </button>
      ))}
      <button type="button" onClick={chooseTwice}>
        twice
      </button>
    </fieldset>
  )
}

function Saver({ onSave }: { readonly onSave: (text: string) => void }) {
  const [busy, setBusy] = useState(false)
  const [renders, setRenders] = useState(0)
  const isSigned = useBusySign(busy, () => ({ wait: 240, stay: 480 }))
  const submit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault()
    onSave('sent')
    setBusy(true)
  }
  return (
    <form id="saver" onSubmit={submit}>
      <button id="save" aria-busy={busy} onClick={() => onSave('clicked')} onClickCapture={busy || isSigned ? refuseClick : undefined}>
        {isSigned ? 'spinner' : 'Save'}
      </button>
      <button id="finish" type="button" onClick={() => setBusy(false)}>
        finish
      </button>
      <button id="again" type="button" onClick={() => setRenders(renders + 1)}>
        render {renders}
      </button>
    </form>
  )
}

function Scene() {
  const [log, setLog] = useState<readonly string[]>([])
  const [value, setValue] = useState('b')
  const say = (text: string): void => setLog((lines) => [...lines, text])
  return (
    <>
      <Chooser name="own" onChange={(next) => say(`own ${next}`)} />
      <Chooser
        name="led"
        value={value}
        onChange={(next) => {
          say(`led ${next}`)
          setValue(next)
        }}
      />
      <Chooser name="refused" value="b" onChange={(next) => say(`refused ${next}`)} />
      <Saver onSave={say} />
      <ol id="log">
        {log.map((line, index) => (
          <li key={index}>{line}</li>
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
