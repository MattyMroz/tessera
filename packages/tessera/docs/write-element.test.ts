import { expect, test } from 'vitest'
import { findElement, readLibrary } from './fixtures/read-library.ts'
import { writeElement } from './write-element.ts'

const MENU = `# Menu

A list of actions that opens from a button.

\`\`\`tsx
'use client'

import { useState } from 'react'
import { Button } from '../button/button'
import { Menu, MenuItem, MenuLine } from './menu'

const NAMES = ['Rename', 'Duplicate'] as const

type Name = (typeof NAMES)[number]

const labelOf = (name: Name): string => \`\${name} the page\`

export function Preview() {
  const [done, setDone] = useState<Name>('Rename')
  return (
    <Menu trigger={<Button>{done}</Button>}>
      {NAMES.map((name) => (
        <MenuItem key={name} onSelect={() => setDone(name)}>
          {labelOf(name)}
        </MenuItem>
      ))}
      <MenuLine />
    </Menu>
  )
}
\`\`\`

## Menu

- \`trigger\`: \`ReactElement\`, required. The element that opens the menu.
- \`children\`: \`ReactNode\`, required. Rows and lines.
- \`open\`: \`boolean\`. Whether the menu is open, when the app holds the state.
- \`onOpenChange\`: \`(open: boolean) => void\`. Runs when the menu opens or closes.

## MenuItem

- \`children\`: \`string\`, required. The name of the action.
- \`onSelect\`: \`() => void\`, required in some cases. Runs when the row is chosen.
- \`href\`: \`string\`, required in some cases. Where the row leads, instead of running an action.
- \`icon\`: \`ReactNode\`. A sign before the name.
- \`tone\`: \`'neutral' | 'danger'\`, default \`'neutral'\`. Danger marks an action that destroys something.
- \`shortcut\`: \`string\`. The keys that run the same action without the menu.

## MenuLine

No props.

## Keyboard

- ArrowDown, ArrowUp: Moves to the next or the previous row.
- Escape: Closes the menu and gives the focus back.
`

const TABLE_PROPS = `## \`Table<Item extends { readonly id: string }>\`

- \`label\`: \`string\`, required. The name of the table for screen readers.
- \`columns\`: \`readonly TableColumn<Item>[]\`, required. What each column shows.
- \`items\`: \`readonly Item[]\`, required. The data, one object with an id for each row.
- \`sort\`: \`TableSort | null\`, default \`null\`. The sorted column; null means the order of items.
- \`onChosenItemsChange\`: \`(ids: readonly string[]) => void\`, required in some cases. Runs when a choice changes, with all chosen ids.
- \`chosenItems\`: \`readonly string[]\`, default \`[]\`. The ids of the chosen rows.
- \`chooseLabel\`: \`(item: Item) => string\`, required in some cases. The name of the sign that chooses one row.

## Types

\`\`\`ts
type TableColumn<Item> = {
  readonly id: string;
  readonly title: string;
  readonly label?: string;
  readonly cell: (item: Item) => ReactNode;
  readonly compare?: Compare<Item>;
}

type Compare<Item> = (first: Item, second: Item) => number

type TableSort = {
  readonly column: string;
  readonly direction: 'up' | 'down';
}
\`\`\`
`

const library = await readLibrary('library')

test('a document says what the element is for, shows it with all it uses, and lists its props and keys', () => {
  expect(writeElement(findElement(library, 'menu'))).toBe(MENU)
})

test('a document writes out the types that an application has to fill', () => {
  expect(writeElement(findElement(library, 'table')).endsWith(TABLE_PROPS)).toBe(true)
})

test('a document says when native attributes go to the root', () => {
  expect(writeElement(findElement(library, 'button'))).toContain('- Also takes `ref` and the native attributes of its root')
})
