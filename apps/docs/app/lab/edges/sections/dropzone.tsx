'use client'

import { Dropzone, DropzoneFile, DropzoneFiles, type FileRejection } from '@mattymroz/tessera/dropzone'
import { Edge, LONG } from '../edge'
import { ADDRESS } from '../overflow-texts'

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const FILES = [
  { name: `${LONG}.png`, detail: LONG, progress: 0.4 },
  { name: `${ADDRESS}.webp`, detail: ADDRESS, progress: 1, done: true },
  { name: 'a', detail: '1 KB' },
  { name: 'no-extension-at-all', detail: LONG, failed: true, progress: 0.7 },
  { name: 'Untitled.sketch', progress: 0 },
]
const LABELS = {
  dropLabel: (count: number, fits: boolean) => `${fits ? 'Release' : 'Not possible'}: ${count}`,
  addedLabel: (count: number) => `Added: ${count}`,
  rejectionLabel: (rejections: readonly FileRejection[]) => rejections.map(({ name, problem }) => `${name}: ${problem}`).join(', '),
  onFiles: () => undefined,
}

function Files({ layout }: { readonly layout: 'list' | 'grid' }) {
  return (
    <DropzoneFiles layout={layout} aria-label={`Hard names in a ${layout}`}>
      {FILES.map((file) => (
        <DropzoneFile key={file.name} {...file} onRemove={() => undefined} removeLabel={`Remove ${file.name}`} {...(file.failed && { onRetry: () => undefined, retryLabel: 'Again' })} />
      ))}
    </DropzoneFiles>
  )
}

export function DropzoneEdge() {
  return (
    <Edge data-edge-component="dropzone" title="Dropzone">
      <Dropzone {...LABELS} title={LONG} description={ADDRESS} browseLabel={LONG} />
      <Dropzone {...LABELS} variant="row" title={LONG} description={ADDRESS} browseLabel={LONG} />
      <Dropzone {...LABELS} dashed title="A" browseLabel="B" />
      <Dropzone {...LABELS} disabled title="Disabled" description="Nothing can be dropped" browseLabel="Choose" />
      <Files layout="list" />
      <Files layout="grid" />
      {SIZES.map((size) => (
        <div key={size} data-size={size} className="w-80 max-w-full">
          <Dropzone {...LABELS} variant="row" title={`Around it: ${size}`} description="PNG" browseLabel="Choose" accept="image/png" />
        </div>
      ))}
    </Edge>
  )
}
