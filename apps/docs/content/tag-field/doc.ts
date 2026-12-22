import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'tag-field',
  title: 'Tag field',
  group: 'Inputs',
  summary: 'A field for several short values at once: picked from a list, typed with Enter or a comma, or pasted as a whole list.',
  use: [
    'Many values from a long list: genres, people, languages.',
    'Labels that people make up themselves.',
    'A list that someone already has in a sheet or a message.',
  ],
  avoid: [
    'One value. Use Combobox or Select.',
    'Up to six options that are always the same. Checkboxes show them all at once.',
    'Sentences. A tag shows 24 characters.',
  ],
  variants: [
    {
      id: 'A',
      demo: 'Inside',
      title: 'Tags in the field',
      good: ['Every tag is in sight and one press away from being removed.', 'One line of tags is exactly as tall as an Input beside it.'],
      bad: ['The field grows with the tags and moves what is under it.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Line',
      title: 'One line and a number',
      good: ['The height never changes, so a row of filters or a table stays still.'],
      bad: ['The rest is behind a number: rest the pointer on it, or open the list, to see them.', 'A new tag may go straight behind the number.'],
    },
    {
      id: 'C',
      demo: 'Below',
      title: 'Tags under the field',
      good: ['The text always starts in the same place.', 'Reads well when there are many tags.'],
      bad: ['Takes a second row from the first tag on.', 'The tags are further from the text that made them.'],
    },
  ],
  examples: [
    { demo: 'AnyText', title: 'Any text', text: 'Without a list every text becomes a tag. Paste “rain, snow, night” and the first two are added, while the old “night” flashes.' },
    { demo: 'AddNew', title: 'A list that grows', text: 'With addLabel a text that is not on the list gets a row of its own that adds it.' },
    { demo: 'WithFiles', title: 'In a form', text: 'The label is above the field, not beside it, so the tags have the whole width to grow into.' },
    { demo: 'States', title: 'Read only, disabled and invalid', text: 'Tags that cannot be removed have no cross.' },
  ],
  parts: [
    {
      name: 'TagField',
      text: 'The whole field. Every other prop of the text input, such as placeholder, id or aria-label, reaches the input.',
      props: [
        { name: 'removeLabel', type: '(tag: string) => string', required: true, text: 'Names the cross of a tag for a screen reader.' },
        { name: 'changeLabel', type: "(tags: string, news: 'added' | 'removed' | 'repeated') => string", required: true, text: 'Read by a screen reader after a change. A tag that was already there is repeated.' },
        { name: 'options', type: 'readonly { value, label }[]', text: 'The list to pick from. Without it any text becomes a tag.' },
        { name: 'empty', type: 'ReactNode', required: true, text: 'Shown in the list when nothing matches. Only with options.' },
        { name: 'addLabel', type: '(text: string) => string', text: 'Lets a text outside the list become a tag, and names the row that adds it.' },
        { name: 'value, defaultValue', type: 'readonly string[]', default: '[]', text: 'Controlled or starting tags.' },
        { name: 'onValueChange', type: '(tags: string[]) => void', text: 'A tag was added or removed.' },
        { name: 'variant', type: "'inside' | 'line' | 'below'", default: "'inside'", text: 'Where the tags are.' },
        { name: 'start', type: 'ReactNode', text: 'An icon before the first tag.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'The height of a line, the same as in Input.' },
        { name: 'name', type: 'string', text: 'Sends every tag with the form under this name.' },
        { name: 'disabled, readOnly, required', type: 'boolean', default: 'false', text: 'The same as in Input.' },
      ],
    },
  ],
  keys: [
    ['Enter', 'Picks the highlighted option, or adds the text as a tag.'],
    [', or ;', 'Adds the text before it as a tag.'],
    ['Backspace', 'In an empty field: removes the last tag. On a tag: removes it.'],
    ['Arrow Left, Arrow Right', 'From the start of the text to the tags, along them, and back.'],
    ['Delete', 'On a tag: removes it.'],
    ['Arrow Down, Arrow Up', 'Opens the list and moves along it.'],
    ['Escape', 'Closes the list. The tags stay.'],
  ],
  pillars: [
    'Size: a tag is the field minus the same gap on every side, so one line equals an Input.',
    'Shape: the round end of a tag has the same centre as the round end of the field.',
    'Motion: a new tag grows from 0.9 in 220 ms; nothing else slides.',
    'Color: white tags on the grey of the field, and black for the one chosen with the arrows.',
  ],
}
