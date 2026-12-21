import { Button } from '@mattymroz/tessera/button'
import { Input } from '@mattymroz/tessera/input'
import Plus from 'lucide-react/icons/plus'
import { Edge, LONG } from '../edge'

export function InputEdge() {
  return (
    <Edge data-edge-component="input" title="Input">
      <Input aria-label="One character" defaultValue="A" />
      <Input aria-label="Long value" defaultValue={LONG} />
      <Input aria-label="With a clear button" placeholder={LONG} end={<Button size="sm" aria-label="Clear" icon={<Plus />} />} />
      <Input size="xs" aria-label="Extra small" defaultValue={LONG} start={<Plus />} end={<Button size="xs" aria-label="Clear the small one" icon={<Plus />} />} />
      <Input size="xl" aria-label="Extra large" defaultValue={LONG} start={<Plus />} end={<Button size="lg" aria-label="Clear the large one" icon={<Plus />} />} />
      <Input aria-label="Empty" />
      <Input aria-label="Disabled" defaultValue={LONG} disabled />
      <Input aria-label="Read only" defaultValue={LONG} readOnly />
      <Input aria-label="Invalid" defaultValue={LONG} aria-invalid />
    </Edge>
  )
}
