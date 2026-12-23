import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Dialog',
  group: 'Surfaces',
  summary: 'A window over the page for one task that has to end before the work goes on.',
  inRow: false,
  parts: {
    Dialog: {
      trigger: 'The button that opens the window. Without it the app leads the window with open.',
      title: 'The name of the task.',
      description: 'What the task does, in one or two sentences.',
      children: 'The content. It scrolls between the title and the actions when the window is too low.',
      actions: 'The buttons at the end, the main one last.',
      closeLabel: 'The name of the cross for screen readers.',
      width: 'Narrow for a question, medium for a form, wide for a working place.',
      open: 'Whether the window is open, when the app keeps it.',
      defaultOpen: 'Whether the window is open at the start, when it keeps that itself.',
      onOpenChange: 'Runs when the window opens or closes.',
      onSubmit: 'Makes one form of the content and the actions, and runs when it is sent. The window stays open until the app closes it. Put no other form inside.',
    },
    DialogClose: {
      variant: 'The look of the button, as in Button.',
      tone: 'Danger, as in Button.',
      children: 'What the button does before the window closes.',
      icon: 'An icon before the label.',
      iconEnd: 'An icon after the label.',
      label: 'The name for screen readers. An icon alone needs it.',
      hug: 'Makes the button as narrow as its label.',
      busy: 'Waits for an answer, as in Button.',
      disabled: 'Takes the button out of use.',
      onClick: 'Runs before the window closes.',
    },
  },
  examples: [
    { demo: 'WithForm', title: 'A form', text: 'Enter and the main button send it. With a mistake the window stays open, and the app closes it when the answer is good.' },
    { demo: 'Long', title: 'Long content', text: 'The middle scrolls, the title and the actions stay.' },
    { demo: 'LedByTheApp', title: 'Led by the app', text: 'No trigger, only open and onOpenChange.' },
    { demo: 'Extremes', title: 'Edges', text: 'A long title and a word without spaces in a narrow window.' },
  ],
  keyboard: [
    { keys: 'Escape', does: 'Closes the window and gives the focus back to the trigger.' },
    { keys: 'Tab', does: 'Goes round inside the window. It starts in the first field of the content.' },
    { keys: 'Enter', does: 'Sends the form of the window from a field.' },
  ],
  sources: [
    { title: 'Base UI dialog', url: 'https://base-ui.com/react/components/dialog', took: 'Where the focus goes and how it comes back.' },
    { title: 'uiarc dialog', url: 'https://uiarc.dev/components/dialog', took: 'It comes a little smaller and leaves faster than it came.' },
  ],
}
