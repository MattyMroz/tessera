import { Button } from '@mattymroz/tessera/button'
import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { PasswordField } from '@mattymroz/tessera/password-field'
import KeyRound from 'lucide-react/icons/key-round'
import { Edge, LONG } from '../edge'

const EYE = { showLabel: 'Show the password', capsLockLabel: 'Caps Lock is on' } as const
const WORDS = { variant: 'word', showLabel: 'Show', hideLabel: 'Hide', capsLockLabel: 'Caps Lock is on' } as const

export function PasswordFieldEdge() {
  return (
    <Edge data-edge-component="password-field" title="Password field">
      <PasswordField {...EYE} size="xs" aria-label="Extra small" defaultValue="green-lamp-42" />
      <PasswordField {...EYE} size="sm" aria-label="Small" defaultValue="green-lamp-42" />
      <PasswordField {...EYE} size="md" aria-label="Medium" defaultValue="green-lamp-42" />
      <PasswordField {...EYE} aria-label="Large" defaultValue="green-lamp-42" />
      <PasswordField {...EYE} size="xl" aria-label="Extra large" defaultValue="green-lamp-42" />
      <PasswordField {...EYE} aria-label="One character" defaultValue="A" />
      <PasswordField {...EYE} aria-label="Long" defaultValue={LONG} />
      <PasswordField {...EYE} aria-label="Long and revealed" defaultValue={LONG} defaultRevealed />
      <PasswordField {...EYE} aria-label="Empty" placeholder={LONG} />
      <PasswordField {...EYE} aria-label="With an icon" defaultValue={LONG} start={<KeyRound />} />
      <PasswordField {...EYE} aria-label="Disabled" defaultValue={LONG} disabled />
      <PasswordField {...EYE} aria-label="Read only" defaultValue={LONG} readOnly />
      <PasswordField {...EYE} aria-label="Invalid" defaultValue={LONG} aria-invalid />
      <PasswordField {...WORDS} size="xs" aria-label="Extra small with a word" defaultValue={LONG} />
      <PasswordField {...WORDS} aria-label="With a word" defaultValue={LONG} />
      <PasswordField {...WORDS} size="xl" aria-label="Extra large with a word, revealed" defaultValue={LONG} defaultRevealed />
      <PasswordField {...EYE} variant="hold" aria-label="While it is held" defaultValue={LONG} />
      <div dir="rtl">
        <PasswordField {...EYE} aria-label="From the right" defaultValue="green-lamp-42" />
      </div>
      <Field invalid>
        <FieldLabel>{LONG}</FieldLabel>
        <FieldDescription>{LONG}</FieldDescription>
        <PasswordField {...EYE} defaultValue={LONG} />
        <FieldError match>{LONG}</FieldError>
      </Field>
      <PasswordField {...EYE} aria-label="Beside a button" />
      <Button variant="soft">Beside it</Button>
    </Edge>
  )
}
