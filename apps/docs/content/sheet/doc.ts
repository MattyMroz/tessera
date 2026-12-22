import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'sheet',
  title: 'Sheet',
  group: 'Overlays',
  summary: 'A panel that slides in from an edge of the window, holds what does not fit in a dialog, and is pushed away with a swipe.',
  use: [
    'Settings or a form longer than a dialog, with the page still in sight.',
    'The details of one row, read beside the list they come from.',
    'A long choice on a phone, at the bottom where the thumb is.',
  ],
  avoid: [
    'A question with a yes and a no. Use Alert dialog.',
    'Two or three fields. Use Dialog.',
    'Something people need all the time. Give it a place in the page.',
  ],
  variants: [
    {
      id: 'A',
      demo: 'Island',
      title: 'An island',
      good: ['Speaks the language of the dialog, the menu and the toast: a rounded piece above the page.', 'The gap around it shows at once that the page goes on behind.'],
      bad: ['Gives up 8 px on every side, also on a phone.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Edge',
      title: 'At the edge',
      good: ['Takes no room for a gap, and the corner of the screen is easy to hit.', 'Reads as a part of the window, good for a tool that opens often.'],
      bad: ['A tall, plain wall next to a page of rounded parts.', 'Beside a classic Windows scrollbar a strip of the page stays at its edge.'],
    },
    {
      id: 'C',
      demo: 'Bottom',
      title: 'From the bottom, with a handle',
      good: ['As tall as its content, so a short task stays short.', 'Under the thumb on a phone, and the handle says that it can be pulled.'],
      bad: ['On a wide screen it lies far from the button that opened it.'],
    },
    {
      id: 'D',
      demo: 'Beside',
      title: 'Beside the page',
      good: ['No scrim: the page can still be read, scrolled and clicked.', 'One sheet can follow what is picked in a list.'],
      bad: ['Covers a part of the page and does not ask it to move over.', 'A click beside it does not close it, so it needs the cross.'],
    },
  ],
  examples: [
    { demo: 'Inspect', title: 'Details beside a list', text: 'The list keeps the focus and the page stays alive. Another row only changes what the sheet shows, so nothing slides twice.' },
    { demo: 'Filters', title: 'Filters from the left', text: 'A list of checks and one slider. A drag on the slider moves the slider, not the sheet.' },
    { demo: 'Search', title: 'A search from the left', text: 'A palette of commands in a sheet. initialFocus puts the cursor in its field, and the first Escape clears the text, the second closes the sheet.' },
    { demo: 'LongList', title: 'A long list from the bottom', text: 'Only the list scrolls. On a phone the finger scrolls it first and pulls the sheet down only from the top of the list.' },
  ],
  parts: [
    {
      name: 'Sheet',
      text: 'Joins the button and the panel. Renders nothing itself.',
      props: [
        { name: 'side', type: "'right' | 'left' | 'bottom'", default: "'right'", text: 'The edge of the window it comes from. In a right-to-left app pass left yourself.' },
        { name: 'open, defaultOpen', type: 'boolean', default: 'false', text: 'Controlled or starting state.' },
        { name: 'onOpenChange', type: '(open: boolean, details) => void', text: 'The sheet opened or closed. details.reason says why.' },
        { name: 'modal', type: "boolean | 'trap-focus'", default: 'true', text: 'false leaves the page usable: no scrim, no locked scroll, no trapped focus.' },
        { name: 'disablePointerDismissal', type: 'boolean', default: 'false, or true when not modal', text: 'A click outside no longer closes the sheet.' },
      ],
    },
    {
      name: 'SheetTrigger',
      text: 'The button that opens the sheet. Takes the props of Button.',
      props: [{ name: 'variant', type: "'solid' | 'soft' | 'outline' | 'raised' | 'ghost'", default: "'ghost'", text: 'How much the button stands out.' }],
    },
    {
      name: 'SheetPopup',
      text: 'The panel. It takes the parts below in this order: title, description, any content, actions, dismiss. Another order is an error.',
      props: [
        { name: 'variant', type: "'island' | 'edge'", default: "'island'", text: 'Away from the edge with every corner round, or right at it.' },
        { name: 'handle', type: 'boolean', default: 'true at the bottom', text: 'The short bar that says the sheet can be pulled.' },
        { name: 'initialFocus', type: 'boolean | RefObject | function', default: 'the panel', text: 'What gets the focus when the sheet opens. false leaves it on the page.' },
        { name: 'finalFocus', type: 'boolean | RefObject | function', default: 'the trigger', text: 'What gets the focus when it closes.' },
      ],
    },
    {
      name: 'SheetTitle, SheetDescription',
      text: 'The name of the sheet and a sentence under it. A screen reader reads them when the sheet opens.',
      props: [{ name: 'children', type: 'ReactNode', text: 'The text.' }],
    },
    {
      name: 'SheetBody',
      text: 'Content that scrolls while the title and the buttons stay. Takes the props of ScrollArea.',
      props: [{ name: 'aria-label', type: 'string', required: true, text: 'Names the scrolled region, which takes the focus when it scrolls.' }],
    },
    {
      name: 'SheetActions',
      text: 'The buttons at the bottom of the sheet. On a page narrower than 400 px they turn into a column.',
      props: [{ name: 'children', type: 'ReactNode', text: 'The buttons, the main one last.' }],
    },
    {
      name: 'SheetClose',
      text: 'A button that also closes the sheet. Takes the props of Button.',
      props: [{ name: 'onClick', type: '(event) => void', text: 'Runs before the sheet closes.' }],
    },
    {
      name: 'SheetDismiss',
      text: 'The close button in the corner.',
      props: [{ name: 'aria-label', type: 'string', required: true, text: 'Names the button for a screen reader.' }],
    },
  ],
  keys: [
    ['Enter, Space', 'On the button: opens the sheet and moves the focus to it.'],
    ['Tab, Shift + Tab', 'The next or the previous control. The focus stays inside a modal sheet.'],
    ['Escape', 'Closes the sheet and returns to the button.'],
  ],
  pillars: [
    'Space: the padding and the gaps of the dialog, so a form moves from one to the other unchanged.',
    'Shape: the corners of the modal level; at the edge only the free side is round.',
    'Motion: slides in the time of a scene, 250 ms, and follows the finger one to one.',
    'Depth: the modal level, over the scrim or, beside the page, only with its shadow.',
  ],
}
