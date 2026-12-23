export type Submenus = {
  readonly opened: () => HTMLElement | undefined
  readonly open: (trigger: HTMLElement | undefined) => void
  readonly close: (trigger: HTMLElement) => void
  readonly follow: (listener: () => void) => () => void
}

export function createSubmenus(): Submenus {
  const listeners = new Set<() => void>()
  let opened: HTMLElement | undefined
  const open = (trigger: HTMLElement | undefined): void => {
    if (trigger === opened) return
    opened = trigger
    for (const listener of listeners) listener()
  }
  return {
    opened: () => opened,
    open,
    close: (trigger) => {
      if (trigger === opened) open(undefined)
    },
    follow(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}
