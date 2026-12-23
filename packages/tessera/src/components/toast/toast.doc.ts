import type { ElementDoc } from '../../doc'

export const doc: ElementDoc = {
  title: 'Toast',
  group: 'Surfaces',
  summary: 'A short sentence in the corner about something that has just happened. It goes away by itself.',
  inRow: false,
  parts: {
    toast: {
      title: 'What happened, in one sentence. It takes two lines at most.',
      description: 'One more fact. It takes two lines at most.',
      tone: 'What kind of news it is. A toast about danger stays until somebody closes it and is read at once.',
      icon: 'An icon instead of the one of the tone.',
      busy: 'Shows that the work goes on. The toast stays until the app changes it with update.',
      action: 'One thing to do about it, with a title and onSelect. It closes the toast.',
      closeLabel: 'The name of the cross for screen readers.',
      onClose: 'Runs when the toast goes away, by itself or closed.',
    },
  },
  examples: [
    { demo: 'Tones', title: 'Tones', text: 'The icon says what kind of news it is, and only danger stays.' },
    { demo: 'Stack', title: 'Many at once', text: 'Older ones peek out behind the newest, and all stand apart under the pointer.' },
    { demo: 'Extremes', title: 'Edges', text: 'A long sentence and a word without spaces end after two lines.' },
  ],
  keyboard: [
    { keys: 'F6', does: 'Goes to the toasts and back to the page.' },
    { keys: 'Tab', does: 'Goes from one toast and its buttons to the next.' },
    { keys: 'Escape', does: 'Closes the toast with the focus. The focus goes to the next one, and from the last one back to the page.' },
  ],
  sources: [
    { title: 'Base UI toast', url: 'https://base-ui.com/react/components/toast', took: 'The time that stops under the pointer, F6 and the way of the focus.' },
    { title: 'Sonner', url: 'https://sonner.emilkowal.ski', took: 'Older toasts behind the newest one, and one call from anywhere in the app.' },
    { title: 'uiarc toast stack', url: 'https://uiarc.dev/components/toast-stack', took: 'Every older one is a little smaller, and all stand apart under the pointer.' },
  ],
}
