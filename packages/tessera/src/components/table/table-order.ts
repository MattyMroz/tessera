export type TableSort = { readonly column: string; readonly direction: 'ascending' | 'descending' }

export type Compare<Item> = (first: Item, second: Item) => number

export type Choice = 'none' | 'some' | 'all'

export type Marks = {
  readonly chosen: ReadonlySet<string>
  readonly choose: (ids: readonly string[], isOn: boolean) => void
}

export function findNextSort(sort: TableSort | null, column: string): TableSort | null {
  if (sort?.column !== column) return { column, direction: 'ascending' }
  return sort.direction === 'ascending' ? { column, direction: 'descending' } : null
}

export function sortItems<Item>(items: readonly Item[], sort: TableSort | null, compare: Compare<Item> | undefined): readonly Item[] {
  if (!sort || !compare) return items
  const way = sort.direction === 'ascending' ? 1 : -1
  return items.toSorted((first, second) => way * compare(first, second))
}

export function readChoice(ids: readonly string[], chosen: ReadonlySet<string>): Choice {
  const count = ids.filter((id) => chosen.has(id)).length
  if (count === 0) return 'none'
  return count === ids.length ? 'all' : 'some'
}

export function chooseItems(chosen: readonly string[], ids: readonly string[], isOn: boolean): readonly string[] {
  const changed = new Set(ids)
  const others = chosen.filter((id) => !changed.has(id))
  return isOn ? [...others, ...ids] : others
}
