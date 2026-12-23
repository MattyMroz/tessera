import { settle, type Lab } from './lab'

const SHARED = ['window', 'document', 'document.documentElement', 'document.body'] as const

export async function listSharedListeners({ page, cdp }: Lab): Promise<readonly string[]> {
  await settle(page)
  const listed = await Promise.all(
    SHARED.map(async (expression) => {
      const { result } = await cdp.send('Runtime.evaluate', { expression })
      if (result.objectId === undefined) throw new Error(`The page has no ${expression}`)
      const { listeners } = await cdp.send('DOMDebugger.getEventListeners', { objectId: result.objectId })
      return listeners.map(({ type }) => `${type} on ${expression}`)
    }),
  )
  return listed.flat()
}

export function findNew(before: readonly string[], after: readonly string[]): readonly string[] {
  const left = [...before]
  return after.filter((listener) => {
    const index = left.indexOf(listener)
    if (index >= 0) left.splice(index, 1)
    return index < 0
  })
}
