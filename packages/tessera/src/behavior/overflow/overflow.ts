import { useLayoutEffect, useState, type RefObject } from 'react'
import { flushSync } from 'react-dom'
import { listControls } from '../things'
import { listAround, measureRow, measureWidth, overrideStyle, watchWidths, type RowSizes } from './row-sizes'

export type HidingOrder = readonly (readonly number[])[]

type OverflowRules = {
  readonly more: HTMLElement
  readonly order?: HidingOrder | undefined
  readonly onChange: (hidden: readonly number[]) => void
}

const NOISE = 0.01
const PART = ':scope > [data-part]'
const GROUP = "[data-part='group']"
const LINE = ":is(hr, [role='separator'])"
const ONE_LINE = { 'flex-wrap': 'nowrap' }

export function chooseHidden({ room, all, more, things }: RowSizes, order: HidingOrder): readonly number[] {
  if (all <= room + NOISE) return []
  const hidden: number[] = []
  let taken = all + more
  for (const step of order) {
    if (taken <= room + NOISE) break
    hidden.push(...step)
    for (const index of step) taken -= things[index] ?? 0
  }
  return hidden.toSorted((first, second) => first - second)
}

export function orderFromEnd(lines: readonly boolean[]): HidingOrder {
  return lines.reduceRight<HidingOrder>((steps, isLine, index) => (isLine ? [...steps.slice(0, -1), [...(steps.at(-1) ?? []), index]] : [...steps, [index]]), [])
}

export function keepWidestMore(before: RowSizes | undefined, now: RowSizes): RowSizes {
  const isSameRow = before?.room === now.room && before.all === now.all
  return isSameRow ? { ...now, more: Math.max(before.more, now.more) } : now
}

function followOverflow(row: HTMLElement, { more, order, onChange }: OverflowRules): () => void {
  const list = row.querySelector<HTMLElement>(PART) ?? row
  let sizes: RowSizes | undefined
  let hidden: readonly number[] | undefined

  const hideSurplus = (things: readonly HTMLElement[]): readonly number[] => {
    for (const element of [...things, more]) element.hidden = false
    sizes = keepWidestMore(sizes, measureRow(row, more, things))
    const next = chooseHidden(sizes, order ?? orderFromEnd(things.map((thing) => thing.matches(LINE))))
    things.forEach((thing, index) => (thing.hidden = next.includes(index)))
    more.hidden = next.length === 0
    return next
  }
  const update = (): void => {
    const things = listMembers(list, more)
    const focused = row.ownerDocument.activeElement
    const returning = things.filter((_, index) => hidden?.includes(index))
    const next = hideSurplus(things)
    const isLosingFocus = [more, ...things].some((element) => element.hidden && element.contains(focused))
    if (!hidden || !isSame(hidden, next)) {
      hidden = next
      widths.restart()
      onChange(next)
    }
    if (isLosingFocus) focusFirst(more.hidden ? returning : [more])
    finishLayout(row)
  }

  const widths = watchWidths(() => [row, more, ...listMembers(list, more), ...listAround(row)], update)
  const changes = new MutationObserver((records) => {
    if (records.every(({ target }) => more.contains(target))) return
    update()
    widths.restart()
  })

  const letWrap = overrideStyle(list, ONE_LINE)
  update()
  changes.observe(list, { childList: true, characterData: true, subtree: true })
  return () => {
    widths.stop()
    changes.disconnect()
    letWrap()
    for (const thing of listMembers(list, more)) thing.hidden = false
    more.hidden = true
  }
}

export function useOverflow(row: RefObject<HTMLElement | null>, more: RefObject<HTMLElement | null>, order?: HidingOrder): readonly number[] {
  const [hidden, setHidden] = useState<readonly number[]>([])

  useLayoutEffect(() => {
    if (!row.current || !more.current) return undefined
    let isMounting = true
    const show = (next: readonly number[]): void => setHidden((last) => (isSame(last, next) ? last : next))
    const onChange = (next: readonly number[]): void => (isMounting ? show(next) : flushSync(() => show(next)))
    const stop = followOverflow(row.current, { more: more.current, order, onChange })
    isMounting = false
    return stop
  }, [row, more, order])

  return hidden
}

function listMembers(list: HTMLElement, more: HTMLElement): readonly HTMLElement[] {
  const children = [...list.children].flatMap((child) => (child.matches(GROUP) ? [...child.children] : [child]))
  return children.filter((child) => child instanceof HTMLElement).filter((child) => child !== more && !['absolute', 'fixed'].includes(getComputedStyle(child).position))
}

function focusFirst(things: readonly Element[]): void {
  things.flatMap(listControls)[0]?.focus()
}

function finishLayout(row: HTMLElement): void {
  measureWidth(row)
}

function isSame(first: readonly number[], second: readonly number[]): boolean {
  return first.length === second.length && first.every((index, place) => index === second[place])
}
