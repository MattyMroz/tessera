import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'alert-dialog',
  title: 'Alert dialog',
  group: 'Overlays',
  summary: 'A question that waits for an answer, asked with one awaited call from any place in the code.',
  use: ['An action that cannot be undone: delete, overwrite, publish.', 'Work would be lost without an answer.'],
  avoid: [
    'The action can be undone. Do it at once and offer Undo in a Toast.',
    'A task with fields. Use Dialog.',
    'News that needs no answer. Use Alert or Toast.',
  ],
  variants: [
    {
      id: 'A',
      demo: 'Danger',
      title: 'Red action',
      good: ['The color warns before the label is read.', 'The description says what exactly is lost.'],
      bad: ['Wears off when every question in the app is red.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'Neutral',
      title: 'Black action',
      good: ['Calm, right for a question that destroys nothing.'],
      bad: ['For a delete it looks as harmless as Save.'],
    },
    {
      id: 'C',
      demo: 'Short',
      title: 'Title alone',
      good: ['Read in one second.'],
      bad: ['Does not say what is lost or whether it can come back.'],
    },
  ],
  examples: [
    { demo: 'Slow', title: 'An action that takes time', text: 'While onConfirm runs, the button shows a spinner and the window cannot be closed.' },
    { demo: 'Failing', title: 'An action that fails', text: 'The message of the error shows in the window, which stays open for another try.' },
    { demo: 'OwnParts', title: 'Three answers', text: 'AlertDialog takes the parts of Dialog, for a question confirm() cannot ask.' },
  ],
  parts: [
    {
      name: 'confirm, ConfirmHost',
      text: 'confirm() opens the window and returns a promise of true or false. ConfirmHost draws the window: place it once near the root of the app, without props. Without it confirm() answers false at once.',
      props: [
        { name: 'title', type: 'ReactNode', required: true, text: 'The question.' },
        { name: 'description', type: 'ReactNode', text: 'What happens after a yes.' },
        { name: 'confirmLabel', type: 'ReactNode', required: true, text: 'The yes, as a verb: Delete, Publish.' },
        { name: 'cancelLabel', type: 'ReactNode', required: true, text: 'The no. It gets the focus first, so Enter changes nothing by accident.' },
        { name: 'tone', type: "'neutral' | 'accent' | 'danger' | 'success' | 'warning' | 'info'", default: "'accent'", text: 'The color of the yes.' },
        { name: 'onConfirm', type: '() => Promise<void>', text: 'Runs after a yes, while the window is still open. An error shows in the window.' },
      ],
    },
    {
      name: 'AlertDialog',
      text: 'For a question with parts of its own. Takes the parts of Dialog: DialogPopup, DialogTitle, DialogDescription, DialogActions and DialogClose.',
      props: [
        { name: 'open, defaultOpen', type: 'boolean', default: 'false', text: 'Controlled or starting state.' },
        { name: 'onOpenChange', type: '(open: boolean, details) => void', text: 'The window opened or closed. details.reason says why.' },
      ],
    },
    {
      name: 'AlertDialogTrigger',
      text: 'The button that opens it. Takes the props of Button.',
      props: [{ name: 'variant', type: "'solid' | 'soft' | 'outline' | 'raised' | 'ghost'", default: "'ghost'", text: 'How much the button stands out.' }],
    },
  ],
  keys: [
    ['Tab, Shift + Tab', 'The next or the previous button. The focus stays inside the window.'],
    ['Enter, Space', 'Presses the focused button, at first the no.'],
    ['Escape', 'Answers no. A click outside does nothing.'],
  ],
  pillars: [
    'Space: the text is centered and the two buttons are equally wide.',
    'Motion: the window fades in 250 ms, without a change of size or place.',
    'Color: the tone of the yes comes from the theme and stands nowhere else.',
    'Depth: the modal level with the deepest shadow, over a scrim.',
  ],
}
