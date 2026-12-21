import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'dialog',
  title: 'Dialog',
  group: 'Overlays',
  summary: 'A window over the page that holds one task until it is done or closed, and only fades in and out.',
  use: ['A short task that needs full attention: create, invite, export.', 'The page behind does not matter until the task is done.'],
  avoid: [
    'A question with a yes and a no. Use Alert dialog.',
    'Details or settings of one button. Use Popover.',
    'A long form or several steps. Give it a page of its own.',
  ],
  variants: [
    {
      id: 'A',
      demo: 'Actions',
      title: 'Buttons at the end',
      good: ['Two clear ways out, in reading order: back, then forward.', 'Nothing at the top competes with the title.'],
      bad: ['The way back is a word to read, not a sign to recognize.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Corner',
      title: 'Close in the corner',
      good: ['Enough for something people only read.', 'Everyone knows what the cross does.'],
      bad: ['Leaves open whether closing also saves.', 'Far from the thumb on a phone.'],
    },
    {
      id: 'C',
      demo: 'Both',
      title: 'Both',
      good: ['Whatever people look for is there.'],
      bad: ['The cross and Cancel do the same, so one of them is noise.'],
    },
  ],
  examples: [
    { demo: 'Invite', title: 'A form', text: 'The page holds the state and closes the window after a valid submit. An error stays with its field.' },
    { demo: 'LongText', title: 'A long text', text: 'Only the text scrolls, so the title and the buttons stay in sight. A window taller than the screen scrolls as a whole.' },
    { demo: 'MenuInside', title: 'Menus inside', text: 'Popups opened from the window lie above it, and Escape closes only the top one.' },
  ],
  parts: [
    {
      name: 'Dialog',
      text: 'Joins the button and the window. Renders nothing itself.',
      props: [
        { name: 'open, defaultOpen', type: 'boolean', default: 'false', text: 'Controlled or starting state.' },
        { name: 'onOpenChange', type: '(open: boolean, details) => void', text: 'The window opened or closed. details.reason says why.' },
        { name: 'modal', type: "boolean | 'trap-focus'", default: 'true', text: 'Blocks the page behind and locks its scroll, or only keeps the focus inside.' },
        { name: 'disablePointerDismissal', type: 'boolean', default: 'false', text: 'A click outside no longer closes the window.' },
      ],
    },
    {
      name: 'DialogTrigger',
      text: 'The button that opens the window. Takes the props of Button.',
      props: [
        { name: 'variant', type: "'solid' | 'soft' | 'outline' | 'raised' | 'ghost'", default: "'ghost'", text: 'How much the button stands out.' },
        { name: 'icon, iconEnd', type: 'ReactNode', text: 'An icon before or after the label. An icon alone needs aria-label.' },
      ],
    },
    {
      name: 'DialogPopup',
      text: 'The window. It takes the parts below in this order: title, description, any content, actions, dismiss. Another order is an error.',
      props: [
        { name: 'initialFocus', type: 'boolean | RefObject | function', default: 'the first field or button', text: 'What gets the focus when the window opens.' },
        { name: 'finalFocus', type: 'boolean | RefObject | function', default: 'the trigger', text: 'What gets the focus when it closes.' },
      ],
    },
    {
      name: 'DialogTitle, DialogDescription',
      text: 'The name of the window and a sentence under it. A screen reader reads them when the window opens.',
      props: [{ name: 'children', type: 'ReactNode', text: 'The text.' }],
    },
    {
      name: 'DialogActions',
      text: 'A row of buttons at the end. On a page narrower than 400 px it turns into a column.',
      props: [{ name: 'children', type: 'ReactNode', text: 'The buttons, the main one last.' }],
    },
    {
      name: 'DialogClose',
      text: 'A button that also closes the window. Takes the props of Button.',
      props: [{ name: 'onClick', type: '(event) => void', text: 'Runs before the window closes.' }],
    },
    {
      name: 'DialogDismiss',
      text: 'The close button in the corner.',
      props: [{ name: 'aria-label', type: 'string', required: true, text: 'Names the button for a screen reader.' }],
    },
  ],
  keys: [
    ['Enter, Space', 'On the button: opens the window and goes to its first field or button.'],
    ['Tab, Shift + Tab', 'The next or the previous control. The focus stays inside the window.'],
    ['Escape', 'Closes the window and returns to the button.'],
  ],
  pillars: [
    'Space: the text is as far from the top edge as from the side.',
    'Shape: the corners grow with the padding, so the content never cuts into them.',
    'Motion: the only popup that fades, in 250 ms, without a change of size or place.',
    'Depth: the modal level with the deepest shadow, over a scrim.',
  ],
}
