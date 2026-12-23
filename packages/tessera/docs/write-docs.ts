import { mkdirSync, writeFileSync } from 'node:fs'
import type { Api } from './api.ts'
import { readApi } from './read-api.ts'
import { writeElement } from './write-element.ts'

export async function writeDocs(folder: string, output: string): Promise<void> {
  const root = folder.replaceAll('\\', '/')
  const api = await readApi({ source: `${root}/src`, config: `${root}/tsconfig.json` })
  const target = `${root}/${output}/docs`
  mkdirSync(target, { recursive: true })
  writeFileSync(`${target}/api.json`, writeApi(api))
  for (const element of api.elements) writeFileSync(`${target}/${element.name}.md`, writeElement(element))
}

function writeApi({ elements, blocks }: Api): string {
  const [elementLines, blockLines] = [elements, blocks].map((things) => things.map((thing) => JSON.stringify(thing)).join(',\n'))
  return `{"elements":[\n${elementLines}\n],\n"blocks":[\n${blockLines}\n]}\n`
}
