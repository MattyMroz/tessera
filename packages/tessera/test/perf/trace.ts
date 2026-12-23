import { read } from '../../src/eslint/nodes'
import { rest, settle, type Lab } from './lab'
import type { TraceEvent } from './motion-frames'

const CATEGORIES = 'blink.animations,devtools.timeline,disabled-by-default-devtools.timeline,disabled-by-default-devtools.timeline.frame'

export async function recordTrace({ page, cdp }: Lab, action: () => Promise<unknown>): Promise<readonly TraceEvent[]> {
  await settle(page)
  const events: TraceEvent[] = []
  const collect = ({ value }: { readonly value: readonly object[] }): void => {
    events.push(...value.map(readEvent))
  }
  cdp.on('Tracing.dataCollected', collect)
  await cdp.send('Tracing.start', { categories: CATEGORIES, transferMode: 'ReportEvents' })
  await action()
  await rest(page)
  const complete = new Promise<void>((done) => cdp.once('Tracing.tracingComplete', () => done()))
  await cdp.send('Tracing.end')
  await complete
  cdp.off('Tracing.dataCollected', collect)
  return events.toSorted((one, other) => one.at - other.at)
}

function readEvent(raw: object): TraceEvent {
  const data = read(raw, 'args', 'data')
  return {
    name: String(read(raw, 'name')),
    phase: String(read(raw, 'ph')),
    at: Number(read(raw, 'ts')),
    lasts: Number(read(raw, 'dur') ?? 0),
    thread: `${String(read(raw, 'pid'))} ${String(read(raw, 'tid'))}`,
    id: String(read(raw, 'id2', 'local') ?? read(raw, 'id') ?? ''),
    data: typeof data === 'object' && data !== null ? data : {},
  }
}
