import { Button } from '@mattymroz/tessera/button'
import { Field, FieldDescription, FieldError, FieldLabel } from '@mattymroz/tessera/field'
import { Popover, PopoverPopup, PopoverTrigger } from '@mattymroz/tessera/popover'
import { SearchField } from '@mattymroz/tessera/search-field'
import { Edge, LONG } from '../edge'

const ADDRESS = 'https://example.com/archive/2026/december/22/the-longest-address-without-a-single-space.html'

export function SearchFieldEdge() {
  return (
    <Edge data-edge-component="search-field" title="Search field">
      <SearchField size="xs" aria-label="Extra small" placeholder="Find" clearLabel="Clear" shortcut="alt+1" />
      <SearchField size="sm" aria-label="Small" placeholder="Find" clearLabel="Clear" shortcut="alt+2" />
      <SearchField size="md" aria-label="Medium" placeholder="Find" clearLabel="Clear" shortcut="alt+3" />
      <SearchField aria-label="Large" placeholder="Find" clearLabel="Clear" shortcut="alt+4" />
      <SearchField size="xl" aria-label="Extra large" placeholder="Find" clearLabel="Clear" shortcut="alt+5" />
      <SearchField size="xs" aria-label="Extra small with a text" defaultValue={LONG} clearLabel="Clear" />
      <SearchField size="xl" aria-label="Extra large with a text" defaultValue={LONG} clearLabel="Clear" />
      <SearchField aria-label="One character" defaultValue="A" clearLabel="Clear" />
      <SearchField aria-label="An address" defaultValue={ADDRESS} clearLabel="Clear" />
      <SearchField aria-label="A long placeholder" placeholder={LONG} clearLabel="Clear" shortcut="ctrl+alt+shift+6" />
      <SearchField aria-label="Nothing at all" clearLabel="Clear" />
      <SearchField aria-label="Loading" defaultValue="chapter 12" clearLabel="Clear" loading="Searching" />
      <SearchField aria-label="Disabled" defaultValue={LONG} clearLabel="Clear" disabled />
      <SearchField aria-label="Read only" defaultValue={LONG} clearLabel="Clear" readOnly />
      <SearchField aria-label="Invalid" defaultValue={LONG} clearLabel="Clear" aria-invalid />
      <SearchField variant="button" size="xs" aria-label="Extra small with a button" placeholder="Find" clearLabel="Clear" searchLabel="Search" />
      <SearchField variant="button" aria-label="With a button" defaultValue={LONG} clearLabel="Clear" searchLabel="Search" />
      <SearchField variant="button" size="xl" aria-label="Extra large with a button" defaultValue="A" clearLabel="Clear" searchLabel="Search" loading="Searching" />
      <SearchField variant="icon" size="xs" aria-label="Extra small icon" placeholder="Find" clearLabel="Clear" />
      <SearchField variant="icon" aria-label="Icon" placeholder={LONG} clearLabel="Clear" />
      <SearchField variant="icon" size="xl" aria-label="Extra large icon with a text" defaultValue={LONG} clearLabel="Clear" />
      <div dir="rtl">
        <SearchField aria-label="From the right" placeholder="Find" clearLabel="Clear" shortcut="alt+7" />
      </div>
      <Field invalid>
        <FieldLabel>{LONG}</FieldLabel>
        <FieldDescription>{LONG}</FieldDescription>
        <SearchField defaultValue={LONG} clearLabel="Clear" />
        <FieldError match>{LONG}</FieldError>
      </Field>
      <Popover>
        <PopoverTrigger variant="outline">Search in a popover</PopoverTrigger>
        <PopoverPopup aria-label="Search in a popover">
          <SearchField aria-label="In a popover" placeholder={LONG} clearLabel="Clear" shortcut="alt+8" />
        </PopoverPopup>
      </Popover>
      <SearchField aria-label="Beside a button" placeholder="Find" clearLabel="Clear" />
      <Button variant="soft">Beside it</Button>
    </Edge>
  )
}
