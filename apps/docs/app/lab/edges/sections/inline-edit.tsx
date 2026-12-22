import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { Heading } from '@mattymroz/tessera/heading'
import { InlineEdit } from '@mattymroz/tessera/inline-edit'
import { NumberField } from '@mattymroz/tessera/number-field'
import { Table, TableBody, TableCell, TableRow } from '@mattymroz/tessera/table'
import { Text } from '@mattymroz/tessera/text'
import type { ReactNode } from 'react'
import { Edge, LONG } from '../edge'

const LABELS = { edit: 'Rename', save: 'Save', cancel: 'Cancel' }
const HASH = '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08'

function Row({ label, dir, children }: { readonly label: string; readonly dir?: 'rtl'; readonly children: ReactNode }) {
  return (
    <div dir={dir} className="grid grid-cols-[auto_1fr] items-baseline gap-group">
      <Text>{label}</Text>
      <div className="flex min-w-0 justify-end">{children}</div>
    </div>
  )
}

export function InlineEditEdge() {
  return (
    <Edge data-edge-component="inline-edit" title="Inline edit">
      <div className="flex w-full flex-col gap-card p-2">
        <Heading level={3} variant="display">
          <InlineEdit aria-label="Display" placeholder="Title" defaultValue="Low tide" />
        </Heading>
        <Heading level={3} variant="screen-title">
          <InlineEdit aria-label="Screen title" placeholder="Title" defaultValue={LONG} />
        </Heading>
        <Heading level={3}>
          <InlineEdit variant="buttons" labels={LABELS} aria-label="Title with buttons" placeholder="Title" defaultValue="Low tide" />
        </Heading>
        <Heading level={3}>
          <InlineEdit variant="buttons" size="md" labels={LABELS} aria-label="Long title with buttons" placeholder="Title" defaultValue={LONG} />
        </Heading>
        <Text as="div">
          <InlineEdit aria-label="One character" placeholder="Name" defaultValue="A" />
        </Text>
        <Text as="div">
          <InlineEdit aria-label="Empty" placeholder="Add a name" />
        </Text>
        <Text as="div">
          <InlineEdit aria-label="No spaces" placeholder="Hash" defaultValue={HASH} />
        </Text>
        <Text as="div" variant="description">
          <InlineEdit aria-label="Many lines" multiline placeholder="Add a note" defaultValue={`${LONG}.\n${HASH}`} />
        </Text>
        <Text as="div">
          <InlineEdit aria-label="Disabled" placeholder="Name" defaultValue="Disabled" disabled />
        </Text>
        <Text as="div">
          <InlineEdit aria-label="Read only" placeholder="Name" defaultValue="Read only" readOnly />
        </Text>
        <Text as="div">
          <InlineEdit aria-label="Invalid" placeholder="Name" defaultValue="Invalid" aria-invalid />
        </Text>
        <Text as="div">
          <InlineEdit trigger="double-click" aria-label="Double click" placeholder="Name" defaultValue="chapter-12.psd" fileName />
        </Text>
        <Row label="Author">
          <InlineEdit align="end" aria-label="Author" placeholder="Nobody" defaultValue={LONG} />
        </Row>
        <Row label="Editor">
          <InlineEdit align="end" aria-label="Editor" placeholder="Nobody" defaultValue="Ada Lovelace" />
        </Row>
        <Row label="Year">
          <NumberField variant="inline" aria-label="Year" defaultValue={2026} />
        </Row>
        <Row label="From the right" dir="rtl">
          <InlineEdit align="end" aria-label="From the right" placeholder="Nobody" defaultValue="Ada" />
        </Row>
        <Table aria-label="Files to rename">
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
      </div>
    </Edge>
  )
}
