import { findTabStop, moveByKey, NOTHING_TYPED } from '../../../src/behavior/collection'
import { followHighlight, type HighlightPace } from '../../../src/behavior/sliding/highlight'

const STYLE = `
  * { box-sizing: border-box; }
  body { margin: 0; padding: 24px; background: #ffffff; font: 14px/20px sans-serif; display: grid; justify-items: start; gap: 24px; }
  button { position: relative; display: block; margin: 0; padding: 0; border: 0; background: none; font: inherit; text-align: start; outline: none; }
  .track { position: relative; display: grid; grid-auto-flow: column; gap: 2px; height: 32px; padding: 4px; }
  .track > button { height: 24px; }
  .view { width: 228px; height: 180px; overflow: auto; }
  .list { position: relative; display: grid; gap: 2px; width: 220px; padding: 4px; }
  .list > [role='group'] { display: grid; gap: 2px; }
  .list button { height: 32px; }
  .list hr { width: 100%; height: 8px; margin: 0; border: 0; }
  .cell { display: flex; align-items: center; height: 100%; padding-inline: 12px; border-radius: 12px; }

  [data-look] { position: absolute; display: none; pointer-events: none; }
  [data-look][data-flying] { display: block; }
  [data-look] [data-part] { position: absolute; inset: 0; border-radius: 12px; }
  [data-look] [data-part='frame'] { overflow: clip; }

  [data-look='hover'], [data-look='hover'] ~ * { --lit: #0000ff; }
  [data-look='chosen'], [data-look='chosen'] ~ * { --chosen: #ff0000; }
  [data-look='full'], [data-look='full'] ~ * { --chosen: #000000; --on-chosen: #ffffff; }
  [data-look='hover'] [data-part='fill'] { background: var(--lit); }
  [data-look='chosen'] [data-part='fill'], [data-look='full'] [data-part='fill'] { background: var(--chosen); }

  button:is([data-lit], [data-highlighted], [aria-haspopup][aria-expanded='true']):not([data-flown~='lit'], [aria-checked='true'], [aria-selected='true']) > .cell { background: var(--lit); }
  button:is([aria-checked='true'], [aria-selected='true']):not([data-flown~='chosen']) > .cell { background: var(--chosen); color: var(--on-chosen); }
  button[data-covered] > .cell { color: var(--on-chosen); }
  html:not([data-labels]) .name { visibility: hidden; }
`

const PACE: HighlightPace = { lead: 160, trail: 336, move: 240, out: 150, curve: 'ease-out' }
const STILL: HighlightPace = { ...PACE, lead: 0, trail: 0, move: 0 }
const TILES = ['Daily', 'Every two weeks', 'Never', 'Monthly', 'On my own']
const ROWS = ['New page', 'Rename', 'Duplicate', 'Move', 'Export', 'Print', 'Share', 'Archive', 'Pin', 'Lock']

function writePill(look: string): string {
  return `<span data-look="${look}" aria-hidden="true"><span data-part="frame"><span data-part="fill"></span></span></span>`
}

function writeThing(name: string, attributes: string): string {
  return `<button type="button" ${attributes}><span class="cell"><span class="name">${name}</span></span></button>`
}

function writeTiles(chosen: number): string {
  return TILES.map((name, index) => writeThing(name, `role="radio" aria-checked="${index === chosen}"`)).join('')
}

function writeRows(rows: readonly string[]): string {
  return rows.map((name) => writeThing(name, `role="option" aria-selected="false" ${name === 'Print' ? 'disabled' : ''}`)).join('')
}

function follow(pill: HTMLElement): void {
  const still = document.documentElement.dataset.motion === 'off'
  const stop = followHighlight(pill, {
    follows: pill.dataset.look === 'hover' ? 'lit' : 'chosen',
    marksCovered: pill.dataset.look === 'full',
    readPace: () => (still ? STILL : PACE),
  })
  addEventListener('stop', stop)
}

function followKeys(host: HTMLElement): void {
  const things = [...host.querySelectorAll('button')]
  const named = things.map(({ textContent, disabled }) => ({ name: textContent, disabled }))
  const stop = findTabStop(named, 0)
  things.forEach((thing, index) => (thing.tabIndex = index === stop ? 0 : -1))
  let typed = NOTHING_TYPED
  host.addEventListener('keydown', (event) => {
    const at = things.findIndex((thing) => thing === event.target)
    const shape = { axis: host.className === 'track' ? 'row' : 'column' } as const
    const mirrored = getComputedStyle(host).direction === 'rtl'
    const move = moveByKey({ things: named, at, shape, mirrored, wraps: true, stroke: event, typed, now: event.timeStamp, typingPause: 500 })
    typed = move.typed
    const next = move.to === undefined ? undefined : things[move.to]
    if (!next) return
    event.preventDefault()
    next.focus()
  })
}

function choose(thing: Element): void {
  const state = thing.role === 'radio' ? 'aria-checked' : 'aria-selected'
  for (const other of thing.closest('.track, .list')?.querySelectorAll(`[${state}]`) ?? []) other.setAttribute(state, String(other === thing))
}

document.head.append(Object.assign(document.createElement('style'), { textContent: STYLE }))
document.body.innerHTML = `
  <div class="track" id="track" role="radiogroup" aria-label="Track">${writePill('hover')}${writePill('chosen')}${writeTiles(0)}</div>
  <div class="track" id="full" role="radiogroup" aria-label="Full">${writePill('full')}${writeTiles(0)}</div>
  <div class="view"><div class="list" id="list" role="listbox" aria-label="List">${writePill('hover')}${writePill('chosen')}${writeRows(ROWS.slice(0, 3))}<hr>
    <div role="group" aria-label="Group"><div role="presentation">Group</div>${writeRows(ROWS.slice(3))}</div>
  </div></div>
  <div class="track" id="bar" role="menubar" aria-label="Bar">${writePill('hover')}${['File', 'Edit', 'View'].map((name) => writeThing(name, 'role="menuitem" aria-haspopup="menu" aria-expanded="false"')).join('')}</div>`

for (const pill of document.querySelectorAll<HTMLElement>('[data-look]')) follow(pill)
for (const host of document.querySelectorAll<HTMLElement>('.track, .list')) followKeys(host)
document.addEventListener('click', ({ target }) => {
  const thing = target instanceof Element ? target.closest('[role="radio"], [role="option"]') : null
  if (thing) choose(thing)
})
