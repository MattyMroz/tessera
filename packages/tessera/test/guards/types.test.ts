import { expect, test } from 'vitest'
import { judgeTypes } from './types'

const PARTS = {
  button: ['Button'],
  checkbox: ['Checkbox', 'CheckboxGroup'],
  dialog: ['Dialog', 'DialogClose'],
  field: ['Field'],
  'inline-edit': ['InlineEdit'],
  input: ['Input'],
  radio: ['Radio', 'RadioGroup'],
  select: ['Select'],
  slider: ['Slider'],
  switch: ['Switch'],
  'toggle-group': ['ToggleGroup', 'ToggleGroupItem'],
  tooltip: ['Tooltip'],
}

const HEADER = [
  "import type { Dispatch, RefObject, SetStateAction } from 'react'",
  ...Object.entries(PARTS).map(([element, parts]) => `import { ${parts.join(', ')} } from '@mattymroz/tessera/${element}'`),
  "type Language = 'en' | 'pl'",
  "declare const ITEMS: readonly [{ readonly id: 'en'; readonly title: string }, { readonly id: 'pl'; readonly title: string }]",
  'declare const [language, setLanguage]: [Language, Dispatch<SetStateAction<Language>>]',
  'declare const [none, setNone]: [Language | null, Dispatch<SetStateAction<Language | null>>]',
  'declare const [languages, setLanguages]: [readonly Language[], Dispatch<SetStateAction<readonly Language[]>>]',
  'declare const button: RefObject<HTMLButtonElement | null>',
  'declare const input: RefObject<HTMLInputElement | null>',
]

const GOOD = {
  'select with a state of its own type': '<Select label="x" items={ITEMS} placeholder="x" value={language} onValueChange={setLanguage} />',
  'select with nothing chosen': '<Select label="x" items={ITEMS} placeholder="x" value={none} onValueChange={setNone} />',
  'select with a ref, an id and an answer to leaving': '<Select label="x" items={ITEMS} placeholder="x" ref={button} id="x" onBlur={() => undefined} data-x="" />',
  'select with sections and single items': "<Select label=\"x\" placeholder=\"x\" items={[{ id: 'a', title: 'A' }, { title: 'B', items: [{ id: 'c', title: 'C' }] }]} />",
  'toggle group with a state of its own type': '<ToggleGroup label="x" value={language} onValueChange={setLanguage}>x</ToggleGroup>',
  'toggle group with nothing chosen': '<ToggleGroup label="x" value={none} onValueChange={setNone}>x</ToggleGroup>',
  'radio group with a state of its own type': '<RadioGroup label="x" value={language} onValueChange={setLanguage}>x</RadioGroup>',
  'radio group with nothing chosen': '<RadioGroup label="x" defaultValue={null} value={none} onValueChange={setNone}>x</RadioGroup>',
  'checkbox group with a state of its own type': '<CheckboxGroup label="x" chosenItems={languages} onChosenItemsChange={setLanguages}>x</CheckboxGroup>',
  'slider with a pair': '<Slider range label="x" lowLabel="x" highLabel="x" value={[1, 2]} onValueChange={([low, high]) => low + high} />',
  'dialog with a form, a ref and a name for its button': '<Dialog trigger={<Button>x</Button>} ref={button} aria-label="x" title="x" closeLabel="x" onSubmit={(event) => event.preventDefault()} />',
  'dialog in a tooltip': '<Tooltip label="x"><Dialog trigger={<Button>x</Button>} title="x" closeLabel="x" /></Tooltip>',
  'dialog close with a look': '<DialogClose variant="ghost" onClick={() => undefined}>x</DialogClose>',
  'input and inline edit with a ref': '[<Input key="a" label="x" ref={input} />, <InlineEdit key="b" label="x" ref={input} />]',
}

const BAD = {
  'select with a value that is no item': '<Select label="x" items={ITEMS} placeholder="x" value="typo" />',
  'select with children': '<Select label="x" items={ITEMS} placeholder="x">x</Select>',
  'slider with a pair for one grip': '<Slider label="x" value={[1, 2]} />',
  'slider with one number for two grips': '<Slider range label="x" lowLabel="x" highLabel="x" value={1} />',
  'slider with two grips without names': '<Slider range label="x" value={[1, 2]} />',
  'dialog close that sends a form': '<DialogClose type="submit">x</DialogClose>',
  'dialog close that is a link': '<DialogClose href="/x">x</DialogClose>',
  'dialog button of another type': '<Dialog trigger={<Button>x</Button>} type="submit" title="x" closeLabel="x" />',
  'inline edit of another type': '<InlineEdit label="x" type="checkbox" />',
  'checkbox without words and a name': '<Checkbox />',
  'checkbox with words and a name': '<Checkbox label="x">x</Checkbox>',
  'checkbox with a description of nothing': '<Checkbox label="x" description="x" />',
  'switch of another size': '<Switch size="sm">x</Switch>',
  'tooltip on words': '<Tooltip label="x">words</Tooltip>',
  'a second name for an input': '<Input label="x" aria-label="y" />',
  'a second name for a select': '<Select label="x" items={ITEMS} placeholder="x" aria-label="y" />',
  'a second name for a toggle group': '<ToggleGroup label="x" aria-label="y">x</ToggleGroup>',
  'a second name for a radio group': '<RadioGroup label="x" aria-label="y"><Radio value="x">x</Radio></RadioGroup>',
  'a second name for a checkbox group': '<CheckboxGroup label="x" aria-label="y">x</CheckboxGroup>',
  'a second name for a slider': '<Slider label="x" aria-label="y" />',
  'a first value of the browser': '<Field label="x" defaultValue="x"><Input /></Field>',
  'a look of its own': '<Button style={{ margin: 0 }}>x</Button>',
}

test('types take every good use of an element and refuse every mistake', () => {
  expect(judgeTypes(HEADER, GOOD, BAD)).toEqual([])
})

test('a good use that is refused and a mistake that is taken are found', () => {
  const problems = judgeTypes([], { 'a number': 'Math.max(1, "2")' }, { 'a mistake': 'Math.max(1, 2)' })
  expect(problems).toEqual([expect.stringMatching(/^a number is refused: Argument of type/), 'a mistake is taken'])
})
