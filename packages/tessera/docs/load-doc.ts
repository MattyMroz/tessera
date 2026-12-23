import { existsSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

export async function loadDoc(file: string): Promise<unknown> {
  if (!existsSync(file)) return undefined
  const module: unknown = await import(pathToFileURL(file).href)
  return typeof module === 'object' && module !== null && 'doc' in module ? module.doc : undefined
}
