import type { ElementDoc, PropSentences } from '../src/doc.ts'
import type { ElementApi, PartApi, PartFact, PropApi } from './api.ts'
import { PREVIEW, type ElementFacts } from './read-element.ts'

export type Described<Result> = {
  readonly result: Result
  readonly problems: readonly string[]
}

export function describeElement(name: string, doc: ElementDoc, facts: ElementFacts): Described<ElementApi> {
  const { title, group, summary, inRow, keyboard, sources } = doc
  const { types, blocks, elements } = facts
  const parts = describeParts(name, doc.parts, facts.parts)
  const examples = doc.examples.map((example) => ({ ...example, code: facts.examples.get(example.demo) ?? '' }))
  const preview = facts.examples.get(PREVIEW) ?? ''
  return {
    result: { name, title, group, summary, inRow, preview, parts: parts.result, types, examples, keyboard, sources, blocks, elements },
    problems: [...parts.problems, ...listMissingExamples(name, facts), ...listClashes(name, facts)],
  }
}

function describeParts(element: string, sentences: ElementDoc['parts'], facts: readonly PartFact[]): Described<readonly PartApi[]> {
  const order = Object.keys(sentences)
  const placeOf = ({ name }: PartFact): number => (order.includes(name) ? order.indexOf(name) : order.length)
  const parts = facts.toSorted((first, second) => placeOf(first) - placeOf(second)).map((part) => describePart(element, part, sentences[part.name] ?? {}))
  const unknown = order.filter((name) => !facts.some((part) => part.name === name))
  return {
    result: parts.map(({ result }) => result),
    problems: [
      ...parts.flatMap(({ problems }) => problems),
      ...unknown.map((name) => `${element}, ${name}: described, but ${element}.tsx does not export it. Correct or remove parts.${name} in ${element}.doc.ts.`),
    ],
  }
}

function describePart(element: string, { props, ...part }: PartFact, sentences: PropSentences): Described<PartApi> {
  const written = Object.entries(sentences).map(([name, text]) => ({ name, text, fact: props.find((prop) => prop.name === name) }))
  const silent = props.filter(({ name }) => !sentences[name]?.trim())
  const place = `parts.${part.name} in ${element}.doc.ts`
  return {
    result: { ...part, props: written.flatMap(({ text, fact }): readonly PropApi[] => (fact ? [{ ...fact, text }] : [])) },
    problems: [
      ...silent.map(({ name }) => `${element}, ${part.name}.${name}: no sentence. Write it under ${place}.`),
      ...written.flatMap(({ name, fact }) => (fact ? [] : [`${element}, ${part.name}.${name}: described, but there is no such prop. Correct or remove it under ${place}.`])),
    ],
  }
}

function listMissingExamples(element: string, { examples }: ElementFacts): readonly string[] {
  const missing = [...examples].filter(([, code]) => code === undefined)
  return missing.map(([name]) => `${element}, ${name}: no such example. Export function ${name} from ${element}.demo.tsx.`)
}

function listClashes(element: string, { clashes }: ElementFacts): readonly string[] {
  return [...clashes].map(([prop, values]) => `${element}, ${prop}: ${values.length} default values, ${values.join(' and ')}. Write the default once.`)
}
