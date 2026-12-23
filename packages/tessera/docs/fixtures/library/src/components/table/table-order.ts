export type TableSort = {
  readonly column: string
  readonly direction: 'up' | 'down'
}

export type Compare<Item> = (first: Item, second: Item) => number
