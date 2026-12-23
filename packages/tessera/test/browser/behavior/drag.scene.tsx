import { followDrags, type DragStart } from '../../../src/behavior/drag'
import { fromShare, toShare } from '../../../src/behavior/range'

const STYLE = `
  body { margin: 0; font: 14px/20px sans-serif; }
  #slider, .row, #outside { box-sizing: border-box; width: 200px; height: 40px; margin: 20px; background: #dddddd; user-select: none; }
  #slider { touch-action: none; }
  #view { width: 240px; height: 200px; overflow: auto; }
  .row a { display: inline-block; width: 100px; }
`

const VALUES = { min: 0, max: 100, step: 10 }
const SLOP = 4
const WAIT = 150

const log = Object.assign(document.createElement('ol'), { id: 'log' })
const say = (text: string): void => log.append(Object.assign(document.createElement('li'), { textContent: text }))

document.head.append(Object.assign(document.createElement('style'), { textContent: STYLE }))
document.body.innerHTML = `
  <div id="slider" tabindex="0">0</div>
  <div id="view">${Array.from({ length: 12 }, (_, index) => `<div class="row" id="row-${index}"><a href="#nowhere">Row ${index}</a><span class="inner">inner</span></div>`).join('')}</div>
  <button id="outside" type="button">outside</button>`
document.body.append(log)

function findElement(selector: string): HTMLElement {
  const element = document.querySelector<HTMLElement>(selector)
  if (!element) throw new Error(`No ${selector}`)
  return element
}

function tell(name: string): DragStart {
  return (press) => {
    if (press.shiftKey) return undefined
    say(`${name} starts at ${Math.round(press.clientX)}`)
    return { move: ({ clientX }) => say(`${name} moves to ${Math.round(clientX)}`), end: (how) => say(`${name} ${how}`) }
  }
}

const slider = findElement('#slider')
const slide: DragStart = (press) => {
  const { left, width } = slider.getBoundingClientRect()
  const show = ({ clientX }: PointerEvent): void => void (slider.textContent = String(fromShare(toShare(clientX, { min: left, max: left + width }), VALUES)))
  show(press)
  say('slider starts')
  return { move: show, end: (how) => say(`slider ${how} at ${slider.textContent}`) }
}

const stops = [followDrags(slider, slide), followDrags(findElement('#view'), tell('view'), { slop: () => SLOP, touchWait: () => WAIT })]
for (const row of document.querySelectorAll<HTMLElement>('#row-1 .inner')) stops.push(followDrags(row, tell('inner'), { slop: () => SLOP }))
addEventListener('stop', () => stops.forEach((stop) => stop()))
document.addEventListener('pointerdown', ({ pointerId }) => document.body.setAttribute('data-pointer', String(pointerId)), { capture: true })
document.addEventListener('click', ({ target }) => say(`click on ${target instanceof Element ? target.textContent : ''}`))
document.addEventListener('keydown', ({ key }) => say(`key ${key}`))
