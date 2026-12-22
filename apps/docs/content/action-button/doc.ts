import type { ComponentDoc } from '../../site/doc'

export const doc: ComponentDoc = {
  name: 'action-button',
  title: 'Action button',
  group: 'Actions',
  summary: 'A button that does the work and tells you how it went, in its own place and without a change of width.',
  use: ['An action that takes a moment: save, send, generate.', 'An action whose result you cannot see, such as copying.', 'An action that cannot be taken back. Let people hold it.'],
  avoid: ['The result shows on the page at once. Use Button.', 'The work goes on after you leave the page. Use Toast.', 'You know how much is left. Use Progress.'],
  variants: [
    {
      id: 'A',
      demo: 'Save',
      title: 'Save and say so',
      good: ['The label says what happens now: Save changes, Saving, Saved.', 'As wide as its longest label, so nothing around it moves.'],
      bad: ['The result is gone after a second and a half.'],
      pick: true,
    },
    {
      id: 'B',
      demo: 'CopyLink',
      title: 'Copy',
      good: ['The mark turns into a check in the same place.', 'Works without a label too, in a field or in a row of a list.'],
      bad: ['A shorter word leaves an empty place at the end of the button.'],
    },
    {
      id: 'C',
      demo: 'Hold',
      title: 'Hold to confirm',
      good: ['A click by mistake deletes nothing, and no dialog has to ask.', 'Letting go takes the fill back, from the keyboard too.'],
      bad: ['The label has to say it, because the button looks like any other.', 'Too slow for something done all day.'],
    },
    {
      id: 'D',
      demo: 'Stop',
      title: 'Work you can stop',
      good: ['One button starts the work, shows its time and stops it.', 'It turns light while it works, so it no longer asks for a click.'],
      bad: ['The time says how long it has worked, not how much is left.'],
    },
  ],
  examples: [
    { demo: 'Retry', title: 'A failure', text: 'When the action throws, the button shows it and a press tries again. onFail gets the error, so the page can say more.' },
    { demo: 'FromOutside', title: 'State from your page', text: 'With state your page leads the button, here from the submit of a form. The PIN is 1234.' },
    { demo: 'Icons', title: 'Only a mark', text: 'Without children the button is square. aria-label names it and a tooltip shows the name.' },
    { demo: 'Sizes', title: 'Sizes', text: 'The same five sizes as Button. Hold the red ones.' },
  ],
  parts: [
    {
      name: 'ActionButton',
      text: 'A Button with four labels. It takes every other prop of Button except onClick, busy and iconEnd.',
      props: [
        { name: 'workingLabel, doneLabel, failedLabel', type: 'string', required: true, text: 'The label in each of the other states. A screen reader hears it when the state changes.' },
        { name: 'children', type: 'ReactNode', text: 'The label at rest. Without it icon and aria-label are required.' },
        { name: 'onAction', type: '(signal) => unknown', text: 'What the button does. A returned promise leads the states.' },
        { name: 'onFail', type: '(error) => void', default: 'reportError', text: 'The error of a failed action.' },
        { name: 'icon', type: 'ReactNode', text: 'The mark at rest. The marks of the other states take its place.' },
        { name: 'hold', type: 'boolean', default: 'false', text: 'The action starts after the button has been held for one second.' },
        { name: 'stopLabel', type: 'string', text: 'Lets a press stop the work and names the stop mark. The signal of onAction is then aborted.' },
        { name: 'onStop', type: '() => void', text: 'Somebody stopped the work. Needed only with state.' },
        { name: 'clock', type: 'boolean', default: 'false', text: 'Counts the time of the work in the label.' },
        { name: 'state', type: "'idle' | 'working' | 'done' | 'failed'", text: 'The state held by your page. Without it the button leads the states itself.' },
        { name: 'variant, tone, size', type: 'as in Button', text: 'The look at rest. A failure takes the danger tone.' },
      ],
    },
  ],
  keys: [
    ['Enter or Space', 'Starts the action, tries again after a failure or stops the work.'],
    ['Enter or Space, held', 'With hold: fills the button for one second and starts the action. Letting go gives up.'],
  ],
  pillars: [
    'Size: all four labels lie in one place, so the button always has the width of the longest one. The digits of the clock are equally wide.',
    'Motion: the old label leaves in 50 ms and only then the new one comes in 150 ms. They never lie on each other.',
    'Color: a failure takes the danger tone. A success keeps the color of the button, the check says enough.',
    'State: while it works a second press does nothing, but the label stays dark and the button keeps the focus.',
  ],
}
