export type PageList<Item, Page extends object = Document> = {
  readonly list: (page: Page) => readonly Item[]
  readonly add: (page: Page, item: Item) => () => void
}

type Watch = { users: number; readonly stop: () => void }

export function createPageList<Item, Page extends object = Document>(): PageList<Item, Page> {
  const items = new WeakMap<Page, readonly Item[]>()
  const list = (page: Page): readonly Item[] => items.get(page) ?? []
  return {
    list,
    add(page, item) {
      items.set(page, [...list(page), item])
      return () => {
        const others = list(page).filter((other) => other !== item)
        items.set(page, others)
      }
    },
  }
}

export function sharePageWatch<Page extends object>(start: (page: Page) => () => void): (page: Page) => () => void {
  const watches = new WeakMap<Page, Watch>()
  return (page) => {
    const watch = watches.get(page) ?? { users: 0, stop: start(page) }
    watch.users += 1
    watches.set(page, watch)
    let uses = true
    return () => {
      if (!uses) return
      uses = false
      watch.users -= 1
      if (watch.users > 0) return
      watches.delete(page)
      watch.stop()
    }
  }
}
