import { Input } from '@mattymroz/tessera/input'
import { Spinner } from '@mattymroz/tessera/spinner'
import { Text } from '@mattymroz/tessera/text'
import { Edge, LONG } from '../edge'

export function SpinnerEdge() {
  return (
    <Edge data-edge-component="spinner" title="Spinner">
      <Spinner size="xs" aria-label="Extra small" />
      <Spinner size="xl" variant="ring" aria-label="Extra large" />
      <Input aria-label="A name that is being checked" defaultValue={LONG} end={<Spinner aria-label="Checking the name" />} />
      <div className="flex w-full items-center gap-inset">
        <Spinner aria-hidden />
        <Text variant="description">{LONG}</Text>
      </div>
    </Edge>
  )
}
