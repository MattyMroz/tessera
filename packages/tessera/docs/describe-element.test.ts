import { expect, test } from 'vitest'
import { readLibrary } from './fixtures/read-library.ts'

test('documents that do not match the code are refused with every mistake and its repair', async () => {
  const refusal = await readLibrary('broken').then(String, String)
  expect(refusal.split('\n').slice(1)).toEqual([
    '  badge, Badge.tone: no sentence. Write it under parts.Badge in badge.doc.ts.',
    '  badge, Badge.count: no sentence. Write it under parts.Badge in badge.doc.ts.',
    '  badge, Badge.colour: described, but there is no such prop. Correct or remove it under parts.Badge in badge.doc.ts.',
    '  badge, BadgeDot: described, but badge.tsx does not export it. Correct or remove parts.BadgeDot in badge.doc.ts.',
    '  badge, Many: no such example. Export function Many from badge.demo.tsx.',
    "  badge, Badge.tone: 2 default values, 'success' and 'danger'. Write the default once.",
    '  chip: no document. Export doc, typed ElementDoc, from chip.doc.ts.',
    '  size: no document. Export doc, typed PillarDoc, from size.doc.ts.',
  ])
})
