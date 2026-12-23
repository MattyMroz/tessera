import { joinLight } from './light'
import { measureAll, toLocal, writePath } from './outline'
import { readShapes } from './read-shapes'

const HIDDEN = 'inset(50%)'
const ROUNDING = 0.005

export function followShapes(layer: HTMLElement | null): (() => void) | undefined {
  const region = layer?.previousElementSibling
  const holder = layer?.parentElement
  if (!layer || !region || !holder) return undefined

  const draw = (): void => {
    drawShapes(layer, region, holder)
    joinLights(layer)
  }
  const listening = new AbortController()
  const sizes = new ResizeObserver(draw)
  const changes = new MutationObserver(draw)
  sizes.observe(region)
  changes.observe(region, { childList: true, characterData: true, subtree: true })
  layer.addEventListener('animationstart', draw, { signal: listening.signal })
  layer.ownerDocument.fonts.addEventListener('loadingdone', draw, { signal: listening.signal })
  return () => {
    sizes.disconnect()
    changes.disconnect()
    listening.abort()
  }
}

export function followLight(layer: HTMLElement | null): (() => void) | undefined {
  if (!layer) return undefined
  const join = (): void => joinLights(layer)
  layer.addEventListener('animationstart', join)
  return () => layer.removeEventListener('animationstart', join)
}

function joinLights(layer: HTMLElement): void {
  for (const beam of layer.children) if (beam instanceof HTMLElement) joinLight(beam)
}

function drawShapes(layer: HTMLElement, region: Element, holder: HTMLElement): void {
  const origin = holder.getBoundingClientRect()
  const scale = origin.width / holder.offsetWidth
  const shapes = readShapes(region).map((shape) => toLocal(shape, origin, Math.abs(scale - 1) > ROUNDING ? scale : 1))
  if (shapes.length === 0) {
    layer.style.clipPath = HIDDEN
    return
  }
  const all = measureAll(shapes)
  const path = writePath(shapes, all)
  layer.querySelector('path')?.setAttribute('d', path)
  Object.assign(layer.style, {
    inset: 'auto',
    left: `${all.left}px`,
    top: `${all.top}px`,
    width: `${all.right - all.left}px`,
    height: `${all.bottom - all.top}px`,
    clipPath: `path('${path}')`,
  })
}
