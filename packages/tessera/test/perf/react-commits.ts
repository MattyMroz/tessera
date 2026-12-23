type Fiber = {
  readonly tag: number
  readonly flags: number
  readonly alternate: Fiber | null
  readonly child: Fiber | null
  readonly sibling: Fiber | null
  readonly stateNode: unknown
}

export const COMMIT_MARK = 'tessera:commit'

export function announceCommits(mark: string): void {
  const PERFORMED_WORK = 1
  const COMPONENTS: ReadonlySet<number> = new Set([0, 1, 11, 14, 15])

  const findPiece = (fiber: Fiber | null): string | undefined => {
    if (!fiber) return undefined
    if (!(fiber.stateNode instanceof Element)) return findPiece(fiber.child)
    return fiber.stateNode.closest('[data-piece]')?.getAttribute('data-piece') ?? undefined
  }

  const listRendered = (fiber: Fiber): readonly string[] => {
    const before = fiber.alternate
    const isRendered = COMPONENTS.has(fiber.tag) && (before === null || (fiber.flags & PERFORMED_WORK) !== 0)
    const own = isRendered ? [findPiece(fiber) ?? 'page'] : []
    if (before !== null && before.child === fiber.child) return own
    const below: string[] = []
    for (let next = fiber.child; next; next = next.sibling) below.push(...listRendered(next))
    return [...own, ...below]
  }

  Object.defineProperty(window, '__REACT_DEVTOOLS_GLOBAL_HOOK__', {
    value: {
      renderers: new Map(),
      supportsFiber: true,
      inject: () => 1,
      onScheduleFiberRoot: () => undefined,
      onCommitFiberUnmount: () => undefined,
      onPostCommitFiberRoot: () => undefined,
      onCommitFiberRoot: (_renderer: number, root: { readonly current: Fiber }) => {
        const rendered = new Set(listRendered(root.current))
        if (rendered.size > 0) console.debug(mark, [...rendered].join(' '))
      },
    },
  })
}
