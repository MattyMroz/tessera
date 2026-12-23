import { followTips } from '../../../src/behavior/tip/follow-tips'

const STYLE = `
  * { box-sizing: border-box; }
  body { display: grid; gap: 8px; justify-items: start; margin: 0; padding: 24px; font: 14px/20px sans-serif; }
  .cell { display: flex; align-items: center; gap: 6px; width: 160px; height: 32px; padding: 0 12px; border: 0; background: #eee; font: inherit; white-space: nowrap; }
  .cell > i { flex: none; width: 16px; height: 16px; background: gray; }
  .label { min-inline-size: 0; overflow-x: clip; text-overflow: ellipsis; }
  .row { position: relative; }
  .row .main { padding: 0; border: 0; background: none; font: inherit; }
  .row .main::after { content: ''; position: absolute; inset: 0; }
  .row .action { position: relative; flex: none; width: 24px; height: 24px; padding: 0; }
  .lines { display: -webkit-box; width: 200px; margin: 0; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
  .unseen { visibility: hidden; }
  input { width: 120px; font: inherit; text-overflow: ellipsis; }
`
const LONG = 'A name that is rather long for its place'

document.head.append(Object.assign(document.createElement('style'), { textContent: STYLE }))
document.body.innerHTML = `
  <button class="cell" id="long"><i></i><span class="label">${LONG}</span></button>
  <button class="cell" id="short"><i></i><span class="label">A name</span></button>
  <button class="cell" id="exact" style="width: auto"><span class="label">${LONG}</span></button>
  <button class="cell" id="disabled" disabled><i></i><span class="label">${LONG}, disabled</span></button>
  <div class="cell row" id="row"><i></i><span class="label"><button class="main">${LONG}, in a row</button></span><button class="action" aria-label="Remove"></button></div>
  <div class="cell" id="parent" role="treeitem"><i></i>Parent<div class="cell" id="child" role="treeitem" style="width: 60px"><span class="label">${LONG}, a child</span></div></div>
  <button class="cell" id="swap"><span class="label">${LONG}<span class="unseen">Never seen</span></span></button>
  <button class="cell" id="held" data-held><span class="label">${LONG}, in hand</span></button>
  <p class="lines" id="lines">${LONG}, so <b>long</b> that it takes three lines or even more of them</p>
  <p class="lines" id="few">A name</p>
  <input id="value" value="${LONG}, written" aria-label="Value">
  <input id="fits" value="A name" aria-label="Fits">
  <input id="hint" placeholder="${LONG}, asked for" aria-label="Hint">
  <input id="brief" placeholder="A short hint" aria-label="Brief">
  <input id="secret" type="password" value="${LONG}, secret" aria-label="Secret">
  <output id="shown"></output>
  <output id="clicks"></output>`

const [shown, clicks] = [document.getElementById('shown'), document.getElementById('clicks')]
const stop = followTips(document, {
  readTimes: () => ({ wait: 0, warm: 0, stay: 0, hold: 400, slack: 4 }),
  covers: () => false,
  onShow: (tip) => shown?.replaceChildren(tip ? `${tip.anchor.closest('[id]')?.id}: ${tip.label}` : ''),
})
addEventListener('stop', stop)
document.addEventListener('click', ({ target }) => clicks?.append(`${target instanceof Element ? target.closest('[id]')?.id : ''} `))
