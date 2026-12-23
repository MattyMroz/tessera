import { expect, test } from 'vitest'
import { findElement, listProps, readLibrary } from './fixtures/read-library.ts'

const api = await readLibrary('library')

const button = findElement(api, 'button')
const hint = findElement(api, 'hint')
const menu = findElement(api, 'menu')
const select = findElement(api, 'select')
const sortableList = findElement(api, 'sortable-list')
const table = findElement(api, 'table')
const text = findElement(api, 'text')

test('a prop is required always, never, or only where the other props do not allow leaving it out', () => {
  expect(listProps(button, 'required')).toEqual({
    children: 'sometimes',
    variant: 'sometimes',
    tone: 'never',
    icon: 'sometimes',
    label: 'sometimes',
    busy: 'never',
    onClick: 'never',
  })
  expect(listProps(table, 'required')).toEqual({
    label: 'always',
    columns: 'always',
    items: 'always',
    sort: 'never',
    onChosenItemsChange: 'sometimes',
    chosenItems: 'never',
    chooseLabel: 'sometimes',
  })
  expect(listProps(menu, 'required', 1)).toEqual({ children: 'always', onSelect: 'sometimes', href: 'sometimes', icon: 'never', tone: 'never', shortcut: 'never' })
})

test('values stand in the order in which the code lists them', () => {
  expect(listProps(button, 'values')).toMatchObject({ variant: ['solid', 'soft', 'raised', 'ghost'], tone: ['danger'], label: undefined })
  expect(listProps(select, 'values')).toMatchObject({ side: ['top', 'bottom', 'left', 'right', 'inline-end', 'inline-start'] })
  expect(sortableList.types.at(-1)?.code).toBe("type Moment = 'lifted' | 'moved' | 'dropped' | 'returned'")
})

test('a default is the value after ??, also a constant or one written in a helper, but not of another thing with the same name', () => {
  expect(listProps(button, 'default')).toMatchObject({ variant: "'solid'", busy: 'false', tone: undefined })
  expect(listProps(select, 'default')).toMatchObject({ side: "'bottom'", value: 'null' })
  expect(listProps(table, 'default')).toMatchObject({ sort: 'null', chosenItems: '[]', label: undefined })
})

test('a prop that an element passes on has the default of the component that takes it, and one it keeps has none', () => {
  expect(listProps(menu, 'default', 1)).toMatchObject({ tone: "'neutral'", icon: undefined })
  expect(listProps(hint, 'default')).toEqual({ children: undefined, tone: "'neutral'", level: undefined, head: undefined })
})

test('props of Base UI are listed, and native attributes only when they have a sentence', () => {
  expect(Object.keys(listProps(select, 'type'))).toEqual(['items', 'placeholder', 'value', 'defaultValue', 'onValueChange', 'side', 'name', 'required'])
  expect(listProps(button, 'type').onClick).toBe('MouseEventHandler<HTMLButtonElement>')
  expect(button.parts.map(({ takesNative }) => takesNative)).toEqual([true])
  expect(menu.parts.map(({ takesNative }) => takesNative)).toEqual([false, false, false])
})

test('an element with a tag of choice lists the attributes of its usual tag and says what a tag can be', () => {
  expect(listProps(text, 'type')).toEqual({ children: 'ReactNode', as: 'ElementType', quiet: 'boolean', id: 'string' })
  expect(listProps(text, 'default').as).toBe("'p'")
  expect(text.parts.map(({ takesNative, generics }) => [takesNative, generics])).toEqual([[true, undefined]])
})

test('a prop that two shapes write in the same way has one type', () => {
  expect(listProps(sortableList, 'type')).toMatchObject({ order: 'readonly string[]', onOrderChange: '(order: readonly string[]) => void' })
  expect(listProps(sortableList, 'required')).toMatchObject({ order: 'never', onOrderChange: 'never' })
})

test('a generic keeps its name, so the props that share it are seen', () => {
  expect(listProps(select, 'type')).toMatchObject({ value: 'Value | null', defaultValue: 'Value', onValueChange: '(value: Value) => void' })
  expect(select.parts[0]?.generics).toBe('Value extends string = string')
})

test('types of the library that a prop names are written out, with the types they name', () => {
  expect(table.types.map(({ name }) => name)).toEqual(['TableColumn', 'Compare', 'TableSort'])
  expect(table.parts[0]?.generics).toBe('Item extends { readonly id: string }')
})

test('parts stand in the order of the document, and a part without props is not lost', () => {
  expect(menu.parts.map(({ name, props }) => [name, props.length])).toEqual([['Menu', 4], ['MenuItem', 6], ['MenuLine', 0]])
})

test('blocks and elements come from imports that bring code, also through private files', () => {
  expect(api.elements.map(({ name, blocks, elements }) => [name, blocks, elements])).toEqual([
    ['button', ['ring', 'row'], []],
    ['hint', ['row'], []],
    ['menu', ['row'], []],
    ['select', ['row'], []],
    ['sortable-list', ['row'], []],
    ['table', ['row'], ['button']],
    ['text', [], []],
  ])
})

test('pillars stand in the order of the stylesheet, each with the values it gives away', () => {
  expect(api.pillars.map(({ name, title, values }) => [name, title, values])).toEqual([
    ['size', 'Size', ['--ts-size-cell', '--ts-size-inner']],
    ['fit', 'Fit', ['--ts-fit-near']],
  ])
})

test('a block has places for content and axes with values', () => {
  const [ring, row] = api.blocks
  expect(ring?.parts).toEqual([{ name: 'ring', places: [], axes: [{ name: 'place', type: "'outside' | 'inside'", values: ['outside', 'inside'], required: 'always' }] }])
  expect(row?.summary).toBe('A cell as wide as its list.')
  expect(row?.parts).toEqual([
    {
      name: 'Row',
      places: ['icon', 'children'],
      axes: [
        { name: 'tone', type: "'neutral' | 'danger'", values: ['neutral', 'danger'], required: 'never', default: "'neutral'" },
        { name: 'level', type: 'number', required: 'never', default: '0' },
        { name: 'head', type: 'boolean', required: 'never', default: 'false' },
      ],
    },
  ])
})
