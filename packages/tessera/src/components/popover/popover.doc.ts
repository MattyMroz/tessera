import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Popover',
  group: 'Surfaces',
  summary: 'A small window at the thing that opened it, for a short task that leaves the page in use.',
  inRow: false,
  parts: {
    Popover: {
      trigger: 'The button that opens the popover. The popover stands at it.',
      title: 'The name of the task.',
      label: 'The name for screen readers, when the popover has no title.',
      description: 'What the task does, in one or two sentences.',
      children: 'The content. It scrolls when there is no room for all of it.',
      actions: 'The buttons at the end, the main one last.',
      closeLabel: 'The name of the cross for screen readers. Without it there is no cross, and Escape or a click beside closes the popover.',
      width: 'Side for a choice, narrow for a form, medium for a list with details.',
      open: 'Whether the popover is open, when the app keeps it.',
      defaultOpen: 'Whether the popover is open at the start, when it keeps that itself.',
      onOpenChange: 'Runs when the popover opens or closes.',
      onSubmit: 'Makes one form of the content and the actions, and runs when it is sent. The popover stays open until the app closes it. Put no other form inside.',
    },
    PopoverClose: {
      variant: 'The look of the button, as in Button.',
      tone: 'Danger, as in Button.',
      children: 'What the button does before the popover closes.',
      icon: 'An icon before the label.',
      iconEnd: 'An icon after the label.',
      label: 'The name for screen readers. An icon alone needs it.',
      hug: 'Makes the button as narrow as its label.',
      busy: 'Waits for an answer, as in Button.',
      disabled: 'Takes the button out of use.',
      onClick: 'Runs before the popover closes.',
    },
  },
  examples: [
    { demo: 'Note', title: 'A note', text: 'Only a sentence, no title and no cross.' },
    { demo: 'Rename', title: 'Led by the app', text: 'The form closes the popover when it is sent.' },
    { demo: 'Long', title: 'Long content', text: 'The middle scrolls when the window is too low, the title and the actions stay.' },
    { demo: 'Extremes', title: 'Edges', text: 'A long title and a word without spaces.' },
  ],
  keyboard: [
    { keys: 'Enter, Space', does: 'Opens the popover and goes to the first field of the content.' },
    { keys: 'Enter', does: 'Sends the form of the popover from a field.' },
    { keys: 'Escape', does: 'Closes the popover and gives the focus back to the trigger.' },
    { keys: 'Tab', does: 'Goes through the popover and on to what stands after the trigger.' },
  ],
  sources: [
    { title: 'Base UI popover', url: 'https://base-ui.com/react/components/popover', took: 'Where it stands when there is no room, and the way of the focus.' },
    { title: 'uiarc popover', url: 'https://uiarc.dev/components/popover', took: 'The distance from the trigger and one line for the title and the cross.' },
  ],
}
