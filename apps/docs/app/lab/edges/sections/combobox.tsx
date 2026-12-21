import { Combobox, ComboboxContent, ComboboxInput } from '@mattymroz/tessera/combobox'
import { Field, FieldLabel } from '@mattymroz/tessera/field'
import Search from 'lucide-react/icons/search'
import { Edge, LONG } from '../edge'

const LETTERS = [
  { value: 'a', label: 'A' },
  { value: 'b', label: 'B' },
]
const LONG_LABELS = [
  { value: 'long', label: LONG },
  { value: 'short', label: 'A' },
]
const CHAPTERS = Array.from({ length: 60 }, (_, index) => ({ value: String(index + 1), label: `Chapter ${index + 1}` }))

export function ComboboxEdge() {
  return (
    <Edge data-edge-component="combobox" title="Combobox">
      <Combobox size="xs" options={LETTERS} defaultValue="a">
        <ComboboxInput aria-label="Extra small" clearLabel="Clear" />
        <ComboboxContent empty="None" />
      </Combobox>
      <Combobox size="xl" options={CHAPTERS} defaultValue="60">
        <ComboboxInput aria-label="Extra large with many options" start={<Search />} clearLabel="Clear" />
        <ComboboxContent empty="None" />
      </Combobox>
      <Combobox options={LONG_LABELS} defaultValue="long">
        <ComboboxInput aria-label="Long value" start={<Search />} clearLabel="Clear" data-edge-open="click" />
        <ComboboxContent empty={LONG} />
      </Combobox>
      <Combobox options={LETTERS}>
        <ComboboxInput aria-label="Nothing chosen" placeholder={LONG} clearLabel="Clear" />
        <ComboboxContent empty="None" />
      </Combobox>
      <Combobox options={[]}>
        <ComboboxInput aria-label="No options" placeholder="No options" />
        <ComboboxContent empty={LONG} />
      </Combobox>
      <Combobox options={LETTERS} defaultValue="b" disabled>
        <ComboboxInput aria-label="Disabled" clearLabel="Clear" />
        <ComboboxContent empty="None" />
      </Combobox>
      <Field invalid>
        <FieldLabel>{LONG}</FieldLabel>
        <Combobox options={LONG_LABELS} defaultValue="long">
          <ComboboxInput clearLabel="Clear" />
          <ComboboxContent empty="None" />
        </Combobox>
      </Field>
    </Edge>
  )
}
