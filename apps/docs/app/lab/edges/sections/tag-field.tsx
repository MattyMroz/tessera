'use client'

import { Input } from '@mattymroz/tessera/input'
import { TagField } from '@mattymroz/tessera/tag-field'
import { Edge, LONG } from '../edge'
import { ADDRESS } from '../overflow-texts'

const OPTIONS = [LONG, ADDRESS, 'A', 'Two words', ...Array.from({ length: 96 }, (_, index) => `Option ${index + 1}`)].map((label) => ({ value: label, label }))
const HARD = [LONG, 'A', ADDRESS, 'Two words']
const MANY = OPTIONS.slice(4, 34).map(({ value }) => value)
const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const LABELS = { removeLabel: (tag: string) => `Remove ${tag}`, changeLabel: (tags: string, news: string) => `${tags}: ${news}` }

export function TagFieldEdge() {
  return (
    <Edge data-edge-component="tag-field" title="Tag field">
      <TagField aria-label="Hard tags inside" options={OPTIONS} empty={LONG} placeholder={LONG} {...LABELS} defaultValue={HARD} />
      <TagField variant="line" aria-label="Hard tags on a line" options={OPTIONS} empty={LONG} {...LABELS} defaultValue={HARD} />
      <TagField variant="line" aria-label="Short tags on a line" placeholder="Add" {...LABELS} defaultValue={['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']} />
      <TagField variant="below" aria-label="Hard tags below" options={OPTIONS} empty={LONG} placeholder={LONG} {...LABELS} defaultValue={HARD} />
      <TagField aria-label="Thirty tags" {...LABELS} defaultValue={MANY} />
      <TagField disabled aria-label="Disabled" options={OPTIONS} empty={LONG} {...LABELS} defaultValue={['A', 'Two words']} />
      <TagField readOnly aria-label="Read only" {...LABELS} defaultValue={['A', 'Two words']} />
      <TagField aria-invalid aria-label="Invalid" placeholder="Empty" {...LABELS} />
      {SIZES.map((size) => (
        <div key={size} className="flex w-full items-start gap-group">
          <TagField size={size} aria-label={`Tags ${size}`} {...LABELS} defaultValue={['A']} />
          <Input size={size} aria-label={`Input ${size}`} placeholder="Input" />
        </div>
      ))}
    </Edge>
  )
}
