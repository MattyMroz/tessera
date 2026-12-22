import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { Heading } from '@mattymroz/tessera/heading'
import { InlineEdit } from '@mattymroz/tessera/inline-edit'
import { NumberField } from '@mattymroz/tessera/number-field'
import { Table, TableBody, TableCell, TableRow } from '@mattymroz/tessera/table'
import { Text } from '@mattymroz/tessera/text'
import { Edge, LONG } from '../edge'

const LABELS = { edit: 'Rename', save: 'Save', cancel: 'Cancel' }
const HASH = '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08'

export function InlineEditEdge() {
  return (
    <Edge data-edge-component="inline-edit" title="Inline edit">
      <Heading level={3} variant="display">
        <InlineEdit aria-label="Display" placeholder="Title" defaultValue="Low tide" />
      </Heading>
      <Heading level={3} variant="display">
        Low tide
      </Heading>
      <Heading level={3} variant="screen-title">
        <InlineEdit aria-label="Screen title" placeholder="Title" defaultValue={LONG} />
      </Heading>
      <Heading level={3}>
        <InlineEdit variant="buttons" labels={LABELS} aria-label="Title with buttons" placeholder="Title" defaultValue="Low tide" />
      </Heading>
      <Heading level={3}>
        <InlineEdit variant="buttons" labels={LABELS} aria-label="Long title with buttons" placeholder="Title" defaultValue={LONG} />
      </Heading>
      <Text>
        <InlineEdit aria-label="One character" placeholder="Name" defaultValue="A" />
      </Text>
      <Text>
        <InlineEdit aria-label="Empty" placeholder="Add a name" />
      </Text>
      <Text>
        <InlineEdit aria-label="No spaces" placeholder="Hash" defaultValue={HASH} />
      </Text>
      <Text variant="description">
        <InlineEdit aria-label="Many lines" multiline placeholder="Add a note" defaultValue={`${LONG}.\n${LONG}.`} />
      </Text>
      <Text>
        <InlineEdit aria-label="Disabled" placeholder="Name" defaultValue="Disabled" disabled />
      </Text>
      <Text>
        <InlineEdit aria-label="Read only" placeholder="Name" defaultValue="Read only" readOnly />
      </Text>
      <Text>
        <InlineEdit aria-label="Invalid" placeholder="Name" defaultValue="Invalid" aria-invalid />
      </Text>
      <Text>
        <InlineEdit trigger="double-click" aria-label="Double click" placeholder="Name" defaultValue="chapter-12.psd" fileName />
      </Text>
      <div className="grid w-full grid-cols-[auto_1fr] items-baseline justify-items-end gap-group">
        <Text>Author</Text>
        <InlineEdit align="end" aria-label="Author" placeholder="Nobody" defaultValue={LONG} />
        <Text>Editor</Text>
        <InlineEdit align="end" aria-label="Editor" placeholder="Nobody" defaultValue="Ada Lovelace" />
      </div>
      <div className="flex w-full items-baseline justify-between gap-group">
        <Text>Year</Text>
        <NumberField variant="inline" aria-label="Year" defaultValue={2026} />
      </div>
      <div dir="rtl" className="flex w-full items-baseline justify-between gap-group">
        <Text>From the right</Text>
        <InlineEdit align="end" aria-label="From the right" placeholder="Nobody" defaultValue="Ada" />
      </div>
      <Table aria-label="Files">
        <TableBody>
          <TableRow>
            <TableCell>
              <InlineEdit trigger="double-click" aria-label="File" placeholder="Name" defaultValue={LONG} />
            </TableCell>
            <TableCell numeric>24</TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <Field invalid>
        <FieldLabel>{LONG}</FieldLabel>
        <FieldDescription>{LONG}</FieldDescription>
        <InlineEdit placeholder="Name" defaultValue={LONG} />
        <FieldError match>{LONG}</FieldError>
      </Field>
    </Edge>
  )
}
