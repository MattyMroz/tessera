import { join } from 'node:path'
import { readElements, type ElementFact } from './read-elements.ts'

export const ELEMENTS: readonly ElementFact[] = readElements(join(import.meta.dirname, '../components'))
