import type { Api, ElementApi, PropApi } from '../api.ts'
import { readApi } from '../read-api.ts'

const HERE = import.meta.dirname.replaceAll('\\', '/')

export function readLibrary(name: 'library' | 'broken'): Promise<Api> {
  return readApi({ source: `${HERE}/${name}/src`, config: `${HERE}/../../tsconfig.json` })
}

export function findElement({ elements }: Api, name: string): ElementApi {
  const element = elements.find((one) => one.name === name)
  if (!element) throw new Error(`No element ${name}`)
  return element
}

export function listProps<Key extends keyof PropApi>({ parts }: ElementApi, key: Key, part = 0): Record<string, PropApi[Key]> {
  return Object.fromEntries((parts[part]?.props ?? []).map((prop) => [prop.name, prop[key]]))
}
