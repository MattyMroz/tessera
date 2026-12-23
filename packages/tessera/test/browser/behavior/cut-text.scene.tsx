import { followTips } from '../../../src/behavior/tip/follow-tips'

const STYLE = `
  * { box-sizing: border-box; }
  body { display: grid; gap: 8px; justify-items: start; margin: 0; padding: 24px; font: 14px/20px sans-serif; }
  .cell { display: flex; align-items: center; gap: 6px; width: 160px; height: 32px; padding: 0 12px; border: 0; background: #eee; font: inherit; white-space: nowrap; }
  .cell > i { flex: none; width: 16px; height: 16px; background: gray; }
  [data-slot='label'] { min-inline-size: 0; overflow-x: clip; text-overflow: ellipsis; }
  .row { position: relative; }
  .row .main { padding: 0; border: 0; background: none; font: inherit; }
  .row .main::after { content: ''; position: absolute; inset: 0; }
  .row .action { position: relative; flex: none; width: 24px; height: 24px; padding: 0; }
  .lines { display: -webkit-box; width: 200px; margin: 0; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
  .unseen { visibility: hidden; }
  input { width: 120px; font: inherit; text-overflow: ellipsis; }
`
const LONG = 'A name that is rather long for its place'
const DEPTH = 40
const CELLS = 60

const writeLabel = (words: string): string => `<span data-slot="label">${words}</span>`

document.head.append(Object.assign(document.createElement('style'), { textContent: STYLE }))
document.body.innerHTML = `
  <button class="cell" id="long"><i></i>${writeLabel(LONG)}</button>
  <button class="cell" id="short"><i></i>${writeLabel('A name')}</button>
  <button class="cell" id="exact" style="width: auto">${writeLabel(LONG)}</button>
  <button class="cell" id="disabled" disabled><i></i>${writeLabel(`${LONG}, disabled`)}</button>
  <div class="cell row" id="row"><i></i>${writeLabel(`<button class="main">${LONG}, in a row</button>`)}<button class="action" aria-label="Remove"></button></div>
  <div class="cell" id="parent" role="treeitem"><i></i>Parent<div class="cell" id="child" role="treeitem" style="width: 60px">${writeLabel(`${LONG}, a child`)}</div></div>
  <button class="cell" id="swap">${writeLabel(`${LONG}<span class="unseen">Never seen</span>`)}</button>
  <button class="cell" id="held" data-held>${writeLabel(`${LONG}, in hand`)}</button>
  <p class="lines" id="lines" data-block="text">${LONG}, so <b>long</b> that it takes three lines or even more of them</p>
  <p class="lines" id="few" data-block="text">A name</p>
  <input id="value" data-slot="input" value="${LONG}, written" aria-label="Value">
  <input id="fits" data-slot="input" value="A name" aria-label="Fits">
  <input id="hint" data-slot="input" placeholder="${LONG}, asked for" aria-label="Hint">
  <input id="brief" data-slot="input" placeholder="A short hint" aria-label="Brief">
  <input id="secret" data-slot="input" type="password" value="${LONG}, secret" aria-label="Secret">
  ${'<div>'.repeat(DEPTH)}<p id="deep" data-block="text">Far from the page</p>${'</div>'.repeat(DEPTH)}
  <div role="row" id="cells">${`<span role="cell">${writeLabel('A cell')}</span>`.repeat(CELLS)}</div>
  <output id="shown"></output>
  <output id="clicks"></output>
  <output id="reads"></output>`

const [shown, clicks, reads] = ['shown', 'clicks', 'reads'].map((id) => document.getElementById(id))
const readStyle = getComputedStyle
let count = 0

Object.assign(globalThis, {
  getComputedStyle: (...given: Parameters<typeof readStyle>) => {
    count += 1
    return readStyle(...given)
  },
})
const stop = followTips(document, {
  readTimes: () => ({ wait: 0, warm: 0, stay: 0, hold: 400, slack: 4 }),
  covers: () => false,
  onShow: (tip) => shown?.replaceChildren(tip ? `${tip.anchor.closest('[id]')?.id}: ${tip.label}` : ''),
})
addEventListener('stop', stop)
document.addEventListener('pointerover', () => {
  reads?.replaceChildren(String(count))
  count = 0
})
document.addEventListener('click', ({ target }) => clicks?.append(`${target instanceof Element ? target.closest('[id]')?.id : ''} `))
