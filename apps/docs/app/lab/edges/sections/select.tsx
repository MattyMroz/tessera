import { Select, SelectContent, SelectItem, SelectTrigger } from '@mattymroz/tessera/select'
import { Edge, LONG } from '../edge'

const SHORT = { a: 'A' } as const
const LONG_LABELS = { long: LONG, short: 'A' } as const
const CHAPTERS = Object.fromEntries(Array.from({ length: 40 }, (_, index) => [String(index + 1), `Chapter ${index + 1}`]))

export function SelectEdge() {
  return (
    <Edge data-edge-component="select" title="Select">
      <Select defaultValue="a">
        <SelectTrigger variant="outline" aria-label="Pick" placeholder="Pick" labels={SHORT} />
        <SelectContent>
          <SelectItem value="a">A</SelectItem>
        </SelectContent>
      </Select>
      <Select defaultValue="long">
        <SelectTrigger variant="outline" aria-label="Pick" placeholder="Pick" labels={LONG_LABELS} data-edge-open="click" />
        <SelectContent>
          <SelectItem value="long" trail="Ctrl+E">
            {LONG}
          </SelectItem>
          <SelectItem value="short">A</SelectItem>
        </SelectContent>
      </Select>
      <Select size="xs" defaultValue="long">
        <SelectTrigger variant="outline" aria-label="Extra small" placeholder="Pick" labels={LONG_LABELS} />
        <SelectContent>
          <SelectItem value="long">{LONG}</SelectItem>
          <SelectItem value="short">A</SelectItem>
        </SelectContent>
      </Select>
      <Select size="xl" defaultValue="long">
        <SelectTrigger variant="outline" aria-label="Extra large" placeholder="Pick" labels={LONG_LABELS} />
        <SelectContent>
          <SelectItem value="long">{LONG}</SelectItem>
          <SelectItem value="short">A</SelectItem>
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger variant="outline" aria-label="Empty" placeholder={LONG} labels={SHORT} />
        <SelectContent>
          <SelectItem value="a">A</SelectItem>
        </SelectContent>
      </Select>
      <Select disabled defaultValue="long">
        <SelectTrigger variant="outline" aria-label="Disabled" placeholder="Pick" labels={LONG_LABELS} />
        <SelectContent>
          <SelectItem value="long">{LONG}</SelectItem>
        </SelectContent>
      </Select>
      <Select defaultValue="20">
        <SelectTrigger variant="outline" aria-label="Many options" placeholder="Pick" labels={CHAPTERS} />
        <SelectContent>
          {Object.entries(CHAPTERS).map(([chapter, title]) => (
            <SelectItem key={chapter} value={chapter}>
              {title}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Edge>
  )
}
