import { Box } from '@mattymroz/tessera/blocks/box'
import { Field } from '@mattymroz/tessera/blocks/field'
import { Surface } from '@mattymroz/tessera/blocks/surface'
import { Text, TYPED } from '@mattymroz/tessera/blocks/text'

function Places({ aside, error }: { readonly aside?: boolean; readonly error?: string }) {
  return (
    <Field
      aside={aside}
      label={<Text kind="label">Name</Text>}
      value={<Text quiet>12 of 80</Text>}
      control={<Box look="field" invalid={error !== undefined} input={<input {...TYPED} aria-label="Control" defaultValue="Control" />} />}
      hint={
        <Text kind="caption" quiet>
          Hint
        </Text>
      }
      error={
        error && (
          <Text kind="caption" tone="danger">
            {error}
          </Text>
        )
      }
    />
  )
}

export function Preview() {
  return (
    <Surface level="card" width="narrow">
      <Places />
      <Places error="Error" />
    </Surface>
  )
}

export function Aside() {
  return (
    <Surface level="card" width="medium">
      <Places aside />
      <Places aside error="Error" />
    </Surface>
  )
}
