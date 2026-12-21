import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'popover',
  title: 'Popover',
  group: 'Overlays',
  summary: 'A small panel tied to the button that opens it, for a note, a few settings or a short form.',
  use: ['Details or settings that belong to one button.', 'Something people open, change and close without losing their place on the page.'],
  avoid: [
    'A list of commands. Use Menu.',
    'The name of a button. Use Tooltip.',
    'A task that needs full attention, or a question that needs an answer. Use Dialog or Alert dialog.',
  ],
  variants: [
    {
      id: 'A',
      demo: 'Actions',
      title: 'Buttons at the end',
      good: ['Says what happens next and offers a way back.', 'The same order as in Dialog, so the hand knows where to go.'],
      bad: ['A row of buttons is too much for a text people only read.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Corner',
      title: 'Close in the corner',
      good: ['Light, for something to read.', 'The way out is visible, also on touch.'],
      bad: ['The close button takes the end of the title line, so a long title wraps.'],
    },
    {
      id: 'C',
      demo: 'Note',
      title: 'Text alone',
      good: ['The smallest one, for one sentence.'],
      bad: ['No visible way to close it: only Escape or a click outside.', 'Without a title a screen reader has no name for it.'],
    },
  ],
  examples: [
    { demo: 'Rename', title: 'A short form', text: 'Enter in the field saves and closes. The focus goes to the field at once.' },
    { demo: 'BrushSettings', title: 'Settings of a tool', text: 'Every change works at once, so there are no buttons. The focus starts on the first slider, ready for the arrows.' },
    { demo: 'Comments', title: 'A thread', text: 'The panel fits any content. When it is taller than the room in the window, it scrolls inside.' },
  ],
  parts: [
    {
      name: 'Popover',
      text: 'Joins the button and the panel. Renders nothing itself.',
      props: [
        { name: 'open, defaultOpen', type: 'boolean', default: 'false', text: 'Controlled or starting state.' },
        { name: 'onOpenChange', type: '(open: boolean, details) => void', text: 'The panel opened or closed. details.reason says why.' },
        { name: 'modal', type: "boolean | 'trap-focus'", default: 'false', text: 'Blocks the page behind the panel, or only keeps the focus inside.' },
      ],
    },
    {
      name: 'PopoverTrigger',
      text: 'The button that opens the panel. Takes the props of Button.',
      props: [
        { name: 'variant', type: "'solid' | 'soft' | 'outline' | 'raised' | 'ghost'", default: "'ghost'", text: 'How much the button stands out.' },
        { name: 'icon, iconEnd', type: 'ReactNode', text: 'An icon before or after the label. An icon alone needs aria-label.' },
      ],
    },
    {
      name: 'PopoverPopup',
      text: 'The panel. It takes the parts below in this order: title, description, any content, actions, dismiss. Another order is an error.',
      props: [
        { name: 'initialFocus', type: 'boolean | RefObject | function', default: 'the first field or button', text: 'What gets the focus when the panel opens.' },
        { name: 'finalFocus', type: 'boolean | RefObject | function', default: 'the trigger', text: 'What gets the focus when it closes.' },
      ],
    },
    {
      name: 'PopoverTitle, PopoverDescription',
      text: 'The name of the panel and a sentence under it. A screen reader reads them when the panel opens.',
      props: [{ name: 'children', type: 'ReactNode', text: 'The text.' }],
    },
    {
      name: 'PopoverActions',
      text: 'A row of buttons at the end. It wraps when they do not fit.',
      props: [{ name: 'children', type: 'ReactNode', text: 'The buttons, the main one last.' }],
    },
    {
      name: 'PopoverClose',
      text: 'A button that also closes the panel. Takes the props of Button.',
      props: [{ name: 'onClick', type: '(event) => void', text: 'Runs before the panel closes.' }],
    },
    {
      name: 'PopoverDismiss',
      text: 'The close button in the corner.',
      props: [{ name: 'aria-label', type: 'string', required: true, text: 'Names the button for a screen reader.' }],
    },
  ],
  keys: [
    ['Enter, Space', 'On the button: opens the panel and goes to its first field or button.'],
    ['Tab, Shift + Tab', 'The next or the previous control. After the last one the panel closes.'],
    ['Escape', 'Closes the panel and returns to the button.'],
  ],
  pillars: [
    'Space: the text is as far from the top edge as from the side.',
    'Shape: the close button is concentric with the corner of the panel.',
    'Motion: the panel appears and disappears in one frame.',
    'Depth: the overlay level; the material of the theme can make it translucent.',
  ],
}
