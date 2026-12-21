import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'toast',
  title: 'Toast',
  group: 'Overlays',
  summary: 'A short message in the corner that leaves on its own. Older ones wait behind it and spread out under the pointer.',
  use: ['Something finished: saved, sent, exported.', 'An action that can be undone in the next few seconds.'],
  avoid: ['The message must not be missed. Use Alert on the page.', 'An answer is needed before going on. Use Alert dialog.'],
  variants: [
    {
      id: 'A',
      demo: 'NoEntrance',
      title: 'No entrance',
      good: ['Readable in the first frame.', 'Nothing moves at the edge of the eye, good in an app used all day.'],
      bad: ['Appears so suddenly that it can be taken for a part of the page.'],
    },
    {
      id: 'B',
      demo: 'Fade',
      title: 'Fade',
      good: ['Soft, without any movement across the screen.'],
      bad: ['Easy to miss when the eye is somewhere else.', 'Half transparent for a moment, so it is read a little later.'],
    },
    {
      id: 'C',
      demo: 'Slide',
      title: 'Slide from the edge',
      good: ['The movement is noticed without being looked at.', 'Shows where the message goes when it is swiped away.'],
      bad: ['Many messages in a row make the corner restless.'],
      pick: true,
    },
  ],
  examples: [
    { demo: 'Undo', title: 'Undo', text: 'One button at most. Pressing it runs the action and closes the message.' },
    { demo: 'Work', title: 'From work to done', text: 'A busy message stays until the page updates it. The same card then says that the work is done.' },
    { demo: 'Tones', title: 'Tones', text: 'The tone colors the icon and nothing else. Press a few buttons and point at the stack.' },
    { demo: 'Tinted', title: 'In color, a proposal', text: 'With tinted the whole card takes a weak shade of its tone. Without it the card stays white, as in every other example.' },
  ],
  parts: [
    {
      name: 'Toaster',
      text: 'The place where messages appear. Put one near the root of the app.',
      props: [
        { name: 'toasts', type: 'Toasts', required: true, text: 'What createToasts returned.' },
        { name: 'aria-label', type: 'string', required: true, text: 'Name of the region for a screen reader.' },
        { name: 'closeLabel', type: 'string', required: true, text: 'Name of the cross in every message.' },
        { name: 'enter', type: "'slide' | 'fade' | 'none'", default: "'slide'", text: 'How a message appears and leaves.' },
        { name: 'tinted', type: 'boolean', default: 'false', text: 'Colors the whole card in its tone, not the icon alone.' },
        { name: 'align', type: "'end' | 'center'", default: "'end'", text: 'The bottom corner or the middle of the bottom edge.' },
        { name: 'within', type: "'window' | 'parent'", default: "'window'", text: 'Parent keeps the messages inside the nearest positioned element, for example one panel.' },
        { name: 'timeout', type: 'number', default: '4000', text: 'Milliseconds on screen. The time stops under the pointer, under focus and in a window that is not active.' },
        { name: 'limit', type: 'number', default: '3', text: 'How many are visible. The rest wait.' },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'inherited', text: 'Text and icon of the messages.' },
      ],
    },
    {
      name: 'createToasts',
      text: 'Makes the object that sends messages. Create it once, outside of components, and call it from anywhere.',
      props: [
        { name: 'add', type: '(toast) => string', text: 'Shows a message and returns its id. The same id again updates the message.' },
        { name: 'update', type: '(id: string, changes) => void', text: 'Changes a message in place.' },
        { name: 'close', type: '(id?: string) => void', text: 'Closes one message, or all of them without an id.' },
      ],
    },
    {
      name: 'toast',
      text: 'One message, as given to add and update.',
      props: [
        { name: 'title', type: 'ReactNode', required: true, text: 'What happened, in a few words.' },
        { name: 'description', type: 'ReactNode', text: 'One more line under the title.' },
        { name: 'tone', type: "'neutral' | 'accent' | 'success' | 'info' | 'warning' | 'danger'", default: "'neutral'", text: 'Success, info, warning and danger bring their own icon.' },
        { name: 'icon', type: 'ReactNode', text: 'Replaces the icon of the tone. null removes it.' },
        { name: 'action', type: '{ label: string, onClick: () => void }', text: 'One button.' },
        { name: 'busy', type: 'boolean', default: 'false', text: 'Shows a spinner and keeps the message until it is updated.' },
        { name: 'timeout', type: 'number', default: 'from Toaster', text: 'Milliseconds on screen. 0 keeps it until it is closed.' },
      ],
    },
  ],
  keys: [
    ['F6', 'Moves to the messages and spreads them out. Pressed again goes back.'],
    ['Tab', 'The next button or the next message.'],
    ['Escape', 'Closes the message in focus.'],
  ],
  pillars: [
    'Depth: an overlay above dialogs and under tooltips.',
    'Shape: the radius and the padding of a popover.',
    'Motion: position, scale and opacity, all on the compositor. With reduced motion the message fades and the stack jumps.',
    'Color: black, white and one small icon in the color of the tone.',
  ],
}
