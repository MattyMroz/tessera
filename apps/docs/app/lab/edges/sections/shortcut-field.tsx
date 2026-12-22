import { Button } from '@mattymroz/tessera/button'
import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { Input } from '@mattymroz/tessera/input'
import { ShortcutField } from '@mattymroz/tessera/shortcut-field'
import { Edge, LONG } from '../edge'

const FIELD = { placeholder: 'No shortcut', recordingLabel: 'Press the keys', clearLabel: 'Clear' } as const
const INLINE = { variant: 'inline', placeholder: 'No shortcut', recordingLabel: 'Press the keys' } as const

export function ShortcutFieldEdge() {
  return (
    <Edge data-edge-component="shortcut-field" title="Shortcut field">
      <ShortcutField {...FIELD} size="xs" aria-label="Extra small" defaultValue="ctrl+shift+k" />
      <ShortcutField {...FIELD} size="sm" aria-label="Small" defaultValue="ctrl+shift+k" />
      <ShortcutField {...FIELD} size="md" aria-label="Medium" defaultValue="ctrl+shift+k" />
      <ShortcutField {...FIELD} aria-label="Large" defaultValue="ctrl+shift+k" />
      <ShortcutField {...FIELD} size="xl" aria-label="Extra large" defaultValue="ctrl+shift+k" />
      <ShortcutField {...FIELD} aria-label="One key" defaultValue="b" />
      <ShortcutField {...FIELD} aria-label="Every modifier" defaultValue="ctrl+alt+shift+meta+pagedown" />
      <ShortcutField {...FIELD} aria-label="Joined" caps="joined" defaultValue="ctrl+alt+shift+pagedown" />
      <ShortcutField {...FIELD} aria-label="Empty" />
      <ShortcutField {...FIELD} aria-label="A long placeholder" placeholder={LONG} recordingLabel={LONG} />
      <ShortcutField {...FIELD} aria-label="German keys" defaultValue="ctrl+space" keyNames={{ ctrl: 'Strg', space: 'Leertaste' }} />
      <ShortcutField {...FIELD} aria-label="Disabled" defaultValue="ctrl+k" disabled />
      <ShortcutField {...FIELD} aria-label="Invalid" defaultValue="ctrl+k" aria-invalid />
      <ShortcutField {...INLINE} aria-label="In a row" defaultValue="ctrl+k" />
      <ShortcutField {...INLINE} aria-label="In a row, empty" />
      <ShortcutField {...INLINE} size="xl" caps="joined" aria-label="In a row, large and joined" defaultValue="ctrl+shift+k" />
      <div dir="rtl">
        <ShortcutField {...FIELD} aria-label="From the right" defaultValue="ctrl+shift+k" />
      </div>
      <Field invalid>
        <FieldLabel>{LONG}</FieldLabel>
        <FieldDescription>{LONG}</FieldDescription>
        <ShortcutField {...FIELD} defaultValue="ctrl+alt+shift+k" />
        <FieldError match>{LONG}</FieldError>
      </Field>
      <Input aria-label="Beside an input" defaultValue="Beside it" />
      <Button variant="soft">Beside it</Button>
    </Edge>
  )
}
