import { Dialog } from '@base-ui/react/dialog'
import { StrictMode, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { announce, giveVoice } from '../../../src/behavior/announce'

function Voice() {
  const place = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => (place.current ? giveVoice(place.current, () => 5000) : undefined), [])
  return <div ref={place} data-voice />
}

function Count({ rows }: { readonly rows: number }) {
  useEffect(() => {
    if (rows < 3) announce(`${rows} rows left`)
  }, [rows])
  return <output>{rows}</output>
}

function Scene() {
  const [rows, setRows] = useState(3)
  const [hasVoice, setVoice] = useState(true)
  const remove = (): void => {
    announce('Row removed')
    setRows(rows - 1)
  }
  return (
    <>
      <main>
        <button onClick={() => announce('Saved')}>Save</button>
        <button onClick={remove}>Remove</button>
        <button onClick={() => announce('No connection', 'assertive')}>Disconnect</button>
        <button onClick={() => setVoice(false)}>Silence</button>
        <Count rows={rows} />
      </main>
      <Dialog.Root>
        <Dialog.Trigger>Open</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Popup style={{ position: 'relative' }}>
            <Dialog.Title>Move</Dialog.Title>
            <button onClick={() => announce('Moved')}>Move</button>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
      {hasVoice && <Voice />}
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
