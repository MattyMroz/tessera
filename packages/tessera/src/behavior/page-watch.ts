type Watch = { users: number; readonly stop: () => void }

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
