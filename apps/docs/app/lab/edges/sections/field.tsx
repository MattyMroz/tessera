import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { Input } from '@mattymroz/tessera/input'
import { Switch } from '@mattymroz/tessera/switch'
import { Textarea } from '@mattymroz/tessera/textarea'
import Link from 'lucide-react/icons/link'
import { Edge, LONG } from '../edge'

export function FieldEdge() {
  return (
    <Edge data-edge-component="field" title="Field">
      <Field>
        <FieldLabel>A</FieldLabel>
        <Input defaultValue="A" />
      </Field>
      <Field disabled>
        <FieldLabel>{LONG}</FieldLabel>
        <FieldDescription>{LONG}</FieldDescription>
        <Input placeholder={LONG} />
      </Field>
      <Field>
        <FieldLabel>{LONG}</FieldLabel>
        <FieldDescription>{LONG}</FieldDescription>
        <Switch />
      </Field>
      <Field>
        <FieldLabel>{LONG}</FieldLabel>
        <Textarea limit={LONG.length} defaultValue={`${LONG}.`} />
        <FieldError match>{LONG}</FieldError>
      </Field>
      <Field invalid>
        <FieldLabel>{LONG}</FieldLabel>
        <FieldDescription>{LONG}</FieldDescription>
        <Input defaultValue={LONG} start={<Link />} />
        <FieldError match>{LONG}</FieldError>
      </Field>
    </Edge>
  )
}
