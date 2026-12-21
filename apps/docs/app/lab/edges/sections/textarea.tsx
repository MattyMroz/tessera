'use client'

import { Textarea } from '@mattymroz/tessera/textarea'
import { Edge, LONG } from '../edge'

const WORD = 'Supercalifragilisticexpialidocious'.repeat(4)
const HINT = 'Drag to resize, double-click to fit'

export function TextareaEdge() {
  return (
    <Edge data-edge-component="textarea" title="Textarea">
      <Textarea aria-label="One character" defaultValue="A" />
      <Textarea aria-label="Long text" maxRows={3} defaultValue={`${LONG} ${LONG} ${LONG}`} />
      <Textarea aria-label="One long word" defaultValue={WORD} />
      <Textarea size="xs" aria-label="Extra small" resizable resizeLabel={HINT} limit={LONG.length} defaultValue={LONG} />
      <Textarea size="xl" aria-label="Extra large" resizable resizeLabel={HINT} limit={LONG.length} defaultValue={LONG} />
      <Textarea aria-label="Three to five lines" maxRows={5} resizable resizeLabel={HINT} defaultValue={`${LONG} ${LONG} ${LONG} ${LONG} ${LONG}`} />
      <Textarea aria-label="Far past the limit" resizable resizeLabel={HINT} limit={1} defaultValue={WORD} />
      <Textarea aria-label="Empty with a long counter" limit={1_000_000} formatCount={() => LONG} placeholder={LONG} />
      <Textarea aria-label="Disabled" disabled resizable resizeLabel={HINT} limit={LONG.length} defaultValue={LONG} />
    </Edge>
  )
}
