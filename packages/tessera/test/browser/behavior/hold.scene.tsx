import { followHolds } from '../../../src/behavior/hold'
import { moveBySteps } from '../../../src/behavior/range'

const RANGE = { min: 0, max: 12, step: 1 }

document.body.innerHTML = `
  <button id="less" type="button" style="width: 60px; height: 40px">−</button>
  <output id="value">5</output>
  <button id="more" type="button" style="width: 60px; height: 40px">+</button>
  <output id="settled"></output>
  <output id="asked">0</output>
  <div style="height: 3000px"></div>`

const [value, settled, asked] = ['#value', '#settled', '#asked'].map((place) => document.querySelector(place))

function connect(selector: string, way: 1 | -1): () => void {
  const button = document.querySelector<HTMLElement>(selector)
  if (!button || !value || !settled || !asked) throw new Error(`No ${selector}`)
  return followHolds(button, {
    wait: () => 400,
    repeat: () => 60,
    step: ({ shiftKey }) => {
      const before = Number(value.textContent)
      const next = moveBySteps(before, way * (shiftKey ? 3 : 1), RANGE)
      value.textContent = String(next)
      asked.textContent = String(Number(asked.textContent) + 1)
      return next !== before
    },
    settle: () => (settled.textContent += `${value.textContent} `),
  })
}

const stops = [connect('#less', -1), connect('#more', 1)]
addEventListener('stop', () => stops.forEach((stop) => stop()))
document.addEventListener('pointerdown', ({ pointerId }) => document.body.setAttribute('data-pointer', String(pointerId)), { capture: true })
addEventListener('contextmenu', ({ defaultPrevented }) => document.body.setAttribute('data-menu', defaultPrevented ? 'kept away' : 'open'))
