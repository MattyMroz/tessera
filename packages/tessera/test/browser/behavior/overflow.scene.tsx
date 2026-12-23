import { StrictMode, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { useOverflow, type HidingOrder } from '../../../src/behavior/overflow/overflow'

const STYLE = `
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  body { margin: 0; padding: 24px; font: 14px/20px sans-serif; }
  button { flex: none; height: 32px; margin: 0; padding: 0 12px; border: 0; border-radius: 16px; font: inherit; }
  #room { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; justify-items: start; width: 1000px; transform-origin: 0 0; }
  [data-scaled] #room { scale: 0.97; }
  .row { display: flex; align-items: center; gap: 8px; min-inline-size: 0; max-inline-size: 100%; margin: 0; padding: 0; list-style: none; }
  #chips { flex-wrap: wrap; justify-self: stretch; }
  #chips button { flex: 0 1 auto; min-inline-size: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  #tools { gap: 0; height: 44px; padding: 1px; border: 1px solid; }
  #tools [data-part] { position: relative; display: grid; grid-auto-flow: column; grid-auto-columns: max-content; gap: 2px; flex: 1 1 auto; min-inline-size: 0; padding: 4px; overflow: auto hidden; scrollbar-width: none; }
  #tools [data-pill] { position: absolute; width: 90px; height: 24px; background: silver; }
  #tools [role='separator'] { width: 1px; margin-inline: 3px; background: black; }
  header { display: flex; align-items: center; gap: 16px; max-width: 100%; }
  header b { flex: none; }
  #filled-line { justify-self: stretch; }
  #path li { display: flex; align-items: center; gap: 8px; height: 32px; white-space: nowrap; }
`

const TEAMS = ['Design', 'Engineering', 'Marketing', 'Customer support', 'Finance', 'Legal', 'Operations', 'Research', 'Sales', 'Security', 'Travel', 'Writing']
const TOOLS = ['Bold', 'Italic', '|', 'Left', 'Center', 'Right', '|', '|', 'Link', 'Picture']
const PATH = ['Home', 'Projects', 'Website', 'Drafts', 'Spring campaign', 'Cover']
const PATH_ORDER: HidingOrder = [[1], [2], [3], [4]]

function Chips() {
  const row = useRef<HTMLDivElement>(null)
  const more = useRef<HTMLButtonElement>(null)
  const [teams, setTeams] = useState<readonly string[]>(TEAMS)
  const hidden = useOverflow(row, more)
  return (
    <>
      <div ref={row} id="chips" className="row">
        {teams.map((team) => (
          <button key={team} type="button">
            {team}
          </button>
        ))}
        <button ref={more} type="button" data-more>
          +{hidden.length}
        </button>
      </div>
      <button id="add" type="button" onClick={() => setTeams(['Accessibility', ...teams])}>
        Add
      </button>
      <button id="rename" type="button" onClick={() => setTeams(teams.with(0, 'A team with a much longer name'))}>
        Rename
      </button>
    </>
  )
}

function Tools() {
  const row = useRef<HTMLDivElement>(null)
  const more = useRef<HTMLButtonElement>(null)
  const hidden = useOverflow(row, more)
  return (
    <div ref={row} id="tools" className="row">
      <div data-part="tiles">
        <span data-pill />
        {TOOLS.map((tool, index) => (tool === '|' ? <span key={index} role="separator" /> : <button key={tool}>{tool}</button>))}
      </div>
      <button ref={more} type="button" data-more>
        +{hidden.filter((index) => TOOLS[index] !== '|').length}
      </button>
    </div>
  )
}

function Path() {
  const row = useRef<HTMLOListElement>(null)
  const more = useRef<HTMLLIElement>(null)
  const hidden = useOverflow(row, more, PATH_ORDER)
  const [home, ...rest] = PATH.map((place) => <li key={place}>{place} /</li>)
  return (
    <ol ref={row} id="path" className="row">
      {home}
      <li ref={more} data-more>
        <button type="button">+{hidden.length}</button>
      </li>
      {rest}
    </ol>
  )
}

function Teams({ id, widths }: { readonly id: string; readonly widths: readonly [even: number, odd: number] }) {
  const row = useRef<HTMLDivElement>(null)
  const more = useRef<HTMLButtonElement>(null)
  const hidden = useOverflow(row, more)
  return (
    <div ref={row} id={id} className="row">
      {TEAMS.map((team) => (
        <button key={team} type="button">
          {team}
        </button>
      ))}
      <button ref={more} type="button" data-more style={{ width: widths[hidden.length % 2] }}>
        +{hidden.length}
      </button>
    </div>
  )
}

document.head.append(Object.assign(document.createElement('style'), { textContent: STYLE }))
const root = Object.assign(document.createElement('div'), { id: 'room' })
document.body.append(root)
createRoot(root).render(
  <StrictMode>
    <Chips />
    <Tools />
    <Path />
    <Teams id="swinging" widths={[140, 60]} />
    {['beside', 'filled'].map((id) => (
      <header key={id} id={`${id}-line`}>
        <b>A title that keeps its place</b>
        <Teams id={id} widths={[60, 60]} />
      </header>
    ))}
  </StrictMode>,
)
