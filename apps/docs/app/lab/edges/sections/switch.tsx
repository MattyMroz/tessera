import { Field, FieldLabel } from '@mattymroz/tessera/field'
import { Switch } from '@mattymroz/tessera/switch'
import { Edge, LONG } from '../edge'

export function SwitchEdge() {
  return (
    <Edge data-edge-component="switch" title="Switch">
      <Switch size="xs" aria-label="Extra small" defaultChecked />
      <Switch size="xl" aria-label="Extra large" />
      <Switch size="xs" defaultChecked>
        A
      </Switch>
      <Switch size="xl">{LONG}</Switch>
      <Switch disabled defaultChecked>
        {LONG}
      </Switch>
      <Field>
        <FieldLabel>Keep the panels transparent while the export of the whole chapter runs</FieldLabel>
        <Switch defaultChecked />
      </Field>
    </Edge>
  )
}
