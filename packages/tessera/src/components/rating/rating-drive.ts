import { followDrags, type DragStart } from '../../behavior/drag'
import { swallowClick } from '../../behavior/swallow-click'
import { shareOf, valueUnder } from './rating-values'

export type RatingNow = { readonly value: number; readonly step: number; readonly choose: (value: number) => void }

const STAR = '[role="radio"]:not([data-disabled])'
const SHARE = '--ts-axis-share'

function listStars(row: HTMLElement): readonly HTMLElement[] {
  return [...row.querySelectorAll<HTMLElement>(STAR)]
}

export function focusStar(row: HTMLElement, value: number): void {
  listStars(row)[Math.max(0, Math.ceil(value) - 1)]?.focus()
}

export function followStars(row: HTMLElement, readNow: () => RatingNow): () => void {
  const listening = new AbortController()
  let cleared: number | undefined

  const find = (x: number): number | undefined => {
    const cells = listStars(row).map((star) => star.getBoundingClientRect())
    return valueUnder(cells, x, readNow().step)
  }
  const show = (value: number): void => {
    listStars(row).forEach((star, place) => star.style.setProperty(SHARE, String(shareOf(value, place))))
  }
  const rest = (): void => {
    cleared = undefined
    show(readNow().value)
  }
  const preview = (event: PointerEvent): void => {
    if (event.pointerType === 'touch') return
    const under = find(event.clientX)
    if (under !== cleared) cleared = undefined
    show(cleared === undefined ? (under ?? readNow().value) : 0)
  }

  const slide: DragStart = (press) => {
    let under = find(press.clientX)
    if (under === undefined) return undefined
    show(under)
    return {
      move: ({ clientX }) => {
        under = find(clientX) ?? under
        show(under ?? 0)
      },
      end: (how) => {
        swallowClick(row.ownerDocument)
        const { value, choose } = readNow()
        if (how === 'lost' || under === undefined) return rest()
        const next = under === value ? 0 : under
        cleared = next === 0 ? under : undefined
        choose(next)
        show(next)
      },
    }
  }
  const stops = [...listStars(row), row].map((handle) => followDrags(handle, slide))
  row.addEventListener('pointermove', preview, { signal: listening.signal })
  row.addEventListener('pointerleave', rest, { signal: listening.signal })
  return () => {
    for (const stop of stops) stop()
    listening.abort()
  }
}
