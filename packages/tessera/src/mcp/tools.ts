export type Entry = {
  readonly name: string
  readonly title: string
  readonly group: string
  readonly summary: string
}

export type Library = {
  readonly elements: readonly Entry[]
  readonly readDocument: (name: string) => string
}

type Outcome = { readonly text: string; readonly isError: boolean }

export type Tool = {
  readonly name: string
  readonly title: string
  readonly description: string
  readonly needs?: { readonly name: string; readonly description: string }
  readonly run: (word: string) => Outcome
}

const MOST_FOUND = 8
const SHORTEST_WORD = 3
const BETWEEN_WORDS = /[^\p{L}\p{N}]+/u
const RANKS = { name: 4, summary: 2, document: 1 } as const

export function createTools(library: Library): readonly Tool[] {
  return [
    {
      name: 'list_elements',
      title: 'List the elements',
      description: 'Lists every element of Tessera by group, each with one sentence. Start here to learn what exists before you build anything yourself.',
      run: () => done(listByGroup(library.elements)),
    },
    {
      name: 'read_element',
      title: 'Read an element',
      description: 'Gives the import, a working example, every prop with its type and default, and the keyboard of one element. Read it before you use the element.',
      needs: { name: 'name', description: 'The name of the element as list_elements writes it, for example "toggle-group".' },
      run: (name) => readElement(library, name),
    },
    {
      name: 'search_elements',
      title: 'Search the elements',
      description: 'Finds elements by what they do or by a prop, for example "date range", "drag to reorder" or "onValueCommit".',
      needs: { name: 'query', description: 'A few words, in English.' },
      run: (query) => done(search(library, query).map(writeEntry).join('\n') || `Nothing matches "${query}". list_elements shows everything there is.`),
    },
  ]
}

function done(text: string): Outcome {
  return { text, isError: false }
}

function listByGroup(elements: readonly Entry[]): string {
  const groups = [...new Set(elements.map(({ group }) => group))]
  return groups.map((group) => [`## ${group}`, ...elements.filter((element) => element.group === group).map(writeEntry)].join('\n')).join('\n\n')
}

function writeEntry({ name, summary }: Entry): string {
  return `- ${name}: ${summary}`
}

function readElement(library: Library, name: string): Outcome {
  const element = library.elements.find((one) => one.name === name || one.title.toLowerCase() === name.toLowerCase())
  if (element) return done(library.readDocument(element.name))
  const near = search(library, name).map((one) => one.name)
  const advice = near.length > 0 ? `Did you mean ${near.join(', ')}?` : 'list_elements shows everything there is.'
  return { text: `There is no element "${name}". ${advice}`, isError: true }
}

function search({ elements, readDocument }: Library, query: string): readonly Entry[] {
  const words = query.toLowerCase().split(BETWEEN_WORDS).filter((word) => word.length >= SHORTEST_WORD)
  return elements
    .map((element) => ({ element, rank: words.reduce((sum, word) => sum + rankWord(element, readDocument(element.name), word), 0) }))
    .filter(({ rank }) => rank > 0)
    .toSorted((first, second) => second.rank - first.rank)
    .slice(0, MOST_FOUND)
    .map(({ element }) => element)
}

function rankWord({ title, group, summary }: Entry, document: string, word: string): number {
  if (title.toLowerCase().includes(word)) return RANKS.name
  if (`${group} ${summary}`.toLowerCase().includes(word)) return RANKS.summary
  return document.toLowerCase().includes(word) ? RANKS.document : 0
}
