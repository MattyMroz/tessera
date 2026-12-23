#!/usr/bin/env node
import { readFileSync } from 'node:fs'
import { createInterface } from 'node:readline'
import { startConversation } from './converse'
import { createTools, type Entry } from './tools'

const DOCUMENTS = new URL('../docs/', import.meta.url)
const MANIFEST = new URL('../../package.json', import.meta.url)

const reply = startConversation({ version: readVersion(), tools: createTools({ elements: readElements(), readDocument }) })

for await (const line of createInterface({ input: process.stdin })) {
  const answer = line.trim() === '' ? undefined : reply(line)
  if (answer !== undefined) process.stdout.write(`${answer}\n`)
}

function readVersion(): string {
  const manifest: unknown = JSON.parse(readFileSync(MANIFEST, 'utf8'))
  if (hasKey(manifest, 'version') && typeof manifest.version === 'string') return manifest.version
  throw new Error('The package has no version.')
}

function readElements(): readonly Entry[] {
  const api: unknown = JSON.parse(readFileSync(new URL('api.json', DOCUMENTS), 'utf8'))
  if (hasKey(api, 'elements') && Array.isArray(api.elements) && api.elements.every(isEntry)) return api.elements
  throw new Error('docs/api.json has no list of elements.')
}

function readDocument(name: string): string {
  return readFileSync(new URL(`${name}.md`, DOCUMENTS), 'utf8')
}

function isEntry(value: unknown): value is Entry {
  return (['name', 'title', 'group', 'summary'] as const).every((key) => hasKey(value, key) && typeof value[key] === 'string')
}

function hasKey<Key extends string>(value: unknown, key: Key): value is Record<Key, unknown> {
  return typeof value === 'object' && value !== null && key in value
}
